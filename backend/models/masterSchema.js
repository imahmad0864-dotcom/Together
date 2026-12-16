const mongoose = require('mongoose')

const masterSchema = mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    hashed_password: {type: String, required: true, select: false},
    trader_account: {type: mongoose.Schema.Types.ObjectId, ref: 'Trader', required: false}
})

module.exports = mongoose.model("Master", masterSchema)