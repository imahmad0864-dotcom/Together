const express = require('express')
const authenticate = require('../../middleware/authenticate')
const authorize = require('../../middleware/authorize')
const { listPlans, getPlan, createPlan, updatePlan, deletePlan } = require('./plan.controller')

const router = express.Router()

router.get('/', listPlans)
router.get('/:id', getPlan)
router.post('/', authenticate, authorize('admin'), createPlan)
router.put('/:id', authenticate, authorize('admin'), updatePlan)
router.delete('/:id', authenticate, authorize('admin'), deletePlan)

module.exports = router
