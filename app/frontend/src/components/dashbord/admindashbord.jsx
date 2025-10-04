// frontend/src/components/dashboard/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import StatsOverview from '../admin/StatsOverview';
import PaymentManagement from '../admin/PaymentManagement';
import ClassManagement from '../admin/ClassManagement';
import StudentManagement from '../admin/StudentManagement';
import QuickActions from '../common/QuickActions';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalClasses: 0,
    pendingPayments: 0
  });

  useEffect(() => {
    // Fetch admin stats
    fetchAdminStats();
  }, []);

  const fetchAdminStats = async () => {
    try {
      // Mock data - replace with actual API call
      setStats({
        totalStudents: 1247,
        totalTeachers: 48,
        totalClasses: 36,
        pendingPayments: 23
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <StatsOverview stats={stats} />;
      case 'payments':
        return <PaymentManagement />;
      case 'classes':
        return <ClassManagement />;
      case 'students':
        return <StudentManagement />;
      default:
        return <StatsOverview stats={stats} />;
    }
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome, {user?.profile?.firstName}!
            {user?.role === 'admin' ? ' 👨‍💼' : ' 👨‍🏫'}
          </h1>
          <p>School Administration Panel</p>
        </div>
        <QuickActions userType="admin" />
      </header>

      {/* Admin Navigation Tabs */}
      <nav className="admin-nav">
        <button 
          className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button 
          className={`nav-tab ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          👨‍🎓 Students
        </button>
        <button 
          className={`nav-tab ${activeTab === 'classes' ? 'active' : ''}`}
          onClick={() => setActiveTab('classes')}
        >
          🏫 Classes
        </button>
        <button 
          className={`nav-tab ${activeTab === 'payments' ? 'active' : ''}`}
          onClick={() => setActiveTab('payments')}
        >
          💰 Payments
        </button>
        <button 
          className={`nav-tab ${activeTab === 'attendance' ? 'active' : ''}`}
          onClick={() => setActiveTab('attendance')}
        >
          📅 Attendance
        </button>
        <button 
          className={`nav-tab ${activeTab === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          📈 Reports
        </button>
      </nav>

      <div className="admin-content">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default AdminDashboard;