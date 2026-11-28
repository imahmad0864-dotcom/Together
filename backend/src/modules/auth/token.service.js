const jwt = require('jsonwebtoken')
const env = require('../../config/env')
const { AuthenticationError } = require('../../shared/errors')
const { TOKEN_TYPES } = require('../../shared/constants/auth')
const { generateToken, hashToken } = require('../../shared/utils/token')

const verifyToken = (token, secret, type) => {
    try {
        const payload = jwt.verify(token, secret)
        if (payload.type !== type) throw new Error('Unexpected token type.')
        return payload
    } catch (error) {
        throw new AuthenticationError('Invalid or expired token.')
    }
}

const tokenService = {
    signAccessToken(user, sessionId) {
        return jwt.sign({
            sub: String(user._id),
            sid: String(sessionId),
            role: user.role,
            ver: user.tokenVersion,
            type: TOKEN_TYPES.ACCESS,
        }, env.jwt.accessSecret, { expiresIn: env.jwt.accessTtl })
    },

    signRefreshToken(user, session) {
        return jwt.sign({
            sub: String(user._id),
            sid: String(session._id),
            family: String(session.family),
            ver: user.tokenVersion,
            type: TOKEN_TYPES.REFRESH,
        }, env.jwt.refreshSecret, { expiresIn: env.jwt.refreshTtl })
    },

    verifyAccessToken(token) {
        return verifyToken(token, env.jwt.accessSecret, TOKEN_TYPES.ACCESS)
    },

    verifyRefreshToken(token) {
        return verifyToken(token, env.jwt.refreshSecret, TOKEN_TYPES.REFRESH)
    },

    issueTokens(user, session) {
        return {
            accessToken: this.signAccessToken(user, session._id),
            refreshToken: this.signRefreshToken(user, session),
        }
    },

    generateToken,
    hashToken,
}

module.exports = tokenService
