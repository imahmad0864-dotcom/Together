const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    hashed_password: {type: String, required: true},
    trader_account: {type: mongoose.Schema.Types.ObjectId, ref: 'Trader', required: false}
})

module.exports = mongoose.model("User", userSchema)