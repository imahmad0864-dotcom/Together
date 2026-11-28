const planService = require('./plan.service')
const { validatePlan, validatePlanId } = require('./plan.validation')

const listPlans = async (req, res) => {
    return res.status(200).json(await planService.list())
}

const getPlan = async (req, res) => {
    return res.status(200).json(await planService.get(validatePlanId(req.params.id)))
}

const createPlan = async (req, res) => {
    const plan = await planService.create(validatePlan(req.body))
    return res.status(201).json(plan)
}

const updatePlan = async (req, res) => {
    const id = validatePlanId(req.params.id)
    const plan = await planService.update(id, validatePlan(req.body, true))
    return res.status(200).json(plan)
}

const deletePlan = async (req, res) => {
    await planService.deactivate(validatePlanId(req.params.id))
    return res.status(200).json({ message: 'Plan deactivated successfully.' })
}

module.exports = { listPlans, getPlan, createPlan, updatePlan, deletePlan }
