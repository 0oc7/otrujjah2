const https = require('https');
const http = require('http');

function postRequest(url, data) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify(data);
    const urlObj = new URL(url);
    
    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port,
      path: urlObj.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };
    
    const req = http.request(options, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        try {
          const parsedData = JSON.parse(responseData);
          resolve({
            status: res.statusCode,
            data: parsedData
          });
        } catch (error) {
          reject(error);
        }
      });
    });
    
    req.on('error', (error) => {
      reject(error);
    });
    
    req.write(postData);
    req.end();
  });
}

async function testAdminLogin() {
  try {
    console.log('Testing admin login...');
    const result = await postRequest('http://localhost:3000/api/auth/admin/login', {
      email: 'ad9002500@gmail.com',
      password: 'As120340560'
    });
    
    console.log('Login response status:', result.status);
    console.log('Login response data:', result.data);
  } catch (error) {
    console.error('Error during login test:', error);
  }
}

testAdminLogin();