// routes/employeeLeaveRoutes.js
const express = require('express');
const router = express.Router();
const { getEmployeeLeaveData } = require('../controllers/employeeLeaveController');

// GET /leave-report?empId=00000001
router.get('/leave-report', getEmployeeLeaveData);

module.exports = router;
