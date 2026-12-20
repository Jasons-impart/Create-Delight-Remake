function readSatelliteData(player) {
    let raw = player.persistentData.getString(SATELLITE_DATA_KEY)
    if (!raw)
        return { version: 1, satellites: {} }
    try {
        return normalizeSatelliteData(player, JSON.parse(raw))
    } catch (error) {
        try {
            // Rhino serializes non-finite numbers as NaN instead of JSON null. Repair records
            // written by the first prototype so deployed satellites are not lost.
            let repaired = normalizeSatelliteData(player, JSON.parse(`${raw}`.replace(/\bNaN\b/g, "null")))
            writeSatelliteData(player, repaired)
            console.warn(`[Create Delight] Repaired virtual satellite data for ${player.username}`)
            return repaired
        } catch (repairError) {
            console.error(`[Create Delight] Failed to parse virtual satellite data for ${player.username}: ${error}; repair failed: ${repairError}`)
        }
        return { version: 1, satellites: {} }
    }
}

function finiteSatelliteNumber(value, fallback) {
    let number = Number(value)
    return isFinite(number) ? number : fallback
}

function normalizeSatelliteData(player, data) {
    if (data == null || typeof data != "object")
        data = {}
    data.version = finiteSatelliteNumber(data.version, 1)
    if (data.satellites == null || typeof data.satellites != "object")
        data.satellites = {}

    Object.keys(data.satellites).forEach(groupId => {
        let satellite = data.satellites[groupId]
        if (satellite == null || typeof satellite != "object") {
            delete data.satellites[groupId]
            return
        }
        satellite.deploymentTime = finiteSatelliteNumber(satellite.deploymentTime, 0)
        satellite.energy = Math.max(0, finiteSatelliteNumber(satellite.energy, 0))
        satellite.tier = Math.max(1, finiteSatelliteNumber(satellite.tier, 1))
        if (!satellite.satelliteId || `${satellite.satelliteId}`.endsWith("-undefined"))
            satellite.satelliteId = `${groupId}-${player.uuid}-${satellite.deploymentTime}`
    })
    return data
}

function writeSatelliteData(player, data) {
    player.persistentData.putString(SATELLITE_DATA_KEY, JSON.stringify(data, (key, value) => {
        return typeof value == "number" && !isFinite(value) ? 0 : value
    }))
}

function syncSatelliteDataToClient(player) {
    if (player == null)
        return
    player.sendData(SATELLITE_DATA_SYNC_PACKET, {
        raw: JSON.stringify(readSatelliteData(player))
    })
}

function dimensionName(dimension) {
    return SATELLITE_DIMENSION_NAMES[dimension] || dimension
}

function findDeploymentGroup(dimension) {
    let groupId = null
    Object.keys(SATELLITE_GROUPS).forEach(id => {
        if (SATELLITE_GROUPS[id].deploymentDimensions.indexOf(dimension) >= 0)
            groupId = id
    })
    return groupId
}

function findCoverageGroup(dimension) {
    let groupId = null
    Object.keys(SATELLITE_GROUPS).forEach(id => {
        if (SATELLITE_GROUPS[id].targetDimensions.indexOf(dimension) >= 0)
            groupId = id
    })
    return groupId
}

function getAvailableTargetDimensions(data) {
    let dimensions = []
    Object.keys(SATELLITE_GROUPS).forEach(groupId => {
        let satellite = data.satellites[groupId]
        if (!satellite || satellite.state != "active" || satellite.energy <= 0)
            return
        SATELLITE_GROUPS[groupId].targetDimensions.forEach(dimension => {
            if (dimensions.indexOf(dimension) < 0)
                dimensions.push(dimension)
        })
    })
    return dimensions
}

function findSpaceAtlas(player) {
    let atlas = null
    player.inventory.allItems.forEach(stack => {
        if (atlas == null && stack.id == "northstar:space_atlas")
            atlas = stack
    })
    return atlas
}

function parseSatelliteCoordinate(value) {
    let text = `${value}`.trim()
    if (!/^-?\d+$/.test(text))
        return null
    let coordinate = Number(text)
    if (!Number.isFinite(coordinate) || Math.abs(coordinate) > SATELLITE_COORDINATE_LIMIT)
        return null
    return Math.floor(coordinate)
}

function dimensionFromName(name) {
    let dimension = null
    Object.keys(SATELLITE_DIMENSION_NAMES).forEach(id => {
        if (SATELLITE_DIMENSION_NAMES[id] == name)
            dimension = id
    })
    return dimension
}

function satelliteLandingSummary(dimension, request, landing) {
    let platformHint = landing.waterLanding ? "（水面，将部署着陆平台）" : ""
    return `${dimensionName(dimension)}：${request.x}, ${request.z} → ${landing.x}, ${landing.y + 1}, ${landing.z}${platformHint}`
}
