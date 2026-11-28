const { NotFoundError, ValidationError } = require('../../shared/errors')
const userService = require('../users/user.service')
const planService = require('../plans/plan.service')

const calculateEndDate = (startDate, billingPeriod) => {
    const endDate = new Date(startDate)
    const monthsToAdd = billingPeriod === 'yearly' ? 12 : 1
    const day = endDate.getUTCDate()

    endDate.setUTCDate(1)
    endDate.setUTCMonth(endDate.getUTCMonth() + monthsToAdd)
    const lastDay = new Date(Date.UTC(
        endDate.getUTCFullYear(),
        endDate.getUTCMonth() + 1,
        0
    )).getUTCDate()
    endDate.setUTCDate(Math.min(day, lastDay))
    return endDate
}

const subscriptionService = {
    async subscribe(userId, planId) {
        const plan = await planService.requireActive(planId)
        const user = await userService.requireById(userId)
        const startDate = new Date()

        user.subscription = {
            plan: plan._id,
            status: 'active',
            startDate,
            endDate: calculateEndDate(startDate, plan.billingPeriod),
        }
        await userService.save(user)
        await user.populate('subscription.plan')
        return user.subscription
    },

    async getCurrent(userId) {
        const user = await userService.requireById(userId, true)
        if (!user.subscription.plan) throw new NotFoundError('No subscription found.')

        if (user.subscription.status === 'active' && user.subscription.endDate <= new Date()) {
            user.subscription.status = 'expired'
            await userService.save(user)
        }
        return user.subscription
    },

    async cancel(userId) {
        const user = await userService.requireById(userId)
        if (!user.subscription.plan || user.subscription.status !== 'active') {
            throw new ValidationError('No active subscription to cancel.')
        }

        user.subscription.status = 'cancelled'
        await userService.save(user)
        await user.populate('subscription.plan')
        return user.subscription
    },
}

module.exports = subscriptionService
