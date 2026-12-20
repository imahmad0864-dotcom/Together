const express = require('express')
const router = express.Router()

const { return_prices } = require('../controllers/cryptoController')

router.get('/prices', return_prices)

module.exports = router
