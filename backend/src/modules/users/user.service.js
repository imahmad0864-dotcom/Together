const bcrypt = require('bcrypt')
const { ConflictError, NotFoundError } = require('../../shared/errors')
const userRepository = require('./user.repository')

const SALT_ROUNDS = 12

const userService = {
    async createUser(data) {
        const existingUser = await userRepository.findByEmail(data.email)
        if (existingUser) {
            throw new ConflictError('A user with this email already exists.')
        }

        const passwordHash = await this.hashPassword(data.password)
        return userRepository.create({
            name: data.name,
            email: data.email,
            passwordHash,
        })
    },

    hashPassword(password) {
        return bcrypt.hash(password, SALT_ROUNDS)
    },

    verifyPassword(password, passwordHash) {
        return bcrypt.compare(password, passwordHash)
    },

    findByEmail(email, includePassword = false) {
        return userRepository.findByEmail(email, includePassword)
    },

    findById(id, populateSubscription = false) {
        return userRepository.findById(id, populateSubscription)
    },

    async requireById(id, populateSubscription = false) {
        const user = await this.findById(id, populateSubscription)
        if (!user) throw new NotFoundError('User not found.')
        return user
    },

    async setEmailVerificationToken(user, tokenHash, expiresAt) {
        user.emailVerificationTokenHash = tokenHash
        user.emailVerificationExpires = expiresAt
        await userRepository.save(user)
    },

    async verifyEmail(user) {
        user.isEmailVerified = true
        user.emailVerificationTokenHash = undefined
        user.emailVerificationExpires = undefined
        await userRepository.save(user)
    },

    async setPasswordResetToken(user, tokenHash, expiresAt) {
        user.passwordResetTokenHash = tokenHash
        user.passwordResetExpires = expiresAt
        await userRepository.save(user)
    },

    async resetPassword(user, password) {
        user.passwordHash = await this.hashPassword(password)
        user.passwordResetTokenHash = undefined
        user.passwordResetExpires = undefined
        user.tokenVersion += 1
        await userRepository.save(user)
    },

    save(user) {
        return userRepository.save(user)
    },

    findByEmailVerificationTokenHash(tokenHash) {
        return userRepository.findByEmailVerificationTokenHash(tokenHash)
    },

    findByPasswordResetTokenHash(tokenHash) {
        return userRepository.findByPasswordResetTokenHash(tokenHash)
    },
}

module.exports = userService
