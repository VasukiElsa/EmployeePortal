const express = require('express');
const router = express.Router();
const { getEmployeeProfile } = require('../controllers/employeeProfileController');

// Use GET method
router.get('/employee-profile', getEmployeeProfile);

module.exports = router;
