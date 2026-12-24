function getOrderSubmissionTraitStorage(machine, name) {
    let trait = machine == null ? null : machine.getTraitByName(name)
    return trait == null ? null : trait.storage
}

function isOrderSubmissionStackEmpty(stack) {
    return stack == null || stack.empty || stack.isEmpty && stack.isEmpty() || stack.is && stack.is("air") || stack.count <= 0
}

function isOrderSubmissionOrderStack(stack) {
    return !isOrderSubmissionStackEmpty(stack) && findOrderInSubmissionStack(stack) != null
}

function getOrderSubmissionOrderInfo(stack) {
    let orderStack = findOrderInSubmissionStack(stack)
    if (orderStack == null || orderStack.nbt == null)
        return null
    return orderStack.nbt.createdelightOrderInfo
}

function isOrderSubmissionValidOrder(stack) {
    return getOrderSubmissionOrderInfo(stack) != null
}

function setOrderSubmissionStorageFilters(machine) {
    let locked = isOrderSubmissionProcessing(machine) || isOrderSubmissionReturningPackages(machine)
    let orderInput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.orderInput)
    if (orderInput != null)
        orderInput.setFilter(item => !locked && isOrderSubmissionOrderStack(item))

    let packageInput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.packageInput)
    if (packageInput != null)
        packageInput.setFilter(item => !locked
            && getOrderSubmissionBufferedPackageCount(machine) < ORDER_SUBMISSION_PACKAGE_BUFFER_CAPACITY
            && isOrderSubmissionPlainPackage(item))

    let orderReturn = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.orderReturn)
    if (orderReturn != null)
        orderReturn.setFilter(item => !isOrderSubmissionStackEmpty(item) && item.is("createdelight:order"))

    let packageReturn = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.packageReturn)
    if (packageReturn != null)
        packageReturn.setFilter(item => isOrderSubmissionPackage(item))

    let rewardOutput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.rewardOutput)
    if (rewardOutput != null)
        rewardOutput.setFilter(item => isOrderSubmissionPackage(item))
}

function getFirstOrderSubmissionStack(storage, predicate) {
    if (storage == null)
        return null
    for (let slot = 0; slot < storage.slots; slot++) {
        let stack = storage.getStackInSlot(slot)
        if (!isOrderSubmissionStackEmpty(stack) && (predicate == null || predicate(stack)))
            return { slot: slot, stack: stack }
    }
    return null
}

function createOrderSubmissionTransferFromStorage(storage, predicate) {
    let transfer = new ItemStackTransfer()
    transfer.setSize(storage == null ? 0 : storage.slots)
    if (storage == null)
        return transfer

    for (let slot = 0; slot < storage.slots; slot++) {
        let stack = storage.getStackInSlot(slot)
        if (!isOrderSubmissionStackEmpty(stack) && (predicate == null || predicate(stack)))
            transfer.setStackInSlot(slot, stack.copy())
    }
    return transfer
}

function createOrderSubmissionPackageTransfer(packages) {
    let transfer = new ItemStackTransfer()
    transfer.setSize(packages.length)
    packages.forEach((stack, slot) => transfer.setStackInSlot(slot, stack.copyWithCount(1)))
    return transfer
}

function getOrderSubmissionStacks(storage, predicate) {
    let stacks = []
    if (storage == null)
        return stacks

    for (let slot = 0; slot < storage.slots; slot++) {
        let stack = storage.getStackInSlot(slot)
        if (!isOrderSubmissionStackEmpty(stack) && (predicate == null || predicate(stack)))
            stacks.push({ slot: slot, stack: stack.copy() })
    }
    return stacks
}

function getOrderSubmissionStackFingerprint(stack) {
    if (isOrderSubmissionStackEmpty(stack))
        return "empty"
    let nbt = stack.nbt == null ? "" : stack.nbt.toString()
    return `${stack.id}|${stack.count}|${nbt}`
}

function createOrderSubmissionInputFingerprint(orderRef, packages) {
    let parts = []
    if (orderRef != null)
        parts.push(`order:${orderRef.slot}:${getOrderSubmissionStackFingerprint(orderRef.stack)}`)
    packages.forEach((stack, index) => {
        parts.push(`package:${index}:${getOrderSubmissionStackFingerprint(stack)}`)
    })
    return parts.join("\n")
}

function createCurrentOrderSubmissionInputFingerprint(machine) {
    let orderInput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.orderInput)
    let orderRef = getFirstOrderSubmissionStack(orderInput, stack => isOrderSubmissionOrderStack(stack))
    return createOrderSubmissionInputFingerprint(orderRef, getOrderSubmissionBufferedPackages(machine))
}

function toOrderSubmissionStackList(stacks) {
    let list = new global.CDServerJavaClasses.$ArrayList()
    if (stacks == null)
        return list
    for (let i = 0; i < stacks.length; i++) {
        let stack = stacks[i]
        if (!isOrderSubmissionStackEmpty(stack))
            list.add(stack.copy())
    }
    return list
}

function createOrderSubmissionStorageSnapshot(storage) {
    return global.CDServerJavaClasses.$CDItemTransfer.snapshot(storage)
}

function canOrderSubmissionInsertAll(storage, stacks) {
    return global.CDServerJavaClasses.$CDItemTransfer.canInsertAll(storage, toOrderSubmissionStackList(stacks))
}

function insertOrderSubmissionStacks(storage, stacks, machine) {
    let transfer = global.CDServerJavaClasses.$CDItemTransfer
    let remainders = transfer.insertAll(storage, toOrderSubmissionStackList(stacks))
    if (remainders.isEmpty())
        return true
    if (machine != null && machine.level != null) {
        for (let i = 0; i < remainders.size(); i++) {
            transfer.dropRemainder(machine.level, machine.pos, remainders.get(i))
        }
    }
    return false
}

function extractOrderSubmissionStacks(storage, stacks) {
    let extractedStacks = []
    if (storage == null || stacks == null)
        return extractedStacks
    for (let i = 0; i < stacks.length; i++) {
        let ref = stacks[i]
        if (ref == null || isOrderSubmissionStackEmpty(ref.stack))
            continue
        let extracted = storage.extractItem(ref.slot, ref.stack.count, false, true)
        if (!isOrderSubmissionStackEmpty(extracted))
            extractedStacks.push(extracted.copy())
    }
    return extractedStacks
}
