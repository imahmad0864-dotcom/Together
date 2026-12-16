const Master = require('../models/masterSchema')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const hash_verify = async (password, hashed_password) => {
    const ismatch = await bcrypt.compare(password, hashed_password)
    return ismatch
}

const master_login_handle = async (req,res) => {
    // collecting data
    const {email, password} = req.body

    // finding master
    const master = await Master.findOne({"email": email}).select('+hashed_password')
    // if master does not exist
    if (!master) return res.json({"error": "master not found"})

    // verifying master password
    const ismatch = await hash_verify(password, master.hashed_password)
    // if not matched
    if(!ismatch) return res.json({"error": "incorrect credentials"})

    const token = jwt.sign({"id": master._id}, process.env.MASTER_JWT_SECRET, {expiresIn: "1h"})

    res.cookie('master_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/api/master',
        maxAge: 1000 * 60 * 60 * 2, // 2 hours
    });
    
    // returing response
    return res.json({"message": "master logged in succesfully"})
    
    
}

module.exports = {master_login_handle}