const mongoose = require('mongoose')

const sessionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    family: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    tokenHash: {
        type: String,
        required: true,
        unique: true,
    },
    userAgent: String,
    ipAddress: String,
    expiresAt: {
        type: Date,
        required: true,
    },
    lastUsedAt: {
        type: Date,
        default: Date.now,
    },
    usedAt: Date,
    replacedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Session',
    },
    revokedAt: Date,
    revocationReason: String,
}, {
    timestamps: true,
    toJSON: {
        transform(doc, session) {
            delete session.tokenHash
            delete session.__v
            return session
        },
    },
})

sessionSchema.index({ user: 1, revokedAt: 1, expiresAt: 1 })
sessionSchema.index({ family: 1 })
sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

module.exports = mongoose.model('Session', sessionSchema)
