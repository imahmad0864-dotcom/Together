const jwt = require('jsonwebtoken')

function verify_master(req, res, next) {
    const token = req.cookies && req.cookies.master_token
    if (!token) return res.status(401).json({ error: 'Master sign-in required.' })

    try {
        req.master = jwt.verify(token, process.env.MASTER_JWT_SECRET)
        return next()
    } catch (error) {
        return res.status(401).json({ error: 'Master session is invalid or expired.' })
    }
}

module.exports = { verify_master }
