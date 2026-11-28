const TOKEN_TYPES = Object.freeze({
    ACCESS: 'access',
    REFRESH: 'refresh',
})

const SESSION_STATUS = Object.freeze({
    ACTIVE: 'active',
    REVOKED: 'revoked',
})

module.exports = { TOKEN_TYPES, SESSION_STATUS }
