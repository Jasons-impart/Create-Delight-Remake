function isSatelliteWater(fluidState) {
    if (fluidState.isEmpty())
        return false
    let fluidId = global.CDServerJavaClasses.$ForgeRegistries.FLUIDS.getKey(fluidState.getType())
    return fluidId != null && (`${fluidId}` == "minecraft:water" || `${fluidId}` == "minecraft:flowing_water")
}

function isSafeLandingColumn(level, x, z) {
    // The scan entry point generates only the requested chunk. Risk samples crossing
    // its edge must not synchronously generate more chunks on the server thread.
    if (!level.hasChunk(Math.floor(x / 16), Math.floor(z / 16)))
        return null
    let surfaceY = level.getHeight(global.CDServerJavaClasses.$HeightmapTypes.MOTION_BLOCKING_NO_LEAVES, x, z) - 1
    if (surfaceY <= level.minBuildHeight || surfaceY >= level.maxBuildHeight - 2)
        return null

    let groundPos = new global.CDServerJavaClasses.$BlockPos(x, surfaceY, z)
    if (!level.worldBorder.isWithinBounds(x + 0.5, z + 0.5))
        return null

    let groundState = level.getBlockState(groundPos)
    let groundId = `${level.getBlock(groundPos).id}`
    let fluidState = groundState.getFluidState()
    if (groundState.isAir() || SATELLITE_HAZARDOUS_BLOCKS[groundId])
        return null
    if (!fluidState.isEmpty() && !isSatelliteWater(fluidState))
        return null
    return surfaceY
}

function evaluateLandingSite(level, centerX, centerZ) {
    let centerY = isSafeLandingColumn(level, centerX, centerZ)
    if (centerY == null)
        return null

    let centerPos = new global.CDServerJavaClasses.$BlockPos(centerX, centerY, centerZ)
    let waterLanding = isSatelliteWater(level.getBlockState(centerPos).getFluidState())
    if (waterLanding) {
        let localX = ((centerX % 16) + 16) % 16
        let localZ = ((centerZ % 16) + 16) % 16
        if (localX < SATELLITE_LANDING_PLATFORM_RADIUS || localX > 15 - SATELLITE_LANDING_PLATFORM_RADIUS ||
            localZ < SATELLITE_LANDING_PLATFORM_RADIUS || localZ > 15 - SATELLITE_LANDING_PLATFORM_RADIUS)
            return null
    }

    let minY = 2147483647
    let maxY = -2147483648
    let validColumns = 0
    let totalColumns = 0
    for (let offsetX = -SATELLITE_RISK_SAMPLE_RADIUS; offsetX <= SATELLITE_RISK_SAMPLE_RADIUS; offsetX++) {
        for (let offsetZ = -SATELLITE_RISK_SAMPLE_RADIUS; offsetZ <= SATELLITE_RISK_SAMPLE_RADIUS; offsetZ++) {
            totalColumns++
            let y = isSafeLandingColumn(level, centerX + offsetX, centerZ + offsetZ)
            if (y == null)
                continue
            validColumns++
            minY = Math.min(minY, y)
            maxY = Math.max(maxY, y)
        }
    }
    let heightDelta = validColumns > 0 ? maxY - minY : 0
    let safetyScore = Math.max(1, Math.round(validColumns / totalColumns * 60 + Math.max(0, 40 - heightDelta * 4)))
    return {
        x: centerX,
        y: centerY,
        z: centerZ,
        heightDelta: heightDelta,
        safetyScore: safetyScore,
        waterLanding: waterLanding
    }
}

function searchSafeLandingSite(level, requestedX, requestedZ) {
    let requestedChunkX = Math.floor(requestedX / 16)
    let requestedChunkZ = Math.floor(requestedZ / 16)
    // Remote world generation is expensive in this modpack. Generate at most the one
    // chunk explicitly requested by the player, then search a few columns inside it.
    level.getChunk(requestedChunkX, requestedChunkZ)

    let direct = evaluateLandingSite(level, requestedX, requestedZ)
    if (direct != null)
        return direct

    let chunkMinX = requestedChunkX * 16
    let chunkMinZ = requestedChunkZ * 16
    let candidates = []
    let localSamples = [2, 7, 12]
    localSamples.forEach(localX => {
        localSamples.forEach(localZ => {
            let x = chunkMinX + localX
            let z = chunkMinZ + localZ
            candidates.push({
                x: x,
                z: z,
                distance: Math.abs(x - requestedX) + Math.abs(z - requestedZ)
            })
        })
    })
    candidates.sort((a, b) => a.distance - b.distance)
    for (let i = 0; i < candidates.length; i++) {
        let candidate = evaluateLandingSite(level, candidates[i].x, candidates[i].z)
        if (candidate != null)
            return candidate
    }
    return null
}

function ensureSatelliteLandingChunk(level, landing) {
    let chunkX = Math.floor(landing.x / 16)
    let chunkZ = Math.floor(landing.z / 16)
    if (!level.hasChunk(chunkX, chunkZ)) {
        try {
            level.getChunk(chunkX, chunkZ)
        } catch (error) {
            return false
        }
    }
    return true
}

function writeSatelliteWaypoint(atlas, dimension, landing, label) {
    let root = atlas.getOrCreateTag()
    let content = global.CDServerJavaClasses.$SpaceAtlasContent.fromTag(root).asBuilder()
    let destinations = content.getDestinations()
    // Remove destinations produced by the first prototype, which pointed at the
    // ground block one block below the physical Northstar waypoint.
    let legacyDestination = new global.CDServerJavaClasses.$RocketDestination(
        new global.CDServerJavaClasses.$ResourceLocation(dimension),
        new global.CDServerJavaClasses.$BlockPos(landing.x, landing.y - 1, landing.z),
        global.CDServerJavaClasses.$Direction.UP
    )
    destinations.remove(legacyDestination)
    let destination = new global.CDServerJavaClasses.$RocketDestination(
        new global.CDServerJavaClasses.$ResourceLocation(dimension),
        new global.CDServerJavaClasses.$BlockPos(landing.x, landing.y, landing.z),
        global.CDServerJavaClasses.$Direction.UP
    )

    let exists = destinations.containsKey(destination)
    let maxWaypoints = global.CDServerJavaClasses.$NorthstarConfigs.server().spaceAtlasMaxWaypoints.get()
    if (!exists && destinations.size() >= maxWaypoints)
        return false

    content.addDestination(destination, Component.literal(label))
    content.build().toTag(root)
    return true
}

function rollbackSatelliteBlocks(level, changes) {
    if (changes == null)
        return
    for (let i = changes.length - 1; i >= 0; i--)
        level.setBlockAndUpdate(changes[i].pos, changes[i].state)
}

function placeSatelliteLandingPlatform(level, landing) {
    if (!landing.waterLanding)
        return { changes: [] }

    let platformBlock = global.CDServerJavaClasses.$ForgeRegistries.BLOCKS.getValue(
        new global.CDServerJavaClasses.$ResourceLocation(SATELLITE_LANDING_PLATFORM_BLOCK)
    )
    if (platformBlock == null)
        return null

    let platformState = platformBlock.defaultBlockState()
    let changes = []
    for (let offsetX = -SATELLITE_LANDING_PLATFORM_RADIUS; offsetX <= SATELLITE_LANDING_PLATFORM_RADIUS; offsetX++) {
        for (let offsetZ = -SATELLITE_LANDING_PLATFORM_RADIUS; offsetZ <= SATELLITE_LANDING_PLATFORM_RADIUS; offsetZ++) {
            let pos = new global.CDServerJavaClasses.$BlockPos(
                landing.x + offsetX,
                landing.y,
                landing.z + offsetZ
            )
            if (!level.hasChunk(Math.floor(pos.x / 16), Math.floor(pos.z / 16)) ||
                !level.worldBorder.isWithinBounds(pos.x + 0.5, pos.z + 0.5)) {
                rollbackSatelliteBlocks(level, changes)
                return null
            }

            let previousState = level.getBlockState(pos)
            let fluidState = previousState.getFluidState()
            if (!previousState.isAir() && fluidState.isEmpty())
                continue
            if (!fluidState.isEmpty() && !isSatelliteWater(fluidState)) {
                rollbackSatelliteBlocks(level, changes)
                return null
            }
            if (previousState == platformState)
                continue

            if (!level.setBlockAndUpdate(pos, platformState)) {
                rollbackSatelliteBlocks(level, changes)
                return null
            }
            changes.push({ pos: pos, state: previousState })
        }
    }
    return { changes: changes }
}

function placeSatelliteWaypoint(level, landing) {
    let waypointPos = new global.CDServerJavaClasses.$BlockPos(landing.x, landing.y + 1, landing.z)
    let waypointBlock = global.CDServerJavaClasses.$ForgeRegistries.BLOCKS.getValue(
        new global.CDServerJavaClasses.$ResourceLocation(SATELLITE_WAYPOINT_BLOCK)
    )
    if (waypointBlock == null)
        return null

    let previousState = level.getBlockState(waypointPos)
    let previousId = `${level.getBlock(waypointPos).id}`
    let changed = previousId != SATELLITE_WAYPOINT_BLOCK
    if (changed)
        level.setBlockAndUpdate(waypointPos, waypointBlock.defaultBlockState())

    let placedId = `${level.getBlock(waypointPos).id}`
    if (placedId != SATELLITE_WAYPOINT_BLOCK)
        return null

    return {
        landing: {
            x: landing.x,
            y: landing.y + 1,
            z: landing.z,
            heightDelta: landing.heightDelta,
            safetyScore: landing.safetyScore,
            waterLanding: landing.waterLanding
        },
        pos: waypointPos,
        previousState: previousState,
        changed: changed
    }
}
