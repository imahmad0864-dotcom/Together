const express = require('express')
const router = express.Router()

const {create_handle, return_balance} = require('../controllers/traderAccountController')
const {verify_token, verify_trader_account} = require('../middlewares/authmiddleware')



// signup route
router.post('/create', verify_token, async (req,res) => await create_handle(req,res))
router.get('/balance', verify_token, verify_trader_account, async (req,res) => await return_balance(req,res))

module.exports = router
