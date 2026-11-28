const env = require('../config/env')
const { ApiError } = require('../shared/errors')

const notFoundHandler = (req, res) => {
    return res.status(404).json({ error: 'Route not found.' })
}

const errorHandler = (err, req, res, next) => {
    if (res.headersSent) return next(err)

    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({
            error: err.message,
            ...(err.details ? { details: err.details } : {}),
        })
    }

    if (err.name === 'CastError') {
        return res.status(400).json({ error: 'Invalid resource identifier.' })
    }

    if (err.name === 'ValidationError') {
        return res.status(400).json({ error: err.message })
    }

    if (err.code === 11000) {
        return res.status(409).json({ error: 'A record with these details already exists.' })
    }

    if (err.status === 400) {
        return res.status(400).json({ error: 'Invalid request body.' })
    }

    console.error(err)
    return res.status(500).json({
        error: 'Internal server error.',
        ...(env.nodeEnv === 'development' ? { details: err.message } : {}),
    })
}

module.exports = { notFoundHandler, errorHandler }
