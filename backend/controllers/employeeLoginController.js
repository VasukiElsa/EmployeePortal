const axios = require('axios');
const { parseStringPromise } = require('xml2js');
const { sapBaseUrl, sapUsername, sapPassword } = require('../config/sapConfig');

const employeeLogin = async (req, res) => {
  const empId = req.query.empId;
  const password = req.query.password;

  if (!empId || !password) {
    return res.status(400).json({ message: 'Missing empId or password in query parameters' });
  }

  const soapBody = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                      xmlns:urn="urn:sap-com:document:sap:rfc:functions">
       <soapenv:Header/>
       <soapenv:Body>
          <urn:ZHR_EMPLOYEELOGIN_FM>
             <IV_EMPLOYEE_ID>${empId}</IV_EMPLOYEE_ID>
             <IV_PASSWORD>${password}</IV_PASSWORD>
          </urn:ZHR_EMPLOYEELOGIN_FM>
       </soapenv:Body>
    </soapenv:Envelope>
  `;

  try {
    const response = await axios.post(`${sapBaseUrl}/zsrv_emp_loginauth?sap-client=100`, soapBody, {
      headers: {
        'Content-Type': 'text/xml;charset=UTF-8',
        'SOAPAction': ''
      },
      auth: {
        username: sapUsername,
        password: sapPassword
      }
    });

    const parsed = await parseStringPromise(response.data, { explicitArray: false });

    const evResult = parsed['soap-env:Envelope']?.['soap-env:Body']?.['n0:ZHR_EMPLOYEELOGIN_FMResponse']?.['EV_RESULT'];

    res.json({
      empId,
      message: evResult || 'No response from SAP'
    });

  } catch (error) {
    console.error('SAP Login Error:', error.message);
    if (error.response) {
      return res.status(error.response.status).json({
        message: 'SAP Login Failed',
        details: error.response.data
      });
    } else {
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }
};

module.exports = {
  employeeLogin
};
