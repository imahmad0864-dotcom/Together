const mongoose = require('mongoose')

const planSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    interval: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    currency: {
        type: String,
        default: 'USD',
        uppercase: true,
        trim: true,
        minlength: 3,
        maxlength: 3,
    },
    isActive: { type: Boolean, default: true },
    billingPeriod: {
        type: String,
        enum: ['monthly', 'yearly'],
        default: 'monthly',
    },
    description: { type: String, trim: true },
    features: { type: [String], default: [] },
}, { timestamps: true })

module.exports = mongoose.model('Plan', planSchema)
