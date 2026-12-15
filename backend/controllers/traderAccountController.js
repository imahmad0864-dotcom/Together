const bcrypt = require('bcrypt')
const Trader = require('../models/traderSchema')
const User = require('../models/userSchema')

// create new trader account
const create_handle = async (req,res) => {
    // collecting data
    const account_number = typeof req.body.account_number === 'string' ? req.body.account_number.trim() : ''
    const broker_name = typeof req.body.broker_name === 'string' ? req.body.broker_name.trim() : ''
    const {password} = req.body
    if (!account_number || !broker_name || !password) return res.status(400).json({"error": "missing fields"})

    const user = await User.findById(req.user.id)
    if (!user) return res.status(404).json({"error": "user not found"})
    if (user.trader_account) return res.status(409).json({"error": "user already has a trader account"})

    const exist = await Trader.findOne({"account_number": account_number})
    // if trader account already exists
    if(exist) return res.status(409).json({"error": "trader account already exists"})
    
    // hashing password
    const hashed_password = await bcrypt.hash(password, 10)
    // creating new trader account
    const trader = new Trader({
        account_number: account_number,
        broker_name: broker_name,
        hashed_password: hashed_password
    })
    // saving trader account
    try {
        await trader.save()
        const linked_user = await User.updateOne(
            {"_id": user._id, "trader_account": null},
            {$set: {"trader_account": trader._id}}
        )
        if (linked_user.modifiedCount !== 1) {
            await Trader.deleteOne({"_id": trader._id})
            return res.status(409).json({"error": "user already has a trader account"})
        }
    } catch (error) {
        await Trader.deleteOne({"_id": trader._id})
        throw error
    }
    // response
    return res.json({
        "_id": trader._id,
        "account_number": trader.account_number,
        "broker_name": trader.broker_name
    })
}

const return_balance = async (req,res) => {
    const balance = req.trader.account_balance; // Assuming the trader object is attached to the request by the middleware
    return res.json({ balance });
};

module.exports = {create_handle, return_balance}