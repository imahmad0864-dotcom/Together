const express = require('express')
const router = express.Router()

const {master_login_handle} = require('../controllers/masterController')

// login route
router.post('/login', async (req,res) => await master_login_handle(req,res))
module.exports = router
