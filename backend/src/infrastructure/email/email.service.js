const nodemailer = require('nodemailer')
const env = require('../../config/env')

const transport = env.email.smtp ? nodemailer.createTransport(env.email.smtp) : null

const sendEmail = async ({ to, subject, text }) => {
    if (!transport) {
        if (env.nodeEnv === 'production') {
            throw new Error('SMTP must be configured in production.')
        }

        console.info(`Development email for ${to}: ${subject}\n${text}`)
        return
    }

    await transport.sendMail({ from: env.email.from, to, subject, text })
}

const verificationLink = (token) =>
    `${env.appUrl.replace(/\/$/, '')}/verify-email?token=${encodeURIComponent(token)}`

const resetLink = (token) =>
    `${env.appUrl.replace(/\/$/, '')}/reset-password?token=${encodeURIComponent(token)}`

const emailService = {
    sendVerificationEmail(user, token) {
        return sendEmail({
            to: user.email,
            subject: 'Verify your Together email',
            text: `Hi ${user.name}, verify your email using this link: ${verificationLink(token)}`,
        })
    },

    sendPasswordResetEmail(user, token) {
        return sendEmail({
            to: user.email,
            subject: 'Reset your Together password',
            text: `Hi ${user.name}, reset your password using this link: ${resetLink(token)}`,
        })
    },

    sendPasswordChangedEmail(user) {
        return sendEmail({
            to: user.email,
            subject: 'Your Together password was changed',
            text: 'Your password was changed. If this was not you, contact support immediately.',
        })
    },
}

module.exports = emailService
