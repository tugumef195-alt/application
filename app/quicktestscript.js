const axios = require('axios');

const API_BASE = 'http://localhost:5000/api/v1';

async function testSetup() {
  try {
    console.log('🧪 Testing School Management System Setup...\n');
    
    // Test backend health
    const healthResponse = await axios.get(`${API_BASE}/health`);
    console.log('✅ Backend Health Check:', healthResponse.data);
    
    // Test student login
    const studentLogin = await axios.post(`${API_BASE}/auth/login`, {
      username: 'REG2024001',
      password: 'password123',
      userType: 'student'
    });
    console.log('✅ Student Login Test: Successful');
    
    // Test admin login
    const adminLogin = await axios.post(`${API_BASE}/auth/login`, {
      username: 'STAFF001',
      password: 'admin123',
      userType: 'admin'
    });
    console.log('✅ Admin Login Test: Successful');
    
    console.log('\n🎉 All tests passed! System is ready.');
    console.log('\n📱 Frontend: http://localhost:3000');
    console.log('🔧 Backend: http://localhost:5000');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure backend is running: npm run dev (in backend folder)');
    console.log('2. Check if ports 3000 and 5000 are available');
    console.log('3. Verify all dependencies are installed');
  }
}

testSetup();