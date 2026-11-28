const assert = require('node:assert/strict')
const test = require('node:test')
const mongoose = require('mongoose')
const { AuthenticationError } = require('../src/shared/errors')
const tokenService = require('../src/modules/auth/token.service')
const sessionRepository = require('../src/modules/auth/session.repository')
const authService = require('../src/modules/auth/auth.service')
const userService = require('../src/modules/users/user.service')

const user = {
    _id: new mongoose.Types.ObjectId(),
    role: 'user',
    tokenVersion: 1,
    isEmailVerified: true,
}

test('access and refresh tokens are signed and verified separately', () => {
    const session = {
        _id: new mongoose.Types.ObjectId(),
        family: new mongoose.Types.ObjectId(),
    }
    const accessToken = tokenService.signAccessToken(user, session._id)
    const refreshToken = tokenService.signRefreshToken(user, session)

    assert.equal(tokenService.verifyAccessToken(accessToken).type, 'access')
    assert.equal(tokenService.verifyRefreshToken(refreshToken).type, 'refresh')
    assert.throws(() => tokenService.verifyAccessToken(refreshToken), AuthenticationError)
    assert.throws(() => tokenService.verifyRefreshToken(accessToken), AuthenticationError)
    assert.notEqual(tokenService.hashToken(refreshToken), refreshToken)
})

test('new sessions store the hash of the issued refresh JWT', async () => {
    const originalCreate = sessionRepository.create
    let storedData
    sessionRepository.create = async (data) => {
        storedData = data
        return { _id: data._id, ...data }
    }

    try {
        const { tokens } = await authService.createSession(user, { userAgent: 'test-agent' })
        assert.equal(storedData.tokenHash, tokenService.hashToken(tokens.refreshToken))
    } finally {
        sessionRepository.create = originalCreate
    }
})

test('refresh rotates the token and rejects reuse of the old token', async () => {
    const family = new mongoose.Types.ObjectId()
    const oldSession = {
        _id: new mongoose.Types.ObjectId(),
        family,
        user: user._id,
        userAgent: 'test-agent',
        ipAddress: '127.0.0.1',
        expiresAt: new Date(Date.now() + 60000),
        usedAt: null,
        revokedAt: null,
    }
    const oldRefreshToken = tokenService.signRefreshToken(user, oldSession)
    oldSession.tokenHash = tokenService.hashToken(oldRefreshToken)

    const originalMethods = {
        findById: sessionRepository.findById,
        claimForRotation: sessionRepository.claimForRotation,
        create: sessionRepository.create,
        setReplacedBy: sessionRepository.setReplacedBy,
        revokeFamily: sessionRepository.revokeFamily,
        findUser: userService.findById,
    }

    let revokedFamily = false
    sessionRepository.findById = async () => oldSession
    sessionRepository.claimForRotation = async (id, tokenHash) => {
        assert.equal(String(id), String(oldSession._id))
        assert.equal(tokenHash, oldSession.tokenHash)
        oldSession.usedAt = new Date()
        return oldSession
    }
    sessionRepository.create = async (data) => ({
        _id: new mongoose.Types.ObjectId(),
        ...data,
    })
    sessionRepository.setReplacedBy = async () => {}
    sessionRepository.revokeFamily = async () => { revokedFamily = true }
    userService.findById = async () => user

    try {
        const rotated = await authService.refresh(oldRefreshToken)
        assert.notEqual(rotated.refreshToken, oldRefreshToken)
        assert.equal(String(rotated.session.family), String(family))
        assert.ok(oldSession.usedAt)
        assert.equal(tokenService.verifyRefreshToken(rotated.refreshToken).sid, String(rotated.session._id))

        await assert.rejects(() => authService.refresh(oldRefreshToken), AuthenticationError)
        assert.equal(revokedFamily, true)
    } finally {
        sessionRepository.findById = originalMethods.findById
        sessionRepository.claimForRotation = originalMethods.claimForRotation
        sessionRepository.create = originalMethods.create
        sessionRepository.setReplacedBy = originalMethods.setReplacedBy
        sessionRepository.revokeFamily = originalMethods.revokeFamily
        userService.findById = originalMethods.findUser
    }
})
