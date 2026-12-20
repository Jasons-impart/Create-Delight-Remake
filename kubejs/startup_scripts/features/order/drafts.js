// priority: 950

Order.getClauseKey = function (stack) {
    if (stack == null || !stack.is("createdelight:order_clause"))
        return null
    return stack.nbt == null || stack.nbt.OrderClause == null
        ? null
        : `${stack.nbt.OrderClause}`
}

Order.getClause = function (stackOrKey) {
    let key = typeof stackOrKey == "string" ? stackOrKey : this.getClauseKey(stackOrKey)
    return key == null ? null : this.orderClauses[key]
}

Order.validateDraftClause = function (draft, clauseKey) {
    let clause = this.getClause(`${clauseKey}`)
    if (clause == null)
        return "unknown"

    clauseKey = `${clauseKey}`
    let existing = this.toArray(draft.Clauses)
        .map(value => `${value}`)
    if (existing.indexOf(clauseKey) >= 0)
        return "duplicate"
    if (existing.length >= 2)
        return "slots"
    if (clause.exclusive && existing.length > 0)
        return "incompatible"

    let minGrade = clause.minGrade == null ? 1 : clause.minGrade
    let maxGrade = clause.maxGrade == null ? 6 : clause.maxGrade
    for (let i = 0; i < existing.length; i++) {
        let other = this.getClause(existing[i])
        if (other == null)
            continue
        if (other.exclusive || other.category == clause.category)
            return "incompatible"
        minGrade = Math.max(minGrade, other.minGrade == null ? 1 : other.minGrade)
        maxGrade = Math.min(maxGrade, other.maxGrade == null ? 6 : other.maxGrade)
    }
    if (minGrade > maxGrade)
        return "grade"
    let draftGrade = draft == null || draft.Grade == null ? 0 : Math.round(Number(draft.Grade) || 0)
    if (draftGrade > 0 && (draftGrade < minGrade || draftGrade > maxGrade))
        return "grade"
    if (existing.length + 1 > 1 && maxGrade <= 2)
        return "slots"
    return null
}

Order.applyDraftClause = function (orderStack, clauseStack) {
    if (orderStack == null || clauseStack == null || !orderStack.is("createdelight:unopened_order"))
        return false

    let clauseKey = this.getClauseKey(clauseStack)
    if (clauseKey == null)
        return false

    let nbt = orderStack.nbt || {}
    let draft = nbt.OrderDraft || {}
    if (this.validateDraftClause(draft, clauseKey) != null)
        return false

    draft.Clauses = this.toArray(draft.Clauses).map(value => `${value}`).concat([clauseKey])
    this.clearDraftPreview(draft)
    nbt.OrderDraft = draft
    orderStack.nbt = nbt
    return true
}

Order.createSpecFromDraft = function (draft) {
    this.ensureDataLoaded()
    let spec = {}
    if (draft == null)
        return null

    let customerSeal = draft.customerSeal == null ? null : `${draft.customerSeal}`
    let categorySeal = draft.categorySeal == null ? null : `${draft.categorySeal}`
    let clauses = this.toArray(draft.Clauses).map(value => `${value}`)
    let draftGrade = draft.Grade == null ? 0 : Number(draft.Grade)
    let boardKind = draft.BoardKind == null ? null : `${draft.BoardKind}`
    let requiredCategories = this.toArray(draft.requiredCategories).map(value => `${value}`)
    let boardMarketMultiplier = Number(draft.BoardMarketMultiplier)
    if (draft.requiredCategory != null && requiredCategories.indexOf(`${draft.requiredCategory}`) < 0)
        requiredCategories.push(`${draft.requiredCategory}`)
    if (customerSeal == null && categorySeal == null && clauses.length == 0
        && requiredCategories.length == 0 && draftGrade <= 0)
        return null

    spec = this.mergeSpec(spec, { requiredCategories: requiredCategories })

    for (let itemId in this.orderDraftSeals) {
        let seal = this.orderDraftSeals[itemId]
        if (seal.type == "customer" && seal.key == customerSeal)
            spec = this.mergeSpec(spec, seal.spec)
        if (seal.type == "category" && seal.key == categorySeal)
            spec = this.mergeSpec(spec, seal.spec)
    }

    clauses.forEach(clauseKey => {
        let clause = this.getClause(clauseKey)
        if (clause == null)
            return
        spec = this.mergeSpec(spec, clause.spec)
        spec = this.mergeSpec(spec, {
            minGrade: clause.minGrade,
            maxGrade: clause.maxGrade
        })
    })
    if (clauses.length >= 2)
        spec.minGrade = Math.max(spec.minGrade == null ? 1 : spec.minGrade, 3)

    let sealCount = (customerSeal != null ? 1 : 0) + (categorySeal != null ? 1 : 0)
    spec.selectionPrecision = sealCount
    spec.modifiers = clauses
    if (boardKind == "adapted" && requiredCategories.length > 0)
        spec.fixedEntries = true
    if (boardKind == "opportunity" && isFinite(boardMarketMultiplier) && boardMarketMultiplier > 1)
        spec.marketMultiplierFloor = Math.max(1, Math.min(2, boardMarketMultiplier))
    if (draftGrade > 0)
        spec.grade = draftGrade
    spec.source = "draft"
    return spec
}

Order.applyDraftSeal = function (orderStack, sealStack) {
    this.ensureDataLoaded()
    if (orderStack == null || sealStack == null || !orderStack.is("createdelight:unopened_order"))
        return false
    if (!sealStack.is("createdelight:order_seal"))
        return false

    let sealKey = sealStack.nbt == null || sealStack.nbt.OrderSeal == null ? null : `${sealStack.nbt.OrderSeal}`
    let seal = sealKey == null ? null : this.orderDraftSeals[sealKey]
    if (seal == null)
        return false

    let nbt = orderStack.nbt || {}
    let draft = nbt.OrderDraft || {}
    if (seal.type == "customer")
        draft.customerSeal = seal.key
    else if (seal.type == "category")
        draft.categorySeal = seal.key
    else
        return false

    this.clearDraftPreview(draft)
    nbt.OrderDraft = draft
    orderStack.nbt = nbt
    return true
}

Order.removeDraftField = function (draft, key) {
    if (draft == null)
        return
    if (draft.remove != null)
        draft.remove(key)
    else
        delete draft[key]
}

Order.draftSeedModulus = 4294967296

Order.normalizeDraftSeed = function (value) {
    let number = Math.floor(Number(value) || 0)
    number %= this.draftSeedModulus
    return number < 0 ? number + this.draftSeedModulus : number
}

Order.createSeededRandom = function (seed) {
    let state = this.normalizeDraftSeed(seed)
    let modulus = this.draftSeedModulus
    return {
        nextFloat: function (minimum, maximum) {
            state = (state * 1664525 + 1013904223) % modulus
            let value = state / modulus
            if (minimum == null)
                return value
            if (maximum == null)
                return value * Number(minimum)
            return Number(minimum) + (Number(maximum) - Number(minimum)) * value
        }
    }
}

Order.createDraftSeed = function (player) {
    let entropy = Math.floor(Utils.random.nextFloat() * this.draftSeedModulus)
    let time = this.normalizeDraftSeed(this.getTimeRewardGameTime(player))
    let ownerText = `${player.uuid}`
    let owner = 0
    for (let index = 0; index < ownerText.length; index++)
        owner = (owner * 65599 + ownerText.charCodeAt(index)) % this.draftSeedModulus
    return this.normalizeDraftSeed(
        this.normalizeDraftSeed(entropy)
        + this.normalizeDraftSeed(time * 1664525)
        + owner
    )
}

Order.getDraftGenerationSeed = function (draft, attempt) {
    let base = this.normalizeDraftSeed(draft.GenerationSeed)
    let index = this.normalizeDraftSeed(draft.GenerationIndex)
    let retry = this.normalizeDraftSeed(attempt)
    return this.normalizeDraftSeed(
        base
        + this.normalizeDraftSeed(index * 1664525)
        + this.normalizeDraftSeed(retry * 1013904223)
    )
}

Order.clearDraftPreview = function (draft) {
    if (draft == null)
        return false
    let changed = draft.PreviewOrder != null
        || draft.PreviewAttempt != null
        || draft.PreviewSeed != null
        || draft.PreviewDataVersion != null
    this.removeDraftField(draft, "PreviewOrder")
    this.removeDraftField(draft, "PreviewAttempt")
    this.removeDraftField(draft, "PreviewSeed")
    this.removeDraftField(draft, "PreviewDataVersion")
    if (changed) {
        this.removeDraftField(draft, "GenerationSeed")
        this.removeDraftField(draft, "GenerationIndex")
    }
    return changed
}

Order.ensureDraftSeed = function (player, draft) {
    if (draft.GenerationSeed == null)
        draft.GenerationSeed = this.createDraftSeed(player)
    else
        draft.GenerationSeed = this.normalizeDraftSeed(draft.GenerationSeed)
    draft.GenerationIndex = Math.max(0, Math.floor(Number(draft.GenerationIndex) || 0))
}

Order.generateDraftOrder = function (player, draft) {
    let spec = this.createSpecFromDraft(draft)
    let attempt = 0
    while (attempt <= 20) {
        let seed = this.getDraftGenerationSeed(draft, attempt)
        let order = this.create(player, spec, this.createSeededRandom(seed))
        if (order != null && order.entries != null && order.entries.length > 0)
            return order
        attempt++
    }
    return null
}

Order.resetDraftDirections = function (orderStack) {
    if (orderStack == null || !orderStack.is("createdelight:unopened_order"))
        return false

    let nbt = orderStack.nbt || {}
    let draft = nbt.OrderDraft
    if (draft == null)
        return false

    let requiredCategories = this.toArray(draft.requiredCategories)
    let hasDirection = draft.customerSeal != null || draft.categorySeal != null
        || draft.requiredCategory != null || requiredCategories.length > 0 || draft.BoardKind != null
    if (!hasDirection)
        return false

    this.removeDraftField(draft, "customerSeal")
    this.removeDraftField(draft, "categorySeal")
    this.removeDraftField(draft, "requiredCategory")
    this.removeDraftField(draft, "requiredCategories")
    this.removeDraftField(draft, "BoardKind")
    this.removeDraftField(draft, "BoardMarketMultiplier")
    this.clearDraftPreview(draft)
    nbt.OrderDraft = draft
    orderStack.nbt = nbt
    return true
}

Order.openDraft = function (player, draftStack) {
    if (player == null || draftStack == null || !draftStack.is("createdelight:unopened_order"))
        return null

    this.ensureDataLoaded()
    let nbt = draftStack.nbt || {}
    let draft = nbt.OrderDraft || {}
    this.clearDraftPreview(draft)
    this.ensureDraftSeed(player, draft)
    nbt.OrderDraft = draft
    draftStack.nbt = nbt

    let generatedOrder = this.generateDraftOrder(player, draft)
    if (generatedOrder == null || this.toObjectArray(generatedOrder.entries).length == 0)
        return null
    let orderStack = Item.of("createdelight:order", 1, { createdelightOrderInfo: generatedOrder })
    let orderInfo = orderStack.nbt.createdelightOrderInfo
    orderInfo.acceptedGameTime = this.getTimeRewardGameTime(player)
    orderInfo.ownerName = `${player.username}`
    orderInfo.ownerUUID = `${player.uuid}`
    orderStack.nbt.createdelightOrderInfo = orderInfo

    draftStack.shrink(1)
    if (!draftStack.isEmpty()) {
        draft.GenerationIndex = Math.max(0, Math.floor(Number(draft.GenerationIndex) || 0)) + 1
        nbt.OrderDraft = draft
        draftStack.nbt = nbt
    }
    player.give(orderStack)
    return orderStack
}
