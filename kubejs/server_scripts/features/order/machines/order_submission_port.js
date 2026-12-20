const ORDER_SUBMISSION_PORT = "createdelight:order_submission_port"

const ORDER_SUBMISSION_TRAITS = {
    orderInput: "order_input",
    packageInput: "package_input",
    orderReturn: "order_return",
    packageReturn: "package_return",
    rewardOutput: "reward_output"
}

const ORDER_SUBMISSION_WIDGETS = {
    submitButton: "submit_button",
    statusText: "status_text"
}

const ORDER_SUBMISSION_PROCESS_TICKS = 90 * 20
const ORDER_SUBMISSION_PACKAGE_BUFFER_CAPACITY = 32
const ORDER_SUBMISSION_MILESTONES = [25, 50, 75]

const ORDER_SUBMISSION_LANG = {
    submit: "gui.createdelight.order_submission_port.submit",
    ready: "gui.createdelight.order_submission_port.status.ready",
    missingOrder: "gui.createdelight.order_submission_port.status.missing_order",
    missingPackage: "gui.createdelight.order_submission_port.status.missing_package",
    invalidOrder: "gui.createdelight.order_submission_port.status.invalid_order",
    invalidPackage: "gui.createdelight.order_submission_port.status.invalid_package",
    notMatched: "gui.createdelight.order_submission_port.status.not_matched",
    rewardBlocked: "gui.createdelight.order_submission_port.status.reward_blocked",
    returnBlocked: "gui.createdelight.order_submission_port.status.return_blocked",
    submitted: "gui.createdelight.order_submission_port.status.submitted",
    accepted: "gui.createdelight.order_submission_port.status.accepted",
    processing: "gui.createdelight.order_submission_port.status.processing",
    alreadyProcessing: "gui.createdelight.order_submission_port.status.already_processing",
    finishedWaitingOutput: "gui.createdelight.order_submission_port.status.finished_waiting_output",
    inputChanged: "gui.createdelight.order_submission_port.status.input_changed",
    returned: "gui.createdelight.order_submission_port.status.returned",
    buffered: "gui.createdelight.order_submission_port.status.buffered",
    bufferFull: "gui.createdelight.order_submission_port.status.buffer_full",
    incompleteBuffered: "gui.createdelight.order_submission_port.status.incomplete_buffered",
    progress: "gui.createdelight.order_submission_port.status.progress",
    progressMilestone: "gui.createdelight.order_submission_port.status.progress_milestone",
    milestoneReached: "message.createdelight.order_submission_port.milestone_reached",
    returningPackages: "gui.createdelight.order_submission_port.status.returning_packages",
    submitTip1: "tooltip.createdelight.order_submission_port.submit.1",
    submitTip2: "tooltip.createdelight.order_submission_port.submit.2",
    submitTip3: "tooltip.createdelight.order_submission_port.submit.3"
}

const ORDER_SUBMISSION_DATA = {
    powered: "powered",
    processing: "processing",
    startedTime: "startedTime",
    finishTime: "finishTime",
    inputFingerprint: "inputFingerprint",
    outputSignal: "outputSignal",
    packageBuffer: "packageBuffer",
    returningPackages: "returningPackages",
    milestoneOrderFingerprint: "milestoneOrderFingerprint",
    milestoneStage: "milestoneStage"
}

function hasOrderSubmissionRewardOutput(machine) {
    let rewardOutput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.rewardOutput)
    if (rewardOutput == null)
        return false
    for (let slot = 0; slot < rewardOutput.slots; slot++) {
        if (!isOrderSubmissionStackEmpty(rewardOutput.getStackInSlot(slot)))
            return true
    }
    return false
}

function getOrderSubmissionOutputSignal(machine) {
    if (isOrderSubmissionProcessing(machine) && getOrderSubmissionRemainingTicks(machine) <= 0)
        return 0
    return hasOrderSubmissionRewardOutput(machine) ? 0 : 15
}

function updateOrderSubmissionOutputSignal(machine) {
    if (machine == null)
        return
    let signal = getOrderSubmissionOutputSignal(machine)
    if (machine.customData.getInt(ORDER_SUBMISSION_DATA.outputSignal) == signal)
        return
    machine.customData.putInt(ORDER_SUBMISSION_DATA.outputSignal, signal)
    machine.setOutputSignal(signal, machine.getFrontFacing().get())
    machine.updateSignal()
}

function handleOrderSubmissionPulse(machine) {
    let powered = machine.level.hasNeighborSignal(machine.pos)
    let wasPowered = machine.customData.getBoolean(ORDER_SUBMISSION_DATA.powered)
    machine.customData.putBoolean(ORDER_SUBMISSION_DATA.powered, powered)
    if (powered && !wasPowered)
        startOrderSubmissionProcess(machine, null, false)
}

MBDMachineEvents.onLoad(ORDER_SUBMISSION_PORT, e => {
    setOrderSubmissionStorageFilters(e.event.machine)
    updateOrderSubmissionMilestones(e.event.machine)
    updateOrderSubmissionOutputSignal(e.event.machine)
})

MBDMachineEvents.onPlaced(ORDER_SUBMISSION_PORT, e => {
    setOrderSubmissionStorageFilters(e.event.machine)
    updateOrderSubmissionMilestones(e.event.machine)
    updateOrderSubmissionOutputSignal(e.event.machine)
})

MBDMachineEvents.onNeighborChanged(ORDER_SUBMISSION_PORT, e => {
    let event = e.event
    const { machine } = event
    setOrderSubmissionStorageFilters(machine)
    handleOrderSubmissionPulse(machine)
})

MBDMachineEvents.onTick(ORDER_SUBMISSION_PORT, e => {
    const { machine } = e.event
    if (isOrderSubmissionReturningPackages(machine))
        pumpOrderSubmissionPackageReturns(machine)
    else if (!isOrderSubmissionProcessing(machine))
        ingestOrderSubmissionPackages(machine)
    if (machine.level.time % 20 != 0)
        return
    if (!isOrderSubmissionProcessing(machine))
        updateOrderSubmissionMilestones(machine)
    if (isOrderSubmissionProcessing(machine))
        finishOrderSubmissionProcess(machine, null)
    updateOrderSubmissionOutputSignal(machine)
})

MBDMachineEvents.onRemoved(ORDER_SUBMISSION_PORT, e => {
    dropOrderSubmissionBufferedPackages(e.event.machine)
})

MBDMachineEvents.onUI(ORDER_SUBMISSION_PORT, e => {
    const { machine, root } = e.event
    setOrderSubmissionStorageFilters(machine)
    updateOrderSubmissionMilestones(machine)
    updateOrderSubmissionOutputSignal(machine)
    configureOrderSubmissionTooltips(root)

    let submitButton = root.getFirstWidgetById(ORDER_SUBMISSION_WIDGETS.submitButton)
    let statusText = root.getFirstWidgetById(ORDER_SUBMISSION_WIDGETS.statusText)
    setOrderSubmissionButtonText(submitButton, orderSubmissionTranslateString(ORDER_SUBMISSION_LANG.submit))
    setOrderSubmissionProcessStatus(machine, statusText)

    if (submitButton != null) {
        submitButton.setOnPressCallback(clickData => {
            if (!clickData.isRemote)
                startOrderSubmissionProcess(machine, statusText, true)
        })
    }
})
