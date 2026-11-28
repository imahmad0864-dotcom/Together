const { NotFoundError } = require('../../shared/errors')
const planRepository = require('./plan.repository')

const planService = {
    list() {
        return planRepository.findActive()
    },

    async get(id) {
        const plan = await planRepository.findById(id)
        if (!plan || !plan.isActive) throw new NotFoundError('Plan not found.')
        return plan
    },

    async requireActive(id) {
        const plan = await planRepository.findActiveById(id)
        if (!plan) throw new NotFoundError('Plan not found.')
        return plan
    },

    create(data) {
        return planRepository.create(data)
    },

    async update(id, data) {
        const plan = await planRepository.update(id, data)
        if (!plan) throw new NotFoundError('Plan not found.')
        return plan
    },

    async deactivate(id) {
        const plan = await planRepository.deactivate(id)
        if (!plan) throw new NotFoundError('Plan not found.')
        return plan
    },
}

module.exports = planService
