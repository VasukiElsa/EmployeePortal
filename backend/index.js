const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const employeeLoginRoutes = require('./routes/employeeLoginRoutes');
const employeeProfileRoutes = require('./routes/employeeProfileRoutes');
const employeeLeaveRoutes = require('./routes/employeeLeaveRoutes');
const employeePayslipRoutes = require("./routes/employeePayslipRoutes");

dotenv.config();

const app = express();

// CORS configuration to allow requests from Angular frontend
app.use(cors({
  origin: 'http://localhost:4200', // Angular development server
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware to parse JSON (not needed for GET, but good to have)
app.use(express.json());

app.use('', employeeLoginRoutes);
app.use('/profile', employeeProfileRoutes);
app.use('/leave', employeeLeaveRoutes);
app.use("/employee-payslip", employeePayslipRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
