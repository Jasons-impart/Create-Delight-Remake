function deployVirtualSatellite(event) {
    const { player, level, item } = event
    if (level.clientSide)
        return

    let dimension = `${level.dimension}`
    let groupId = findDeploymentGroup(dimension)
    if (groupId == null) {
        player.setStatusMessage(Component.translate("message.createdelight.satellite.wrong_deployment_dimension"))
        return
    }

    let data = readSatelliteData(player)
    let group = SATELLITE_GROUPS[groupId]
    let deploymentTime = finiteSatelliteNumber(level.time, 0)
    data.satellites[groupId] = {
        satelliteId: `${groupId}-${player.uuid}-${deploymentTime}`,
        displayName: group.name,
        ownerType: "player",
        ownerId: `${player.uuid}`,
        coverageGroup: groupId,
        deploymentDimension: dimension,
        deploymentTime: deploymentTime,
        tier: 1,
        modules: ["navigation_relay"],
        energy: SATELLITE_INITIAL_ENERGY,
        state: "active"
    }
    writeSatelliteData(player, data)
    syncSatelliteDataToClient(player)

    if (!player.isCreative())
        item.shrink(1)
    player.addItemCooldown(item.item, 40)
    player.playSound("minecraft:ui.toast.challenge_complete")
    player.setStatusMessage(Component.translate("message.createdelight.satellite.deployed", group.name, SATELLITE_INITIAL_ENERGY))
    player.swing()
}

function scanSatelliteNavigation(player, dimension, request) {
    if (findSpaceAtlas(player) == null)
        return { ok: false, message: "背包中需要携带一份星图，才能开始卫星扫描。" }

    let server = player.server
    let data = readSatelliteData(player)
    let dimensions = getAvailableTargetDimensions(data)
    if (dimensions.indexOf(dimension) < 0)
        return { ok: false, message: "该天体没有可用卫星，或导航能源已经耗尽。" }

    let targetLevel = server.getLevel(dimension)
    if (targetLevel == null)
        return { ok: false, message: `目标维度当前不可用：${dimension}` }

    let landing = searchSafeLandingSite(targetLevel, request.x, request.z)
    if (landing == null)
        return { ok: false, message: "目标区块内没有找到可用地表。" }

    return {
        ok: true,
        pending: {
            dimension: dimension,
            request: request,
            landing: landing
        }
    }
}

function confirmSatelliteNavigation(player, item, pending) {
    let data = readSatelliteData(player)
    let groupId = findCoverageGroup(pending.dimension)
    let satellite = groupId == null ? null : data.satellites[groupId]
    if (satellite == null || satellite.state != "active" || satellite.energy <= 0)
        return { ok: false, message: "卫星已离线，或导航能源已经耗尽。" }

    let atlas = findSpaceAtlas(player)
    if (atlas == null)
        return { ok: false, message: "背包中需要携带一份星图。" }

    let targetLevel = player.server.getLevel(pending.dimension)
    if (targetLevel == null)
        return { ok: false, message: `目标维度当前不可用：${pending.dimension}` }

    if (!ensureSatelliteLandingChunk(targetLevel, pending.landing))
        return { ok: false, message: "目标区块当前不可用，请重新扫描。" }
    let recheckedLanding = evaluateLandingSite(targetLevel, pending.landing.x, pending.landing.z)
    if (recheckedLanding == null || recheckedLanding.y != pending.landing.y)
        return { ok: false, message: "目标地表在扫描后发生变化，请重新扫描。" }

    let placedPlatform = null
    let placedWaypoint = null
    let landing = null
    try {
        placedPlatform = placeSatelliteLandingPlatform(targetLevel, recheckedLanding)
        if (placedPlatform == null)
            return { ok: false, message: "已找到水面着陆点，但无法在那里部署着陆平台。" }

        placedWaypoint = placeSatelliteWaypoint(targetLevel, recheckedLanding)
        if (placedWaypoint == null) {
            rollbackSatelliteBlocks(targetLevel, placedPlatform.changes)
            return { ok: false, message: "已找到着陆点，但无法在那里部署火箭航点。" }
        }
        landing = placedWaypoint.landing

        if (!writeSatelliteWaypoint(atlas, pending.dimension, landing, pending.request.label)) {
            if (placedWaypoint.changed)
                targetLevel.setBlockAndUpdate(placedWaypoint.pos, placedWaypoint.previousState)
            rollbackSatelliteBlocks(targetLevel, placedPlatform.changes)
            return { ok: false, message: "星图中的航点数量已经达到上限。" }
        }
    } catch (error) {
        if (placedWaypoint != null && placedWaypoint.changed)
            targetLevel.setBlockAndUpdate(placedWaypoint.pos, placedWaypoint.previousState)
        if (placedPlatform != null)
            rollbackSatelliteBlocks(targetLevel, placedPlatform.changes)
        console.error(`[Create Delight] Failed to commit satellite waypoint: ${error}`)
        return { ok: false, message: "写入星图时发生异常，未保留新建的火箭航点。" }
    }

    satellite.energy--
    writeSatelliteData(player, data)
    syncSatelliteDataToClient(player)
    player.addItemCooldown(item.item, 40)
    player.playSound("minecraft:entity.experience_orb.pickup")
    player.setStatusMessage(Component.translate(
        "message.createdelight.satellite.waypoint_written",
        pending.request.x,
        pending.request.z,
        landing.x,
        landing.y,
        landing.z,
        satellite.energy
    ))
    player.swing()
    return {
        ok: true,
        landing: landing,
        energy: satellite.energy
    }
}
