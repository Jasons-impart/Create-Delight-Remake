function isOrderSubmissionPackage(stack) {
    return !isOrderSubmissionStackEmpty(stack) && stack.hasTag("create:packages")
}

function findOrderInSubmissionStack(stack) {
    if (isOrderSubmissionStackEmpty(stack))
        return null
    if (stack.is("createdelight:order"))
        return stack
    if (!stack.hasTag("create:packages"))
        return null

    let found = null
    global.CDServerJavaClasses.$PackageItem.getContents(stack).allItems.forEach(content => {
        if (found == null && content.is("createdelight:order"))
            found = content
    })
    return found
}

function isOrderSubmissionPlainPackage(stack) {
    return isOrderSubmissionPackage(stack) && findOrderInSubmissionStack(stack) == null
}

function isOrderSubmissionReturningPackages(machine) {
    return machine != null && machine.customData.getBoolean(ORDER_SUBMISSION_DATA.returningPackages)
}

function getOrderSubmissionBufferedPackages(machine) {
    let packages = []
    if (machine == null)
        return packages

    let buffer = machine.customData.getCompound(ORDER_SUBMISSION_DATA.packageBuffer)
    let count = Math.max(0, Math.min(ORDER_SUBMISSION_PACKAGE_BUFFER_CAPACITY, buffer.getInt("Count")))
    for (let index = 0; index < count; index++) {
        let stack = global.CDServerJavaClasses.$ItemStack.of(buffer.getCompound(`Package${index}`))
        if (isOrderSubmissionPlainPackage(stack))
            packages.push(stack.copyWithCount(1))
    }
    return packages
}

function setOrderSubmissionBufferedPackages(machine, packages) {
    if (machine == null)
        return

    let buffer = new global.CDServerJavaClasses.$CompoundTag()
    let count = Math.min(ORDER_SUBMISSION_PACKAGE_BUFFER_CAPACITY, packages == null ? 0 : packages.length)
    buffer.putInt("Count", count)
    for (let index = 0; index < count; index++) {
        let stackTag = new global.CDServerJavaClasses.$CompoundTag()
        packages[index].copyWithCount(1).save(stackTag)
        buffer.put(`Package${index}`, stackTag)
    }
    machine.customData.put(ORDER_SUBMISSION_DATA.packageBuffer, buffer)
}

function clearOrderSubmissionBufferedPackages(machine) {
    setOrderSubmissionBufferedPackages(machine, [])
}

function getOrderSubmissionBufferedPackageCount(machine) {
    return getOrderSubmissionBufferedPackages(machine).length
}

function getOrderSubmissionPendingPackageReturnCount(machine) {
    let count = getOrderSubmissionBufferedPackageCount(machine)
    let packageInput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.packageInput)
    getOrderSubmissionStacks(packageInput, stack => isOrderSubmissionPlainPackage(stack))
        .forEach(ref => count += ref.stack.count)
    return count
}

function ingestOrderSubmissionPackages(machine, allowWhileReturning) {
    if (machine == null || isOrderSubmissionProcessing(machine)
        || isOrderSubmissionReturningPackages(machine) && !allowWhileReturning)
        return 0

    let packageInput = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.packageInput)
    if (packageInput == null)
        return 0

    let packages = getOrderSubmissionBufferedPackages(machine)
    let refs = getOrderSubmissionStacks(packageInput, stack => isOrderSubmissionPlainPackage(stack))
    let moved = 0

    for (let refIndex = 0; refIndex < refs.length && packages.length < ORDER_SUBMISSION_PACKAGE_BUFFER_CAPACITY; refIndex++) {
        let ref = refs[refIndex]
        let accepted = Math.min(ref.stack.count, ORDER_SUBMISSION_PACKAGE_BUFFER_CAPACITY - packages.length)
        if (accepted > 0) {
            let extracted = packageInput.extractItem(ref.slot, accepted, false, true)
            if (!isOrderSubmissionStackEmpty(extracted)) {
                let actualCount = extracted.count
                for (let count = 0; count < actualCount; count++)
                    packages.push(extracted.copyWithCount(1))
                moved += actualCount
            }
        }
    }

    if (moved > 0) {
        setOrderSubmissionBufferedPackages(machine, packages)
        setOrderSubmissionStorageFilters(machine)
    }
    return moved
}

function pumpOrderSubmissionPackageReturns(machine) {
    if (machine == null || !isOrderSubmissionReturningPackages(machine))
        return 0

    let packageReturn = getOrderSubmissionTraitStorage(machine, ORDER_SUBMISSION_TRAITS.packageReturn)
    if (packageReturn == null)
        return 0

    let moved = 0
    while (true) {
        let packages = getOrderSubmissionBufferedPackages(machine)
        while (packages.length > 0) {
            let remainder = ItemTransferHelper.insertItemStacked(packageReturn, packages[0].copy(), false)
            if (!isOrderSubmissionStackEmpty(remainder)) {
                setOrderSubmissionBufferedPackages(machine, packages)
                return moved
            }
            packages.shift()
            moved++
        }

        setOrderSubmissionBufferedPackages(machine, packages)
        if (ingestOrderSubmissionPackages(machine, true) <= 0)
            break
    }

    machine.customData.putBoolean(ORDER_SUBMISSION_DATA.returningPackages, false)
    setOrderSubmissionStorageFilters(machine)
    return moved
}

function startOrderSubmissionPackageReturn(machine, statusWidget) {
    if (getOrderSubmissionBufferedPackageCount(machine) <= 0)
        return false
    machine.customData.putBoolean(ORDER_SUBMISSION_DATA.returningPackages, true)
    setOrderSubmissionStorageFilters(machine)
    pumpOrderSubmissionPackageReturns(machine)
    let remaining = getOrderSubmissionPendingPackageReturnCount(machine)
    if (remaining > 0)
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.returningPackages, [remaining])
    else
        setOrderSubmissionStatus(statusWidget, ORDER_SUBMISSION_LANG.returned)
    return true
}

function dropOrderSubmissionBufferedPackages(machine) {
    if (machine == null || machine.level == null)
        return
    let packages = getOrderSubmissionBufferedPackages(machine)
    clearOrderSubmissionBufferedPackages(machine)
    packages.forEach(stack => {
        let entity = new global.CDServerJavaClasses.$ItemEntity(
            machine.level,
            machine.pos.x + 0.5,
            machine.pos.y + 0.75,
            machine.pos.z + 0.5,
            stack
        )
        machine.level.addFreshEntity(entity)
    })
}
