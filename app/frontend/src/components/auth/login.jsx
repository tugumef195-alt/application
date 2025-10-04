// frontend/src/components/auth/Login.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import './Login.css';

const Login = () => {
  const [userType, setUserType] = useState('student');
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const { login, error, setError } = useAuth();
  const { themes, changeTheme } = useTheme();

  useEffect(() => {
    setError(''); // Clear errors when component mounts
  }, [userType, setError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await login(userType, formData.username, formData.password);
    } catch (error) {
      // Error is handled in context
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = (type, credentials) => {
    setUserType(type);
    setFormData(credentials);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🎓 SchoolSync Pro</h1>
          <p>Intelligent School Management System</p>
          
          {/* Theme Selector */}
          <div className="theme-selector" style={{marginTop: '1rem'}}>
            <select 
              onChange={(e) => changeTheme(e.target.value)}
              style={{
                padding: '0.5rem',
                borderRadius: '0.375rem',
                border: '1px solid var(--border-color)',
                background: 'var(--card-color)',
                color: 'var(--text-color)'
              }}
            >
              {themes.map(theme => (
                <option key={theme.id} value={theme.id}>
                  {theme.name} Theme
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        <div className="user-type-tabs">
          <button 
            className={`tab ${userType === 'student' ? 'active' : ''}`}
            onClick={() => setUserType('student')}
            type="button"
          >
            👨‍🎓 Student
          </button>
          <button 
            className={`tab ${userType === 'admin' ? 'active' : ''}`}
            onClick={() => setUserType('admin')}
            type="button"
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
              disabled={isLoading}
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
              disabled={isLoading}
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading} 
            className="login-btn"
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Signing In...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="login-links">
          <a href="#forgot" className="link">Forgot Password?</a>
        </div>

        {/* Demo Login Buttons */}
        <div className="demo-logins" style={{marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)'}}>
          <p style={{textAlign: 'center', marginBottom: '1rem', fontSize: '0.875rem', opacity: 0.7}}>
            Quick Demo Access:
          </p>
          <div style={{display: 'flex', gap: '0.5rem', flexDirection: 'column'}}>
            <button 
              type="button"
              className="btn btn-primary"
              onClick={() => handleDemoLogin('student', {username: 'REG2024001', password: 'password123'})}
              style={{fontSize: '0.875rem', padding: '0.5rem'}}
            >
              Student Demo
            </button>
            <button 
              type="button"
              className="btn btn-primary"
              onClick={() => handleDemoLogin('admin', {username: 'STAFF001', password: 'admin123'})}
              style={{fontSize: '0.875rem', padding: '0.5rem'}}
            >
              Admin Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;