const path = require('path')
const dotenv = require('dotenv')

dotenv.config({ path: path.join(__dirname, '../../.env') })

const requiredVariables = ['MONGO_URI', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET']
const missingVariables = requiredVariables.filter((name) => !process.env[name])

if (missingVariables.length > 0) {
    throw new Error(`Missing environment variables: ${missingVariables.join(', ')}`)
}

const env = {
    nodeEnv: process.env.NODE_ENV || 'development',
    port: Number(process.env.PORT || 8000),
    appUrl: process.env.APP_URL || 'http://localhost:3000',
    trustProxy: process.env.TRUST_PROXY === 'true',
    mongoUri: process.env.MONGO_URI,
    jwt: {
        accessSecret: process.env.JWT_ACCESS_SECRET,
        refreshSecret: process.env.JWT_REFRESH_SECRET,
        accessTtl: process.env.JWT_ACCESS_TTL || '15m',
        refreshTtl: process.env.JWT_REFRESH_TTL || '7d',
        refreshSessionTtlDays: Number(process.env.REFRESH_SESSION_TTL_DAYS || 7),
    },
    email: {
        from: process.env.EMAIL_FROM || 'Together <no-reply@together.local>',
        verificationTtlMs: Number(process.env.EMAIL_VERIFICATION_TTL_MS || 24 * 60 * 60 * 1000),
        passwordResetTtlMs: Number(process.env.PASSWORD_RESET_TTL_MS || 30 * 60 * 1000),
        smtp: process.env.SMTP_HOST ? {
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_SECURE === 'true',
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        } : null,
    },
}

module.exports = Object.freeze(env)
