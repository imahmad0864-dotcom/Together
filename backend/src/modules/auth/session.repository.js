const Session = require('./session.model')

const sessionRepository = {
    create(data) {
        return Session.create(data)
    },

    findById(id) {
        return Session.findById(id)
    },

    claimForRotation(id, tokenHash) {
        return Session.findOneAndUpdate({
            _id: id,
            tokenHash,
            usedAt: null,
            revokedAt: null,
            expiresAt: { $gt: new Date() },
        }, {
            $set: { usedAt: new Date(), lastUsedAt: new Date() },
        }, { returnDocument: 'after' })
    },

    setReplacedBy(id, replacedBy) {
        return Session.updateOne({ _id: id }, { replacedBy })
    },

    revokeFamily(family, reason = 'logout') {
        return Session.updateMany({
            family,
            revokedAt: null,
        }, {
            $set: { revokedAt: new Date(), revocationReason: reason },
        })
    },

    revokeAllForUser(userId, reason = 'password_reset') {
        return Session.updateMany({
            user: userId,
            revokedAt: null,
        }, {
            $set: { revokedAt: new Date(), revocationReason: reason },
        })
    },

    listActive(userId) {
        return Session.find({
            user: userId,
            usedAt: null,
            revokedAt: null,
            expiresAt: { $gt: new Date() },
        }).sort({ createdAt: -1 })
    },

    revokeOne(userId, sessionId, reason = 'manual') {
        return Session.findOneAndUpdate({
            _id: sessionId,
            user: userId,
            revokedAt: null,
        }, {
            $set: { revokedAt: new Date(), revocationReason: reason },
        }, { returnDocument: 'after' })
    },

    revokeOthers(userId, currentSessionId) {
        return Session.updateMany({
            user: userId,
            _id: { $ne: currentSessionId },
            revokedAt: null,
        }, {
            $set: { revokedAt: new Date(), revocationReason: 'logout_others' },
        })
    },
}

module.exports = sessionRepository
