const bcrypt = require('bcrypt')
const Trader = require('../models/traderSchema')

// create new trader account
const create_handle = async (req,res) => {
    // collecting data
    const {account_number, broker_name, password} = req.body
    if (!account_number || !broker_name || !password) return res.json({"error": "missing fields"})

    const exist = await Trader.findOne({"account_number": account_number})
    // if trader account already exists
    if(exist) return res.json({"error": "trader account already exists"})
    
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

const return_balance = async (req,res) => {
    const balance = req.trader.account_balance; // Assuming the trader object is attached to the request by the middleware
    return res.json({ balance });
};

module.exports = {create_handle, return_balance}