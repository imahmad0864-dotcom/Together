const express = require('express')
const router = express.Router()

const {create_handle} = require('../controllers/traderAccountController')



// signup route
router.post('/create', async (req,res) => await create_handle(req,res))

module.exports = router
