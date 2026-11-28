const Plan = require('./plan.model')

const planRepository = {
    findActive() {
        return Plan.find({ isActive: true }).sort({ price: 1 })
    },

    findById(id) {
        return Plan.findById(id)
    },

    findActiveById(id) {
        return Plan.findOne({ _id: id, isActive: true })
    },

    create(data) {
        return Plan.create(data)
    },

    update(id, data) {
        return Plan.findByIdAndUpdate(id, data, {
            returnDocument: 'after',
            runValidators: true,
        })
    },

    deactivate(id) {
        return Plan.findByIdAndUpdate(id, { isActive: false }, { returnDocument: 'after' })
    },
}

module.exports = planRepository
