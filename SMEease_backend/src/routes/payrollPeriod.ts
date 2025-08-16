const express = require('express');
const router = express.Router();
const payrollPeriodController = require('../controllers/payrollPeriodController');

router.get('/', payrollPeriodController.getAllPayrollPeriods);
router.get('/:id', payrollPeriodController.getPayrollPeriodById);
router.post('/', payrollPeriodController.createPayrollPeriod);
router.put('/:id', payrollPeriodController.updatePayrollPeriod);
router.delete('/:id', payrollPeriodController.deletePayrollPeriod);

module.exports = router;
