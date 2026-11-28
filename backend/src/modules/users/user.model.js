const mongoose = require('mongoose')

const subscriptionSchema = new mongoose.Schema({
    plan: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Plan',
        default: null,
    },
    status: {
        type: String,
        enum: ['active', 'expired', 'cancelled'],
        default: 'expired',
    },
    startDate: Date,
    endDate: Date,
}, { _id: false })

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    isEmailVerified: { type: Boolean, default: false },
    emailVerificationTokenHash: { type: String, select: false },
    emailVerificationExpires: Date,
    passwordResetTokenHash: { type: String, select: false },
    passwordResetExpires: Date,
    tokenVersion: { type: Number, default: 0 },
    subscription: { type: subscriptionSchema, default: () => ({}) },
}, {
    timestamps: true,
    toJSON: {
        transform(doc, user) {
            delete user.passwordHash
            delete user.emailVerificationTokenHash
            delete user.emailVerificationExpires
            delete user.passwordResetTokenHash
            delete user.passwordResetExpires
            delete user.__v
            return user
        },
    },
})

module.exports = mongoose.model('User', userSchema)
