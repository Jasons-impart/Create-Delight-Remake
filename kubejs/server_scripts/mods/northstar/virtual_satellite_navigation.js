// KubeJS prototype for docs/plan/satellite-navigation-system-plan.md.
// The satellite is authoritative persistent data; the items are only interaction surfaces.

const SATELLITE_DATA_KEY = "createdelight_virtual_satellites"
const SATELLITE_CARD_DIMENSION_KEY = "SatelliteTargetDimension"
const SATELLITE_INITIAL_ENERGY = 32
const SATELLITE_RISK_SAMPLE_RADIUS = 2
const SATELLITE_WAYPOINT_BLOCK = "northstar:rocket_waypoint"
const SATELLITE_LANDING_PLATFORM_BLOCK = "northstar:titanium_plating"
const SATELLITE_LANDING_PLATFORM_RADIUS = 2
const SATELLITE_UI_NAME = "satellite_navigation_data_card"
const SATELLITE_UI_FILE = "ldlib:satellite_navigation_data_card"
const SATELLITE_CARD_X_KEY = "SatelliteRequestX"
const SATELLITE_CARD_Z_KEY = "SatelliteRequestZ"
const SATELLITE_CARD_LABEL_KEY = "SatelliteWaypointLabel"
const SATELLITE_COORDINATE_LIMIT = 29999984
const SATELLITE_DATA_SYNC_PACKET = "createdelight_virtual_satellite_data"
let SATELLITE_NAVIGATION_UI_CREATOR = null
try {
    SATELLITE_NAVIGATION_UI_CREATOR = UIProject.loadUIFromFile(SATELLITE_UI_FILE)
} catch (error) {
    console.error(`[Create Delight] Failed to load satellite navigation UI: ${error}`)
}

const SATELLITE_GROUPS = {
    earth: {
        name: "地球测绘卫星",
        deploymentDimensions: ["northstar:earth_orbit"],
        targetDimensions: ["minecraft:overworld"]
    },
    moon: {
        name: "月球测绘卫星",
        deploymentDimensions: ["northstar:moon", "createdelight:lunar_farside"],
        targetDimensions: ["northstar:moon", "createdelight:lunar_farside"]
    },
    mars: {
        name: "火星测绘卫星",
        deploymentDimensions: ["northstar:mars"],
        targetDimensions: ["northstar:mars"]
    },
    mercury: {
        name: "水星测绘卫星",
        deploymentDimensions: ["northstar:mercury"],
        targetDimensions: ["northstar:mercury"]
    },
    venus: {
        name: "金星测绘卫星",
        deploymentDimensions: ["northstar:venus"],
        targetDimensions: ["northstar:venus"]
    },
    europa: {
        name: "土卫二测绘卫星",
        deploymentDimensions: ["northstar:europa"],
        targetDimensions: ["northstar:europa"]
    }
}

const SATELLITE_DIMENSION_NAMES = {
    "minecraft:overworld": "主世界",
    "northstar:moon": "月球",
    "createdelight:lunar_farside": "月背异常区",
    "northstar:mars": "火星",
    "northstar:mercury": "水星",
    "northstar:venus": "金星",
    "northstar:europa": "土卫二"
}

const SATELLITE_HAZARDOUS_BLOCKS = {
    "minecraft:lava": true,
    "minecraft:magma_block": true,
    "minecraft:fire": true,
    "minecraft:soul_fire": true,
    "minecraft:powder_snow": true,
    "minecraft:cactus": true,
    "minecraft:sweet_berry_bush": true,
    "northstar:sulfuric_acid": true
}

ItemEvents.rightClicked("createdelight:folded_mapping_satellite", event => {
    deployVirtualSatellite(event)
})

PlayerEvents.loggedIn(event => {
    syncSatelliteDataToClient(event.player)
})

ItemEvents.firstRightClicked("createdelight:satellite_navigation_data_card", event => {
    if (event.level.clientSide) return
    if (SATELLITE_NAVIGATION_UI_CREATOR == null) {
        event.player.setStatusMessage(Component.literal("卫星导航界面加载失败。"))
        return
    }
    let player = event.player
    let hand = event.hand
    syncSatelliteDataToClient(player)
    // KubeJS and LDLib use separate client packet handlers. Give the snapshot time
    // to populate the client player's local persistentData before building the UI.
    player.server.scheduleInTicks(2, () => {
        if (player.getItemInHand(hand).id != "createdelight:satellite_navigation_data_card") return
        ItemUIFactory.INSTANCE.openUI(player, hand, SATELLITE_UI_NAME)
        player.swing()
    })
})

LDLibUI.item(SATELLITE_UI_NAME, event => {
    let root = null
    try {
        root = createSatelliteNavigationUI(event)
    } catch (error) {
        console.error(`[Create Delight] Failed to create satellite navigation UI: ${error}`)
        event.player.setStatusMessage(Component.literal("卫星导航界面初始化失败，请检查日志。"))
        return
    }
    if (root == null) {
        event.player.setStatusMessage(Component.literal("卫星导航界面加载失败，请检查 UI 文件。"))
        return
    }
    event.success(root)
})

ServerEvents.recipes(event => {
    event
        .shaped("createdelight:folded_mapping_satellite", ["PTP", "ACA", "PBP"], {
            P: "northstar:titanium_sheet",
            T: "minecraft:spyglass",
            A: "northstar:advanced_circuit",
            C: "create:precision_mechanism",
            B: "create:brass_casing"
        })
        .id("createdelight:shaped/folded_mapping_satellite")

    event
        .shaped("createdelight:satellite_navigation_data_card", [" T ", "ACA", " P "], {
            T: "minecraft:compass",
            A: "northstar:circuit",
            C: "create:precision_mechanism",
            P: "minecraft:paper"
        })
        .id("createdelight:shaped/satellite_navigation_data_card")
})
