function getOrderSubmissionTime(machine) {
    return machine == null || machine.level == null ? 0 : Math.floor(machine.level.time)
}

function isOrderSubmissionProcessing(machine) {
    return machine != null && machine.customData.getBoolean(ORDER_SUBMISSION_DATA.processing)
}

function clearOrderSubmissionProcess(machine) {
    if (machine == null) return
    machine.customData.putBoolean(ORDER_SUBMISSION_DATA.processing, false)
    machine.customData.putDouble(ORDER_SUBMISSION_DATA.startedTime, 0)
    machine.customData.putDouble(ORDER_SUBMISSION_DATA.finishTime, 0)
    machine.customData.putString(ORDER_SUBMISSION_DATA.inputFingerprint, "")
    setOrderSubmissionStorageFilters(machine)
}

function getOrderSubmissionRemainingTicks(machine) {
    if (!isOrderSubmissionProcessing(machine)) return 0
    return Math.max(0, machine.customData.getDouble(ORDER_SUBMISSION_DATA.finishTime) - getOrderSubmissionTime(machine))
}

function returnOrderSubmissionInputs(machine, orderRef, packageRefs, statusWidget) {
    let orderInput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.orderInput)
    let packageInput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.packageInput)
    let orderReturn = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.orderReturn)
    let packageReturn = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.packageReturn)

    let rawOrderStacks =
        orderRef == null || isOrderSubmissionPackage(orderRef.stack)
            ? []
            : [{ slot: orderRef.slot, stack: orderRef.stack.copyWithCount(1) }]
    let orderPackageStacks =
        orderRef == null || !isOrderSubmissionPackage(orderRef.stack)
            ? []
            : [{ slot: orderRef.slot, stack: orderRef.stack.copyWithCount(1) }]
    let packageStacks = packageRefs.map(ref => ({ slot: ref.slot, stack: ref.stack.copy() }))
    let allPackageStacks = orderPackageStacks.concat(packageStacks)

    if (
        !canOrderSubmissionInsertAll(
            orderReturn,
            rawOrderStacks.map(ref => ref.stack)
        ) ||
        !canOrderSubmissionInsertAll(
            packageReturn,
            allPackageStacks.map(ref => ref.stack)
        )
    ) {
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.returnBlocked)
        return false
    }

    let actualRawOrders = []
    let actualOrderPackages = []
    if (orderRef != null && orderInput != null) {
        let extractedOrder = orderInput.extractItem(orderRef.slot, 1, false, true)
        if (!isOrderSubmissionStackEmpty(extractedOrder)) {
            if (isOrderSubmissionPackage(extractedOrder)) actualOrderPackages.push(extractedOrder.copyWithCount(1))
            else actualRawOrders.push(extractedOrder.copyWithCount(1))
        }
    }
    let actualPackages = extractOrderSubmissionStacks(packageInput, packageStacks)
    insertOrderSubmissionStacks(orderReturn, actualRawOrders, machine)
    insertOrderSubmissionStacks(packageReturn, actualOrderPackages.concat(actualPackages), machine)
    clearOrderSubmissionMilestone(machine)
    setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.returned)
    return true
}

function validateOrderSubmissionInputs(machine, statusWidget, returnInvalidInputs) {
    let orderInput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.orderInput)

    let orderRef = getFirstOrderSubmissionStack(orderInput, stack => isOrderSubmissionOrderStack(stack))
    if (orderRef == null) {
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.missingOrder)
        return null
    }

    if (!isOrderSubmissionValidOrder(orderRef.stack)) {
        if (returnInvalidInputs && returnOrderSubmissionInputs(machine, orderRef, [], statusWidget))
            setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.invalidOrder)
        return null
    }

    let packages = getOrderSubmissionBufferedPackages(machine)
    if (packages.length <= 0) {
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.missingPackage)
        return null
    }

    let packageTransfer = createOrderSubmissionPackageTransfer(packages)
    let orderInfo = getOrderSubmissionOrderInfo(orderRef.stack)
    let analysis = global.Order.analyzePackages(orderInfo, packageTransfer)
    analysis.milestone = machine.customData.getInt(ORDER_SUBMISSION_DATA.milestoneStage)
    if (!analysis.complete) {
        setOrderSubmissionProgressStatus(statusWidget, analysis)
        return null
    }
    let score = global.Order.checkAllPackages([orderInfo], packageTransfer)[0]
    if (score <= 0) {
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.incompleteBuffered, [
            packages.length,
            ORDER_SUBMISSION_PACKAGE_BUFFER_CAPACITY
        ])
        return null
    }

    let settlement = global.OrderDeliverySettlement
    if (settlement == null) {
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.notMatched)
        return null
    }

    return {
        orderInput: orderInput,
        orderRef: orderRef,
        packages: packages,
        orderInfo: orderInfo,
        score: score,
        settlement: settlement,
        fingerprint: createOrderSubmissionInputFingerprint(orderRef, packages)
    }
}

function startOrderSubmissionProcess(machine, statusWidget, returnBufferedWithoutOrder) {
    if (isOrderSubmissionProcessing(machine)) {
        let remaining = getOrderSubmissionRemainingTicks(machine)
        if (remaining > 0)
            setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.alreadyProcessing, [
                formatOrderSubmissionDuration(remaining)
            ])
        else finishOrderSubmissionProcess(machine, statusWidget)
        return false
    }

    ingestOrderSubmissionPackages(machine)
    updateOrderSubmissionMilestones(machine)
    let orderInput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.orderInput)
    let orderRef = getFirstOrderSubmissionStack(orderInput, stack => isOrderSubmissionOrderStack(stack))
    if (orderRef == null && returnBufferedWithoutOrder && startOrderSubmissionPackageReturn(machine, statusWidget))
        return false

    let validation = validateOrderSubmissionInputs(machine, statusWidget, true)
    if (validation == null) return false

    let startedTime = getOrderSubmissionTime(machine)
    let finishTime = startedTime + ORDER_SUBMISSION_PROCESS_TICKS
    machine.customData.putBoolean(ORDER_SUBMISSION_DATA.processing, true)
    machine.customData.putDouble(ORDER_SUBMISSION_DATA.startedTime, startedTime)
    machine.customData.putDouble(ORDER_SUBMISSION_DATA.finishTime, finishTime)
    machine.customData.putString(ORDER_SUBMISSION_DATA.inputFingerprint, validation.fingerprint)
    machine.customData.putBoolean(ORDER_SUBMISSION_DATA.returningPackages, false)
    setOrderSubmissionStorageFilters(machine)
    updateOrderSubmissionOutputSignal(machine)

    setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.accepted, [
        formatOrderSubmissionDuration(ORDER_SUBMISSION_PROCESS_TICKS)
    ])
    return true
}

function finishOrderSubmissionProcess(machine, statusWidget) {
    if (!isOrderSubmissionProcessing(machine)) return false

    let remaining = getOrderSubmissionRemainingTicks(machine)
    if (remaining > 0) {
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.processing, [
            formatOrderSubmissionDuration(remaining)
        ])
        return false
    }

    let expectedFingerprint = machine.customData.getString(ORDER_SUBMISSION_DATA.inputFingerprint)
    let currentFingerprint = createCurrentOrderSubmissionInputFingerprint(machine)
    if (expectedFingerprint != currentFingerprint) {
        clearOrderSubmissionProcess(machine)
        updateOrderSubmissionOutputSignal(machine)
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.inputChanged)
        return false
    }

    let validation = validateOrderSubmissionInputs(machine, statusWidget, false)
    if (validation == null) {
        clearOrderSubmissionProcess(machine)
        updateOrderSubmissionOutputSignal(machine)
        return false
    }

    let rewardOutput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.rewardOutput)
    let marketModifier = validation.settlement.getMarketModifier(machine.level, validation.orderInfo)
    let rewardBundles = validation.settlement.buildRewardBundles(
        machine.level,
        validation.orderInfo,
        validation.score,
        marketModifier
    )
    if (!canOrderSubmissionInsertAll(rewardOutput, rewardBundles)) {
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.finishedWaitingOutput)
        updateOrderSubmissionOutputSignal(machine)
        return false
    }

    let extractedOrder = validation.orderInput.extractItem(validation.orderRef.slot, 1, false, true)
    if (isOrderSubmissionStackEmpty(extractedOrder)) {
        clearOrderSubmissionProcess(machine)
        updateOrderSubmissionOutputSignal(machine)
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.inputChanged)
        return false
    }
    clearOrderSubmissionBufferedPackages(machine)
    clearOrderSubmissionMilestone(machine)
    insertOrderSubmissionStacks(rewardOutput, rewardBundles, machine)
    clearOrderSubmissionProcess(machine)
    updateOrderSubmissionOutputSignal(machine)

    let summaries = {}
    validation.settlement.recordSettlement(
        machine.level,
        validation.orderInfo,
        validation.score,
        marketModifier,
        summaries
    )
    validation.settlement.flushSummaries(summaries)
    setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.submitted, [
        validation.score.toFixed(2),
        rewardBundles.length
    ])
    return true
}
