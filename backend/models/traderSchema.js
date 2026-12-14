const mongoose = require('mongoose')

const traderSchema = mongoose.Schema({
    account_number: {type: Number, required: true, unique: true},
    broker_name: {type: String, required: true},
    hashed_password: {type: String, required: true}
})

module.exports = mongoose.model("Trader", traderSchema)