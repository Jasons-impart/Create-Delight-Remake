NetworkEvents.dataReceived("openholo", e => {
    let gui = global.CDClientJavaClasses.$HoloGui.getInstance()
    Client.setScreen(gui)
    gui.onShow()
})
