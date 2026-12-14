const bcrypt = require('bcrypt')
const Trader = require('../models/traderSchema')

// create new trader account
const create_handle = async (req,res) => {
    // collecting data
    const {account_number, broker_name, password} = req.body
    if (!account_number || !broker_name || !password) return res.json({"error": "missing fields"})

    // hashing password
    const hashed_password = await bcrypt.hash(password, 10)
    // creating new trader account
    const trader = new Trader({
        account_number: account_number,
        broker_name: broker_name,
        hashed_password: hashed_password
    })
    // saving trader account
    await trader.save()
    // response
    return res.json(trader)
}

module.exports = {create_handle}