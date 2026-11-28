const assert = require('node:assert/strict')
const test = require('node:test')
const mongoose = require('mongoose')
const subscriptionService = require('../src/modules/subscriptions/subscription.service')
const planService = require('../src/modules/plans/plan.service')
const userService = require('../src/modules/users/user.service')

const loadSubscriptionService = async (billingPeriod) => {
    const plan = { _id: new mongoose.Types.ObjectId(), billingPeriod }
    const user = {
        id: new mongoose.Types.ObjectId(),
        subscription: {},
        async save() { return this },
        async populate() { return this },
    }
    const original = {
        requireActive: planService.requireActive,
        requireById: userService.requireById,
        save: userService.save,
    }

    planService.requireActive = async () => plan
    userService.requireById = async () => user
    userService.save = async (document) => document

    try {
        const subscription = await subscriptionService.subscribe(user.id, plan._id)
        return { plan, subscription }
    } finally {
        planService.requireActive = original.requireActive
        userService.requireById = original.requireById
        userService.save = original.save
    }
}

test('monthly and yearly subscriptions receive matching billing dates', async () => {
    const monthly = await loadSubscriptionService('monthly')
    const yearly = await loadSubscriptionService('yearly')

    assert.equal(monthly.subscription.status, 'active')
    assert.equal(String(monthly.subscription.plan), String(monthly.plan._id))
    assert.equal(monthly.subscription.endDate.getUTCMonth(), (monthly.subscription.startDate.getUTCMonth() + 1) % 12)
    assert.equal(yearly.subscription.endDate.getUTCFullYear(), yearly.subscription.startDate.getUTCFullYear() + 1)
})
