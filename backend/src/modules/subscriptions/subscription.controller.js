const subscriptionService = require('./subscription.service')
const { validateObjectId } = require('../users/user.validation')

const subscribe = async (req, res) => {
    const planId = validateObjectId(req.body?.planId, 'plan id')
    const subscription = await subscriptionService.subscribe(req.user.id, planId)
    return res.status(200).json({ message: 'Subscribed to plan successfully.', subscription })
}

const getCurrent = async (req, res) => {
    return res.status(200).json({ subscription: await subscriptionService.getCurrent(req.user.id) })
}

const cancel = async (req, res) => {
    const subscription = await subscriptionService.cancel(req.user.id)
    return res.status(200).json({ message: 'Subscription cancelled successfully.', subscription })
}

module.exports = { subscribe, getCurrent, cancel }
