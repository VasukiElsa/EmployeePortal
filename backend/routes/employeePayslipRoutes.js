const express = require('express');
const router = express.Router();
const employeePayslipController = require('../controllers/employeePayslipController');

router.get('/fetch/:empId/:month/:year', employeePayslipController.fetchEmployeePayslip);
router.get('/pdf/:fileName', employeePayslipController.serveEmployeePayslipPDF);

module.exports = router;
