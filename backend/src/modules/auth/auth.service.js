const mongoose = require('mongoose')
const env = require('../../config/env')
const {
    AuthenticationError,
    AuthorizationError,
    NotFoundError,
    ValidationError,
} = require('../../shared/errors')
const emailService = require('../../infrastructure/email/email.service')
const userService = require('../users/user.service')
const sessionRepository = require('./session.repository')
const tokenService = require('./token.service')

const invalidToken = () => new ValidationError('Invalid or expired token.')

const authService = {
    async register(data) {
        const user = await userService.createUser(data)
        const token = tokenService.generateToken()
        await userService.setEmailVerificationToken(
            user,
            tokenService.hashToken(token),
            new Date(Date.now() + env.email.verificationTtlMs)
        )
        await emailService.sendVerificationEmail(user, token)
        return { user }
    },

    async login(data, requestInfo) {
        const user = await userService.findByEmail(data.email, true)
        if (!user || !await userService.verifyPassword(data.password, user.passwordHash)) {
            throw new AuthenticationError('Invalid credentials.')
        }
        if (!user.isEmailVerified) {
            throw new AuthorizationError('Please verify your email before logging in.')
        }

        const { session, tokens } = await this.createSession(user, requestInfo)
        return { user, session, ...tokens }
    },

    async createSession(user, requestInfo = {}, family = null) {
        const sessionId = new mongoose.Types.ObjectId()
        const sessionFamily = family || new mongoose.Types.ObjectId()
        const tokens = tokenService.issueTokens(user, { _id: sessionId, family: sessionFamily })
        const session = await sessionRepository.create({
            _id: sessionId,
            user: user._id,
            family: sessionFamily,
            tokenHash: tokenService.hashToken(tokens.refreshToken),
            userAgent: requestInfo.userAgent?.slice(0, 300),
            ipAddress: requestInfo.ipAddress,
            expiresAt: new Date(Date.now() + env.jwt.refreshSessionTtlDays * 24 * 60 * 60 * 1000),
        })
        return { session, tokens }
    },

    async refresh(refreshToken) {
        const payload = tokenService.verifyRefreshToken(refreshToken)
        const session = await sessionRepository.findById(payload.sid)
        const tokenHash = tokenService.hashToken(refreshToken)

        if (!session || session.tokenHash !== tokenHash ||
            String(session.family) !== payload.family || String(session.user) !== payload.sub) {
            throw new AuthenticationError('Invalid refresh token.')
        }

        if (session.usedAt || session.revokedAt || session.expiresAt <= new Date()) {
            await sessionRepository.revokeFamily(session.family, 'refresh_token_reuse')
            throw new AuthenticationError('Refresh token has already been used or revoked.')
        }

        const user = await userService.findById(session.user)
        if (!user || !user.isEmailVerified || user.tokenVersion !== payload.ver) {
            await sessionRepository.revokeAllForUser(session.user, 'invalidated')
            throw new AuthenticationError('Session is no longer valid.')
        }

        const claimedSession = await sessionRepository.claimForRotation(session._id, tokenHash)
        if (!claimedSession) {
            await sessionRepository.revokeFamily(session.family, 'refresh_token_reuse')
            throw new AuthenticationError('Refresh token has already been used.')
        }

        const { session: nextSession, tokens } = await this.createSession(user, {
            userAgent: session.userAgent,
            ipAddress: session.ipAddress,
        }, session.family)
        await sessionRepository.setReplacedBy(session._id, nextSession._id)

        return { user, session: nextSession, ...tokens }
    },

    async logout(session) {
        await sessionRepository.revokeFamily(session.family, 'logout')
    },

    async verifyEmail(token) {
        const user = await userService.findByEmailVerificationTokenHash(tokenService.hashToken(token))
        if (!user || user.emailVerificationExpires <= new Date()) {
            throw invalidToken()
        }
        if (!user.isEmailVerified) await userService.verifyEmail(user)
        return { message: 'Email verified successfully.' }
    },

    async resendVerification(email) {
        const user = await userService.findByEmail(email)
        if (user && !user.isEmailVerified) {
            const token = tokenService.generateToken()
            await userService.setEmailVerificationToken(
                user,
                tokenService.hashToken(token),
                new Date(Date.now() + env.email.verificationTtlMs)
            )
            await emailService.sendVerificationEmail(user, token)
        }
        return { message: 'If the account exists, a verification email has been sent.' }
    },

    async forgotPassword(email) {
        const user = await userService.findByEmail(email)
        if (user) {
            const token = tokenService.generateToken()
            await userService.setPasswordResetToken(
                user,
                tokenService.hashToken(token),
                new Date(Date.now() + env.email.passwordResetTtlMs)
            )
            await emailService.sendPasswordResetEmail(user, token)
        }
        return { message: 'If the account exists, a password reset email has been sent.' }
    },

    async resetPassword({ token, password }) {
        const user = await userService.findByPasswordResetTokenHash(tokenService.hashToken(token))
        if (!user || user.passwordResetExpires <= new Date()) {
            throw invalidToken()
        }

        await userService.resetPassword(user, password)
        await sessionRepository.revokeAllForUser(user._id, 'password_reset')
        emailService.sendPasswordChangedEmail(user).catch((error) => console.error(error))
        return { message: 'Password reset successfully.' }
    },

    async listSessions(userId, currentSessionId) {
        const sessions = await sessionRepository.listActive(userId)
        return sessions.map((session) => ({
            ...session.toJSON(),
            current: String(session._id) === String(currentSessionId),
        }))
    },

    async revokeSession(userId, sessionId) {
        const session = await sessionRepository.revokeOne(userId, sessionId)
        if (!session) throw new NotFoundError('Session not found.')
    },

    async revokeOtherSessions(userId, currentSessionId) {
        await sessionRepository.revokeOthers(userId, currentSessionId)
    },

    async revokeAllSessions(userId) {
        await sessionRepository.revokeAllForUser(userId, 'logout_all')
    },
}

module.exports = authService
