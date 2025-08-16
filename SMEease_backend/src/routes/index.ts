const express = require('express');
const router = express.Router();

router.use('/employees', require('./employee'));
router.use('/suppliers', require('./supplier'));
router.use('/products', require('./product'));
router.use('/sales', require('./sale'));
router.use('/payroll-periods', require('./payrollPeriod'));
router.use('/payslips', require('./payslip'));
router.use('/tax-documents', require('./taxDocument'));

module.exports = router;
