var queuedSellBinMessages = {}
var pendingSellBinMessages = {}

function queueSellBinMessage(player, values, tradeList) {
    if (!(player instanceof global.CDServerJavaClasses.$ServerPlayer)) return

    let playerId = player.uuid.toString()
    if (queuedSellBinMessages[playerId] == null) {
        queuedSellBinMessages[playerId] = { value: 0, trades: [] }
    }

    queuedSellBinMessages[playerId].value += values
    tradeList.forEach(trade => {
        queuedSellBinMessages[playerId].trades.push(trade)
    })
}

function sendSellBinMessage(server, playerId, message) {
    if (message == null || message.value <= 0) return

    let player = server.getPlayerList().getPlayer(global.CDServerJavaClasses.$UUID.fromString(playerId))
    if (player == null) return
    player.connection.send(
        new global.CDServerJavaClasses.$ClientboundSetTitleTextPacket(
            Component.translate("message.createdelight.sell_bin_hint").color(Color.GOLD)
        )
    )
    player.connection.send(
        new global.CDServerJavaClasses.$ClientboundSetSubtitleTextPacket(
            global.MoneyUtil.convertBaseValueToString(message.value).color(Color.GOLD)
        )
    )
    player.sendData("kubejs_player_playsound", { soundEvent: "iceandfire:gold_pile_step" })
    player.tell(Component.of("§f             §6出货单  §r"))
    player.tell(Component.of("§e-----------------------"))
    message.trades.forEach(trade => {
        player.tell(trade)
    })
    let total = Component.translate(
        "message.createdelight.sell_bin_total",
        global.MoneyUtil.convertBaseValueToString(message.value)
    )
    player.tell(total)
    player.tell(Component.of("§e-----------------------"))
}

ServerEvents.tick(e => {
    let messages = pendingSellBinMessages
    pendingSellBinMessages = queuedSellBinMessages
    queuedSellBinMessages = {}
    Object.keys(messages).forEach(playerId => {
        sendSellBinMessage(e.server, playerId, messages[playerId])
    })
})

MBDMachineEvents.onTick("createdelight:sell_bin", e => {
    const { machine } = e.event
    if (machine.level.dayTime() % 24000 != 20) return
    if (!machine.customData.hasUUID("owner")) return
    let player = machine.level.getPlayerByUUID(machine.customData.getUUID("owner"))
    if (player == null) return
    let itemSlots = machine.getCapability(ForgeCapabilities.ITEM_HANDLER).orElse(null)
    let values = 0
    let tradeList = []
    itemSlots.allItems.filter(global.isAcceptableToSellBin).forEach(itemSlot => {
        let slotValue = 0
        let trade = Component.of("")

        let baseValue = global.MoneyUtil.calculateFoodValue(itemSlot)

        if (baseValue > 0) {
            let Quality = global.CDServerJavaClasses.$QualityUtils.getQuality(itemSlot)
            let Qlevel = Quality.level()
            slotValue = itemSlot.count * baseValue
            trade = Component.of(itemSlot.hoverName)
            switch (Qlevel) {
                case 1:
                    trade.append(" ★     ")
                    break
                case 2:
                    trade.append(" ★★   ")
                    break
                case 3:
                    trade.append(" ★★★ ")
                    break
            }
        }
        if (slotValue >= 1) {
            values += slotValue
            trade.append(global.MoneyUtil.convertBaseValueToString(slotValue))
            tradeList.push(trade)
            itemSlot.shrink(itemSlot.count)
        }
        // else if(slotValue != 0) {
        //     trade.append(" <1\uAA01")
        //     tradeList.push(trade)
        //     itemSlot.shrink(itemSlot.count)
        // }
    })
    let coinValue = global.MoneyUtil.coinValueFromBase(values)
    if (!coinValue.empty) {
        if (player != null) {
            queueSellBinMessage(player, values, tradeList)
            global.MoneyUtil.insertPlayerMoney(player, coinValue)
        } else {
            global.MoneyUtil.convertBaseValueToItems(values).forEach(coin => {
                itemSlots.insertItem(coin, false)
            })
        }
    }
})
//初始化存储玩家数据
MBDMachineEvents.onPlaced("createdelight:sell_bin", e => {
    const { machine } = e.event
    /**@type {Internal.Player} */
    let player = e.event.player
    if (!player.player || player.fake) return
    machine.customData.putUUID("owner", player.uuid)
})
