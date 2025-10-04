// frontend/src/components/dashboard/StudentDashboard.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import PaymentStatus from '../payments/PaymentStatus';
import AttendanceChart from '../attendance/AttendanceChart';
import ReportsList from '../academic/ReportsList';
import QuickActions from '../common/QuickActions';
import './Dashboard.css';

const StudentDashboard = () => {
  const { user, studentData } = useAuth();
  const [stats, setStats] = useState({
    attendance: 0,
    assignments: 0,
    messages: 0
  });

  if (!user || !studentData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome back, {user.profile.firstName}! 👋</h1>
          <p>Here's your academic overview for today</p>
        </div>
        <QuickActions userType="student" />
      </header>

      <div className="stats-grid">
        <PaymentStatus status={studentData.paymentStatus} />
        <AttendanceChart attendance={studentData.attendance} />
        
        <div className="stat-card">
          <div className="stat-header">
            <h3>📚 Current Subjects</h3>
            <span className="stat-badge">{studentData.subjects?.length || 0}</span>
          </div>
          <div className="subjects-list">
            {studentData.subjects?.map((subject, index) => (
              <span key={index} className="subject-tag">{subject}</span>
            ))}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <h3>🎯 Overall Performance</h3>
            <span className="stat-badge">85%</span>
          </div>
          <div className="performance-bar">
            <div className="progress" style={{width: '85%'}}></div>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="content-row">
          <ReportsList reports={studentData.academicRecords} />
          <div className="schedule-card">
            <h3>📅 Today's Schedule</h3>
            <div className="schedule-list">
              {studentData.todaySchedule?.map((classItem, index) => (
                <div key={index} className="schedule-item">
                  <span className="class-time">{classItem.time}</span>
                  <span className="class-name">{classItem.subject}</span>
                  <span className="class-room">{classItem.room}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;