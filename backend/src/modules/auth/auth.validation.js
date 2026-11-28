const { ValidationError } = require('../../shared/errors')
const {
    validateRegistration,
    validateEmail,
    validatePassword,
    validateToken,
    validateObjectId,
} = require('../users/user.validation')

const validateLogin = (body = {}) => {
    const email = validateEmail(body)
    if (typeof body.password !== 'string' || !body.password) {
        throw new ValidationError('Password is required.')
    }
    return { email, password: body.password }
}

const validateRefresh = (body = {}) => ({
    refreshToken: validateToken(body.refreshToken),
})

const validateTokenRequest = (body = {}) => ({
    token: validateToken(body.token),
})

const validateResetPassword = (body = {}) => ({
    token: validateToken(body.token),
    password: validatePassword(body.password),
})

module.exports = {
    validateRegistration,
    validateLogin,
    validateRefresh,
    validateTokenRequest,
    validateResetPassword,
    validateObjectId,
}
