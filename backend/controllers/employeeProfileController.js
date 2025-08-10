const axios = require('axios');
const { parseStringPromise } = require('xml2js');
const { sapBaseUrl, sapUsername, sapPassword } = require('../config/sapConfig');

const getEmployeeProfile = async (req, res) => {
  const empId = req.query.empId;

  if (!empId) {
    return res.status(400).json({ message: 'Missing empId in query parameters' });
  }

  const soapBody = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                      xmlns:urn="urn:sap-com:document:sap:rfc:functions">
       <soapenv:Header/>
       <soapenv:Body>
          <urn:ZHR_EMPLOYEEPROFILE_FM>
             <IV_EMP_ID>${empId}</IV_EMP_ID>
          </urn:ZHR_EMPLOYEEPROFILE_FM>
       </soapenv:Body>
    </soapenv:Envelope>
  `;

  try {
    const response = await axios.post(`${sapBaseUrl}/zsrv_emp_profiledata?sap-client=100`, soapBody, {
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

    const profile = parsed['soap-env:Envelope']?.['soap-env:Body']?.['n0:ZHR_EMPLOYEEPROFILE_FMResponse']?.['E_RESULT'];

    if (!profile) {
      return res.status(404).json({ message: 'No employee profile data returned from SAP' });
    }

    res.json(profile);
  } catch (error) {
    console.error('SAP Profile Fetch Error:', error.message);
    if (error.response) {
      return res.status(error.response.status).json({
        message: 'SAP Profile Fetch Failed',
        details: error.response.data
      });
    } else {
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }
};

module.exports = {
  getEmployeeProfile
};
