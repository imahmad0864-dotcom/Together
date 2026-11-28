const authService = require('./auth.service')
const { validateEmail } = require('../users/user.validation')
const {
    validateRegistration,
    validateLogin,
    validateRefresh,
    validateTokenRequest,
    validateResetPassword,
    validateObjectId,
} = require('./auth.validation')

const requestInfo = (req) => ({
    userAgent: req.get('user-agent'),
    ipAddress: req.ip,
})

const register = async (req, res) => {
    const data = validateRegistration(req.body)
    const result = await authService.register(data)
    return res.status(201).json(result)
}

const login = async (req, res) => {
    const data = validateLogin(req.body)
    const result = await authService.login(data, requestInfo(req))
    return res.status(200).json(result)
}

const refresh = async (req, res) => {
    const { refreshToken } = validateRefresh(req.body)
    const result = await authService.refresh(refreshToken)
    return res.status(200).json(result)
}

const logout = async (req, res) => {
    await authService.logout(req.session)
    return res.sendStatus(204)
}

const verifyEmail = async (req, res) => {
    const { token } = validateTokenRequest(req.body)
    return res.status(200).json(await authService.verifyEmail(token))
}

const resendVerification = async (req, res) => {
    const result = await authService.resendVerification(validateEmail(req.body))
    return res.status(202).json(result)
}

const forgotPassword = async (req, res) => {
    const result = await authService.forgotPassword(validateEmail(req.body))
    return res.status(202).json(result)
}

const resetPassword = async (req, res) => {
    const data = validateResetPassword(req.body)
    return res.status(200).json(await authService.resetPassword(data))
}

const listSessions = async (req, res) => {
    return res.status(200).json(await authService.listSessions(req.user.id, req.session._id))
}

const revokeSession = async (req, res) => {
    await authService.revokeSession(req.user.id, validateObjectId(req.params.sessionId, 'session id'))
    return res.sendStatus(204)
}

const revokeOtherSessions = async (req, res) => {
    await authService.revokeOtherSessions(req.user.id, req.session._id)
    return res.sendStatus(204)
}

const revokeAllSessions = async (req, res) => {
    await authService.revokeAllSessions(req.user.id)
    return res.sendStatus(204)
}

module.exports = {
    register,
    login,
    refresh,
    logout,
    verifyEmail,
    resendVerification,
    forgotPassword,
    resetPassword,
    listSessions,
    revokeSession,
    revokeOtherSessions,
    revokeAllSessions,
}
