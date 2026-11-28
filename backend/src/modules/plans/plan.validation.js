const { ValidationError } = require('../../shared/errors')
const { validateObjectId } = require('../users/user.validation')

const ALLOWED_FIELDS = [
    'name',
    'interval',
    'price',
    'currency',
    'isActive',
    'billingPeriod',
    'description',
    'features',
]

const validatePlan = (body = {}, partial = false) => {
    const errors = {}
    const data = Object.fromEntries(
        ALLOWED_FIELDS
            .filter((field) => body[field] !== undefined)
            .map((field) => [field, body[field]])
    )

    if (!partial || data.name !== undefined) {
        if (typeof data.name !== 'string' || !data.name.trim() || data.name.length > 100) {
            errors.name = 'A plan name of up to 100 characters is required.'
        }
    }
    if (!partial || data.interval !== undefined) {
        if (!Number.isFinite(data.interval) || data.interval < 1) errors.interval = 'Interval must be at least 1.'
    }
    if (!partial || data.price !== undefined) {
        if (!Number.isFinite(data.price) || data.price < 0) errors.price = 'Price must be zero or greater.'
    }
    if (data.currency !== undefined &&
        (typeof data.currency !== 'string' || !/^[A-Za-z]{3}$/.test(data.currency))) {
        errors.currency = 'Currency must be a three-letter code.'
    }
    if (data.isActive !== undefined && typeof data.isActive !== 'boolean') {
        errors.isActive = 'isActive must be a boolean.'
    }
    if (data.billingPeriod !== undefined && !['monthly', 'yearly'].includes(data.billingPeriod)) {
        errors.billingPeriod = 'Billing period must be monthly or yearly.'
    }
    if (data.features !== undefined &&
        (!Array.isArray(data.features) || data.features.some((feature) => typeof feature !== 'string'))) {
        errors.features = 'Features must be an array of strings.'
    }

    if (Object.keys(errors).length > 0) throw new ValidationError('Validation failed.', errors)
    if (partial && Object.keys(data).length === 0) throw new ValidationError('No valid plan fields provided.')
    return data
}

const validatePlanId = (id) => validateObjectId(id, 'plan id')

module.exports = { validatePlan, validatePlanId }
