const { AuthenticationError, AuthorizationError } = require('../shared/errors')
const tokenService = require('../modules/auth/token.service')
const sessionRepository = require('../modules/auth/session.repository')
const userService = require('../modules/users/user.service')

const authenticate = async (req, res, next) => {
    const authHeader = req.headers.authorization
    const [scheme, token] = authHeader?.split(' ') || []

    if (scheme !== 'Bearer' || !token) {
        return next(new AuthenticationError('Access token is required.'))
    }

    const payload = tokenService.verifyAccessToken(token)
    const [user, session] = await Promise.all([
        userService.findById(payload.sub),
        sessionRepository.findById(payload.sid),
    ])

    if (!user || !session || String(session.user) !== payload.sub ||
        user.tokenVersion !== payload.ver || session.revokedAt || session.expiresAt <= new Date()) {
        return next(new AuthenticationError('Session is no longer valid.'))
    }

    if (!user.isEmailVerified) {
        return next(new AuthorizationError('Please verify your email before continuing.'))
    }

    req.user = user
    req.session = session
    next()
}

module.exports = authenticate
