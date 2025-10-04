// frontend/src/components/layout/Layout.js
import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import NotificationBell from '../notifications/NotificationBell';
import ChatRoom from '../messaging/ChatRoom';
import './Layout.css';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const { themes, changeTheme, currentTheme } = useTheme();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="layout">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <h1 className="logo">🎓 SchoolSync</h1>
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            ☰
          </button>
        </div>

        <div className="header-right">
          {/* Theme Selector */}
          <select 
            value={currentTheme.id} 
            onChange={(e) => changeTheme(e.target.value)}
            className="theme-selector"
          >
            {themes.map(theme => (
              <option key={theme.id} value={theme.id}>
                {theme.name}
              </option>
            ))}
          </select>

          {/* Notification Bell */}
          <NotificationBell />

          {/* Chat Toggle */}
          {user?.role === 'student' && (
            <button 
              className="chat-toggle-btn"
              onClick={() => setIsChatOpen(true)}
            >
              💬 Chat
            </button>
          )}

          {/* User Menu */}
          <div className="user-menu">
            <div className="user-info">
              <span className="user-name">
                {user?.profile?.firstName} {user?.profile?.lastName}
              </span>
              <span className="user-role">{user?.role}</span>
            </div>
            <div className="user-actions">
              <button className="btn btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <nav className="mobile-nav">
            <a href="#dashboard">Dashboard</a>
            <a href="#profile">Profile</a>
            <a href="#settings">Settings</a>
            <button onClick={handleLogout}>Logout</button>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="main-content">
        {children}
      </main>

      {/* Chat Room */}
      <ChatRoom 
        classId="10A" 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />
    </div>
  );
};

export default Layout;