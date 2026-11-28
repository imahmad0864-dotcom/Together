const express = require('express')
const env = require('./config/env')
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler')
const authRoutes = require('./modules/auth/auth.routes')
const userRoutes = require('./modules/users/user.routes')
const planRoutes = require('./modules/plans/plan.routes')
const subscriptionRoutes = require('./modules/subscriptions/subscription.routes')

const app = express()

app.disable('x-powered-by')
app.set('trust proxy', env.trustProxy ? 1 : false)
app.use(express.json({ limit: '100kb' }))

app.get('/health', (req, res) => {
    return res.status(200).json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/plans', planRoutes)
app.use('/api/subscriptions', subscriptionRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

module.exports = app
