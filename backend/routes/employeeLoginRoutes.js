const express = require('express');
const router = express.Router();
const { employeeLogin } = require('../controllers/employeeLoginController');

// GET method
router.get('/login', employeeLogin);

module.exports = router;
