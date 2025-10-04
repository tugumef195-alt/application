// frontend/src/pages/Login.js
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

const Login = () => {
  const [userType, setUserType] = useState('student');
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await login(userType, formData.username, formData.password);
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🎓 SchoolSync Pro</h1>
          <p>Intelligent School Management System</p>
        </div>

        <div className="user-type-tabs">
          <button 
            className={`tab ${userType === 'student' ? 'active' : ''}`}
            onClick={() => setUserType('student')}
          >
            👨‍🎓 Student
          </button>
          <button 
            className={`tab ${userType === 'admin' ? 'active' : ''}`}
            onClick={() => setUserType('admin')}
          >
            👨‍💼 Administrator
          </button>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>
              {userType === 'student' ? 'Registration Number' : 'Staff Number'}
            </label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              placeholder={userType === 'student' ? 'REG2024001' : 'STAFF001'}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" disabled={isLoading} className="login-btn">
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>

          <div className="login-links">
            <a href="#forgot" className="link">Forgot Password?</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;