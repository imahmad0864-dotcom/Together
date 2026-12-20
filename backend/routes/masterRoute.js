const express = require('express')
const router = express.Router()

const {
    master_login_handle,
    master_session_handle,
    master_logout_handle
} = require('../controllers/masterController')
const { verify_master } = require('../middlewares/masterAuth')

// login route
router.post('/login', async (req,res) => await master_login_handle(req,res))
router.get('/session', verify_master, async (req,res) => await master_session_handle(req,res))
router.post('/logout', verify_master, master_logout_handle)
module.exports = router
