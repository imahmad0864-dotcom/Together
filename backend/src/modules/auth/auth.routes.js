const express = require('express')
const authenticate = require('../../middleware/authenticate')
const { authRateLimiter, sensitiveAuthRateLimiter } = require('../../middleware/rateLimiter')
const {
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
} = require('./auth.controller')

const router = express.Router()

router.post('/register', authRateLimiter, register)
router.post('/login', authRateLimiter, login)
router.post('/refresh', authRateLimiter, refresh)
router.post('/logout', authenticate, logout)
router.post('/verify-email', sensitiveAuthRateLimiter, verifyEmail)
router.post('/resend-verification', sensitiveAuthRateLimiter, resendVerification)
router.post('/forgot-password', sensitiveAuthRateLimiter, forgotPassword)
router.post('/reset-password', sensitiveAuthRateLimiter, resetPassword)
router.get('/sessions', authenticate, listSessions)
router.delete('/sessions/others', authenticate, revokeOtherSessions)
router.delete('/sessions/:sessionId', authenticate, revokeSession)
router.delete('/sessions', authenticate, revokeAllSessions)

module.exports = router
