function orderSubmissionTranslate(key) {
    return Component.translate(key)
}

function orderSubmissionTranslateArgs(key, args) {
    if (args == null || args.length <= 0)
        return Component.translate(key)
    if (args.length == 1)
        return Component.translate(key, args[0])
    if (args.length == 2)
        return Component.translate(key, args[0], args[1])
    if (args.length == 3)
        return Component.translate(key, args[0], args[1], args[2])
    if (args.length == 4)
        return Component.translate(key, args[0], args[1], args[2], args[3])
    if (args.length == 5)
        return Component.translate(key, args[0], args[1], args[2], args[3], args[4])
    return Component.translate(key, args)
}

function orderSubmissionTranslateString(key) {
    return Component.translate(key).getString()
}

function orderSubmissionTranslateStringArgs(key, args) {
    return orderSubmissionTranslateArgs(key, args).getString()
}

function setOrderSubmissionStatus(statusWidget, key, args) {
    if (statusWidget != null && statusWidget.setText != null) {
        if (args == null)
            statusWidget.setText(orderSubmissionTranslateString(key))
        else
            statusWidget.setText(orderSubmissionTranslateStringArgs(key, args))
    }
}

function formatOrderSubmissionDuration(ticks) {
    let seconds = Math.max(0, Math.ceil(ticks / 20))
    let minutes = Math.floor(seconds / 60)
    let rest = seconds % 60
    return `${minutes}:${rest < 10 ? "0" : ""}${rest}`
}

function setOrderSubmissionProcessStatus(machine, statusWidget) {
    if (!isOrderSubmissionProcessing(machine)) {
        let buffered = getOrderSubmissionBufferedPackageCount(machine)
        if (isOrderSubmissionReturningPackages(machine))
            setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.returningPackages,
                [getOrderSubmissionPendingPackageReturnCount(machine)])
        else if (buffered >= ORDER_SUBMISSION_PACKAGE_BUFFER_CAPACITY)
            setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.bufferFull, [buffered, ORDER_SUBMISSION_PACKAGE_BUFFER_CAPACITY])
        else if (buffered > 0) {
            let analysis = getOrderSubmissionProgress(machine)
            if (analysis != null)
                setOrderSubmissionProgressStatus(statusWidget, analysis)
            else
                setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.buffered, [buffered, ORDER_SUBMISSION_PACKAGE_BUFFER_CAPACITY])
        }
        else
            setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.ready)
        return
    }

    let remaining = getOrderSubmissionRemainingTicks(machine)
    if (remaining > 0)
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.processing, [formatOrderSubmissionDuration(remaining)])
    else
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.finishedWaitingOutput)
}

function getOrderSubmissionProgress(machine) {
    let orderInput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.orderInput)
    let orderRef = getFirstOrderSubmissionStack(orderInput, stack => isOrderSubmissionOrderStack(stack))
    if (orderRef == null)
        return null
    let orderInfo = getOrderSubmissionOrderInfo(orderRef.stack)
    let packages = getOrderSubmissionBufferedPackages(machine)
    if (orderInfo == null || packages.length <= 0)
        return null
    let analysis = global.Order.analyzePackages(orderInfo, createOrderSubmissionPackageTransfer(packages))
    analysis.milestone = machine.customData.getInt(ORDER_SUBMISSION_DATA.milestoneStage)
    return analysis
}

function clearOrderSubmissionMilestone(machine) {
    if (machine == null)
        return
    machine.customData.putString(ORDER_SUBMISSION_DATA.milestoneOrderFingerprint, "")
    machine.customData.putInt(ORDER_SUBMISSION_DATA.milestoneStage, 0)
}

function getOrderSubmissionMilestoneForProgress(progress) {
    let percent = Math.floor(Math.max(0, Math.min(1, Number(progress) || 0)) * 100)
    let stage = 0
    ORDER_SUBMISSION_MILESTONES.forEach(milestone => {
        if (percent >= milestone)
            stage = milestone
    })
    return stage
}

function notifyOrderSubmissionMilestone(machine, milestone) {
    if (machine == null || machine.level == null)
        return
    let player = machine.level.getNearestPlayer(
        machine.pos.x + 0.5,
        machine.pos.y + 0.5,
        machine.pos.z + 0.5,
        8,
        false
    )
    if (player != null)
        player.tell(Text.translate(ORDER_SUBMISSION_LANG.milestoneReached, [milestone]))
}

function updateOrderSubmissionMilestones(machine) {
    if (machine == null || isOrderSubmissionProcessing(machine) || isOrderSubmissionReturningPackages(machine))
        return

    let orderInput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.orderInput)
    let orderRef = getFirstOrderSubmissionStack(orderInput, stack => isOrderSubmissionOrderStack(stack))
    if (orderRef == null) {
        clearOrderSubmissionMilestone(machine)
        return
    }

    let fingerprint = getOrderSubmissionStackFingerprint(orderRef.stack)
    let storedFingerprint = machine.customData.getString(ORDER_SUBMISSION_DATA.milestoneOrderFingerprint)
    if (storedFingerprint != fingerprint) {
        machine.customData.putString(ORDER_SUBMISSION_DATA.milestoneOrderFingerprint, fingerprint)
        machine.customData.putInt(ORDER_SUBMISSION_DATA.milestoneStage, 0)
    }

    let analysis = getOrderSubmissionProgress(machine)
    if (analysis == null)
        return
    let previousStage = machine.customData.getInt(ORDER_SUBMISSION_DATA.milestoneStage)
    let nextStage = getOrderSubmissionMilestoneForProgress(analysis.progress)
    if (nextStage <= previousStage)
        return

    ORDER_SUBMISSION_MILESTONES.forEach(milestone => {
        if (milestone > previousStage && milestone <= nextStage)
            notifyOrderSubmissionMilestone(machine, milestone)
    })
    machine.customData.putInt(ORDER_SUBMISSION_DATA.milestoneStage, nextStage)
}

function setOrderSubmissionProgressStatus(statusWidget, analysis) {
    if (analysis == null)
        return
    let args = [
        Math.floor(Math.max(0, Math.min(1, analysis.progress)) * 100),
        analysis.matched,
        analysis.required,
        analysis.qualityRejected
    ]
    let milestone = analysis.milestone == null ? 0 : Number(analysis.milestone)
    if (milestone > 0) {
        args.push(milestone)
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.progressMilestone, args)
    } else
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.progress, args)
}

function setOrderSubmissionButtonText(button, label) {
    if (button == null)
        return
    try {
        let text = new global.CDServerJavaClasses.$TextTexture(label)
        text.setColor(0xFFFFFF)
        text.setDropShadow(false)
        button.setButtonTexture(global.CDServerJavaClasses.$ResourceBorderTexture.BUTTON_COMMON, text)
    } catch (error) {
        button.setHoverTooltips(Text.of(label))
    }
}

function configureOrderSubmissionTooltips(root) {
    let submitButton = root.getFirstWidgetById(ORDER_SUBMISSION_WIDGETS.submitButton)
    if (submitButton != null) {
        submitButton.setHoverTooltips(
            orderSubmissionTranslate(ORDER_SUBMISSION_LANG.submitTip1),
            orderSubmissionTranslate(ORDER_SUBMISSION_LANG.submitTip2),
            orderSubmissionTranslate(ORDER_SUBMISSION_LANG.submitTip3)
        )
    }
}
