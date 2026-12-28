function replaceSatelliteUIText(root, id, fallbackX, fallbackY, textSupplier) {
    let oldWidget = root.getFirstWidgetById(id)
    let x = fallbackX
    let y = fallbackY
    if (oldWidget != null) {
        x = oldWidget.getSelfPositionX()
        y = oldWidget.getSelfPositionY()
        root.removeWidget(oldWidget)
    }
    let label = new LabelWidget()
    label.setId(id)
    label.setSelfPosition(x, y)
    label.setTextProvider(textSupplier)
    label.setTextColor(0xffffff)
    root.addWidget(label)
    return label
}

function findMissingSatelliteUIWidgets(widgets) {
    let missing = []
    Object.keys(widgets).forEach(id => {
        if (widgets[id] == null) missing.push(id)
    })
    return missing
}

function replaceSatelliteDimensionSelector(root, serializedSelector, candidateNames) {
    let candidates = new global.CDServerJavaClasses.$ArrayList()
    candidateNames.forEach(name => candidates.add(name))

    let position = serializedSelector.getSelfPosition()
    let size = serializedSelector.getSize()
    let selector = new global.CDServerJavaClasses.$SelectorWidget(
        position.x,
        position.y,
        size.width,
        size.height,
        candidates,
        -1
    )
    selector.setId("target_dimension_selecter")
    selector.setButtonBackground(serializedSelector.getBackgroundTexture())
    root.removeWidget(serializedSelector)
    root.addWidget(selector)
    return selector
}

function createSatelliteNavigationUI(event) {
    if (SATELLITE_NAVIGATION_UI_CREATOR == null) return null

    let root = SATELLITE_NAVIGATION_UI_CREATOR.get()
    if (root == null) return null
    let player = event.player
    let item = event.held
    let data = readSatelliteData(player)
    let availableDimensions = getAvailableTargetDimensions(data)
    let selectableDimensions = availableDimensions
    let selectableDimensionNames = selectableDimensions.map(dimensionName)
    let tag = item.getOrCreateTag()
    let savedDimension = tag.getString(SATELLITE_CARD_DIMENSION_KEY)
    if (selectableDimensions.indexOf(savedDimension) < 0)
        savedDimension = availableDimensions.length > 0 ? availableDimensions[0] : "minecraft:overworld"

    let state = {
        status:
            availableDimensions.length == 0
                ? "没有可用的虚拟卫星，或导航能源已经耗尽。"
                : findSpaceAtlas(player) == null
                  ? "背包中需要携带一份星图。"
                  : "请输入坐标并扫描着陆点。",
        result: "尚未扫描。",
        pending: null
    }

    let widgets = {
        target_dimension_selecter: root.getFirstWidgetById("target_dimension_selecter"),
        waypoint_name_textfield: root.getFirstWidgetById("waypoint_name_textfield"),
        x_pos_textfield: root.getFirstWidgetById("x_pos_textfield"),
        z_pos_textfield: root.getFirstWidgetById("z_pos_textfield"),
        scan_button: root.getFirstWidgetById("scan_button"),
        confirm_button: root.getFirstWidgetById("confirm_button")
    }
    let missingWidgets = findMissingSatelliteUIWidgets(widgets)
    if (missingWidgets.length > 0) {
        let message = `卫星导航界面缺少必要控件：${missingWidgets.join(", ")}`
        console.error(`[Create Delight] ${message}`)
        player.setStatusMessage(Component.literal(message))
        return null
    }

    let dimensionSelector = replaceSatelliteDimensionSelector(
        root,
        widgets.target_dimension_selecter,
        selectableDimensionNames
    )
    let nameField = widgets.waypoint_name_textfield
    let xField = widgets.x_pos_textfield
    let zField = widgets.z_pos_textfield
    let scanButton = widgets.scan_button
    let confirmButton = widgets.confirm_button

    // The synchronized client mirror lets both sides build the same native selector
    // tree containing only active satellite coverage with remaining energy.
    dimensionSelector.setValue(dimensionName(savedDimension))

    let defaultLabel = tag.getString(SATELLITE_CARD_LABEL_KEY) || `${dimensionName(savedDimension)}卫星着陆点`
    let defaultX = tag.getString(SATELLITE_CARD_X_KEY) || `${Math.floor(player.x)}`
    let defaultZ = tag.getString(SATELLITE_CARD_Z_KEY) || `${Math.floor(player.z)}`
    nameField.setCurrentString(defaultLabel)
    nameField.setMaxStringLength(32)
    xField.setCurrentString(defaultX)
    xField.setMaxStringLength(9)
    zField.setCurrentString(defaultZ)
    zField.setMaxStringLength(9)

    scanButton.setButtonTexture(ResourceBorderTexture.BUTTON_COMMON, new TextTexture("扫描着陆点"))
    confirmButton.setButtonTexture(ResourceBorderTexture.BUTTON_COMMON, new TextTexture("写入星图"))
    replaceSatelliteUIText(root, "scan_status_text", 17, 131, () => state.status)
    replaceSatelliteUIText(root, "landing_result_text", 17, 144, () => state.result)

    scanButton.setOnPressCallback(click => {
        if (click.isRemote) return
        try {
            let dimension = dimensionFromName(dimensionSelector.getValue())
            let x = parseSatelliteCoordinate(xField.getCurrentString())
            let z = parseSatelliteCoordinate(zField.getCurrentString())
            if (dimension == null || x == null || z == null) {
                state.pending = null
                state.status = "请选择目标天体，并输入有效的整数 X/Z。"
                state.result = "扫描失败。"
                return
            }

            let label = `${nameField.getCurrentString()}`.trim() || `${dimensionName(dimension)}卫星着陆点`
            let request = { label: label, x: x, z: z }
            state.status = `正在扫描${dimensionName(dimension)}……`
            let result = scanSatelliteNavigation(player, dimension, request)
            if (!result.ok) {
                state.pending = null
                state.status = result.message
                state.result = "扫描失败。"
                return
            }

            state.pending = result.pending
            state.status = `扫描完成；安全评分 ${result.pending.landing.safetyScore}，请确认写入。`
            state.result = satelliteLandingSummary(dimension, request, result.pending.landing)
            tag.putString(SATELLITE_CARD_DIMENSION_KEY, dimension)
            tag.putString(SATELLITE_CARD_LABEL_KEY, label)
            tag.putString(SATELLITE_CARD_X_KEY, `${x}`)
            tag.putString(SATELLITE_CARD_Z_KEY, `${z}`)
        } catch (error) {
            state.pending = null
            state.status = "卫星扫描发生异常。"
            state.result = "扫描失败。"
            console.error(`[Create Delight] Satellite UI scan failed: ${error}`)
        }
    })

    confirmButton.setOnPressCallback(click => {
        if (click.isRemote) return
        try {
            if (state.pending == null) {
                state.status = "请先扫描着陆点。"
                return
            }

            let selectedDimension = dimensionFromName(dimensionSelector.getValue())
            let currentX = parseSatelliteCoordinate(xField.getCurrentString())
            let currentZ = parseSatelliteCoordinate(zField.getCurrentString())
            let currentLabel =
                `${nameField.getCurrentString()}`.trim() || `${dimensionName(state.pending.dimension)}卫星着陆点`
            if (
                selectedDimension != state.pending.dimension ||
                currentX != state.pending.request.x ||
                currentZ != state.pending.request.z ||
                currentLabel != state.pending.request.label
            ) {
                state.pending = null
                state.status = "输入内容已经变化，请重新扫描。"
                state.result = "预览已失效。"
                return
            }

            let result = confirmSatelliteNavigation(player, item, state.pending)
            if (!result.ok) {
                state.status = result.message
                return
            }
            state.status = `航点已写入；卫星剩余能源 ${result.energy}。`
            state.result = `${dimensionName(selectedDimension)}：${result.landing.x}, ${result.landing.y}, ${result.landing.z}`
            state.pending = null
        } catch (error) {
            state.status = "写入星图时发生异常。"
            console.error(`[Create Delight] Satellite UI confirmation failed: ${error}`)
        }
    })

    return root
}
