const express = require('express');
const router = express.Router();
const payslipController = require('../controllers/payslipController');

router.get('/', payslipController.getAllPayslips);
router.get('/:id', payslipController.getPayslipById);
router.post('/', payslipController.createPayslip);
router.put('/:id', payslipController.updatePayslip);
router.delete('/:id', payslipController.deletePayslip);

module.exports = router;
