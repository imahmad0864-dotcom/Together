const User = require('./user.model')

const userRepository = {
    create(data) {
        return User.create(data)
    },

    findByEmail(email, includePassword = false) {
        const query = User.findOne({ email })
        return includePassword ? query.select('+passwordHash') : query
    },

    findById(id, populateSubscription = false) {
        const query = User.findById(id)
        return populateSubscription ? query.populate('subscription.plan') : query
    },

    findByEmailVerificationTokenHash(tokenHash) {
        return User.findOne({ emailVerificationTokenHash: tokenHash })
            .select('+emailVerificationTokenHash')
    },

    findByPasswordResetTokenHash(tokenHash) {
        return User.findOne({ passwordResetTokenHash: tokenHash })
            .select('+passwordResetTokenHash')
    },

    save(user) {
        return user.save()
    },
}

module.exports = userRepository
