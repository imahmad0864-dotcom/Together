const assert = require('node:assert/strict')
const test = require('node:test')
const { ValidationError } = require('../src/shared/errors')
const { validateRegistration, validateObjectId } = require('../src/modules/users/user.validation')
const { validatePlan } = require('../src/modules/plans/plan.validation')

test('registration validates and normalizes input', () => {
    const data = validateRegistration({
        name: '  Test User ',
        email: ' TEST@Example.com ',
        password: 'secret123',
    })
    assert.deepEqual(data, {
        name: 'Test User',
        email: 'test@example.com',
        password: 'secret123',
    })
    assert.throws(() => validateRegistration({ name: 'T', email: 'bad', password: 'short' }), ValidationError)
})

test('plan validation rejects invalid prices and unknown update fields', () => {
    const data = validatePlan({ name: 'Pro', interval: 1, price: 10, currency: 'usd' })
    assert.equal(data.currency, 'usd')
    assert.deepEqual(validatePlan({ price: 20 }, true), { price: 20 })
    assert.throws(() => validatePlan({ name: 'Pro', interval: 1, price: -1 }), ValidationError)
    assert.throws(() => validatePlan({ role: 'admin' }, true), ValidationError)
})

test('resource identifiers are validated', () => {
    assert.throws(() => validateObjectId('invalid'), ValidationError)
    assert.equal(validateObjectId('507f1f77bcf86cd799439011'), '507f1f77bcf86cd799439011')
})
