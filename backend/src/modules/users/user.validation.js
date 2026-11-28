const mongoose = require('mongoose')
const { ValidationError } = require('../../shared/errors')

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validateRegistration = (body = {}) => {
    const errors = {}
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
    const password = body.password

    if (name.length < 2 || name.length > 100) errors.name = 'Name must be between 2 and 100 characters.'
    if (!EMAIL_PATTERN.test(email)) errors.email = 'A valid email is required.'
    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
        errors.password = 'Password must be between 8 and 128 characters.'
    }

    if (Object.keys(errors).length > 0) throw new ValidationError('Validation failed.', errors)
    return { name, email, password }
}

const validateEmail = (body = {}) => {
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
    if (!EMAIL_PATTERN.test(email)) throw new ValidationError('A valid email is required.')
    return email
}

const validatePassword = (password) => {
    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
        throw new ValidationError('Password must be between 8 and 128 characters.')
    }
    return password
}

const validateToken = (token) => {
    if (typeof token !== 'string' || token.length < 32 || token.length > 4096) {
        throw new ValidationError('A valid token is required.')
    }
    return token
}

const validateObjectId = (id, field = 'id') => {
    if (!mongoose.isValidObjectId(id)) throw new ValidationError(`Invalid ${field}.`)
    return id
}

module.exports = {
    validateRegistration,
    validateEmail,
    validatePassword,
    validateToken,
    validateObjectId,
}
