const express = require('express')
const authenticate = require('../../middleware/authenticate')
const { subscribe, getCurrent, cancel } = require('./subscription.controller')

const router = express.Router()

router.post('/', authenticate, subscribe)
router.get('/me', authenticate, getCurrent)
router.delete('/me', authenticate, cancel)

module.exports = router
