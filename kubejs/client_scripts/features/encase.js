// 发送玩家是否按下了Alt键并显示状态文本提示，用于 批量套壳 server_scripts/features/encase.js
let isAltDown = false
let wasAltDown = false
const Encasable = ["create:shaft", "create:belt"]
const Uncasingable = ["create:brass_encased_shaft", "create:andesite_encased_shaft", "create:shaft", "create:belt"]
const beltCasing = ["create:brass_casing", "create:andesite_casing"]
PlayerEvents.tick(event => {
    isAltDown = Client.isAltDown()
    if (isAltDown != wasAltDown) {
        event.player.sendData("isPlayerAltDown", { "Alt": isAltDown })
        wasAltDown = isAltDown
    }

    if (event.level.time % 10 != 0) {
        return
    }
    let viewBlock = event.player.rayTrace(event.player.getAttributeValue("forge:block_reach") + 1, true).block
    let Item = event.player.mainHandItem
    let isCasing = false
    let isEncasable = false
    let isUncasingable = false

    if (Item != null) {
        isCasing = beltCasing.some(i => i == Item.id)
    }
    if (viewBlock != null) {
        isEncasable = Encasable.some(i => i == viewBlock.id)
        isUncasingable = Uncasingable.some(i => i == viewBlock.id)
    }

    if (!Client.isAltDown()) {
        if (isCasing && isEncasable) {
            event.player.setStatusMessage(Text.translate("message.kubejs.chainedcasing"))
            return
        }
        if ("create:wrench" == Item.id && isUncasingable) {
            event.player.setStatusMessage(Text.translate("message.kubejs.chaineduncasing"))
            return
        }
    }
})
