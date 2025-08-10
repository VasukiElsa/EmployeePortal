const axios = require('axios');
const fs = require('fs');
const path = require('path');
const { sapBaseUrl, sapUsername, sapPassword } = require('../config/sapConfig');


const SAP_AUTH = {
  username: sapUsername,
  password: sapPassword,
};

let employeePdfStore = {};

exports.fetchEmployeePayslip = async (req, res) => {
  const empId = req.params.empId;
  const month = req.params.month;
  const year = req.params.year;

  if (!empId || !month || !year) {
    return res.status(400).json({ error: 'Missing required parameters.' });
  }

  const soapBody = `
  <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                    xmlns:urn="urn:sap-com:document:sap:rfc:functions">
    <soapenv:Header/>
    <soapenv:Body>
      <urn:ZFM_EMP_PAYSLIPFORM>
        <PERNR>${empId}</PERNR>
        <MONTH>${month}</MONTH>
        <YEAR>${year}</YEAR>
      </urn:ZFM_EMP_PAYSLIPFORM>
    </soapenv:Body>
  </soapenv:Envelope>`;

  try {
    const response = await axios.post(
      `${sapBaseUrl}/zsrv_emppayslipform?sap-client=100`,
      soapBody,
      {
        auth: SAP_AUTH,
        headers: {
          'Content-Type': 'text/xml;charset=UTF-8',
          'SOAPAction': '',
        },
      }
    );

    const responseData = response.data;

    const match = responseData.match(/<PAYSLIP_PDF>(.*?)<\/PAYSLIP_PDF>/);
    if (!match || !match[1]) {
      return res.status(500).json({ error: 'No PDF data found in SAP response.' });
    }

    const base64PDF = match[1];
    const fileName = `payslip_${empId}_${month}_${year}.pdf`;
    const filePath = path.join(__dirname, '../pdfs', fileName);

    fs.writeFileSync(filePath, Buffer.from(base64PDF, 'base64'));
    employeePdfStore[fileName] = filePath;

    res.json({
      message: `Payslip generated for Employee ID ${empId}`,
      pdf_url: `/employee-payslip/pdf/${fileName}`,
    });
  } catch (error) {
    console.error('SOAP Error:', error.message);
    res.status(500).json({ error: 'Failed to fetch employee payslip.' });
  }
};

exports.serveEmployeePayslipPDF = (req, res) => {
  const fileName = req.params.fileName;
  const filePath = employeePdfStore[fileName];

  if (!filePath || !fs.existsSync(filePath)) {
    return res.status(404).send('Payslip PDF not found');
  }

  res.sendFile(path.resolve(filePath));
};




