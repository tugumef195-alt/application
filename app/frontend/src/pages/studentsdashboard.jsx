// frontend/src/pages/StudentDashboard.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import PaymentStatus from '../components/PaymentStatus';
import AttendanceChart from '../components/AttendanceChart';
import ReportsList from '../components/ReportsList';
import QuickActions from '../components/QuickActions';

const StudentDashboard = () => {
  const { user, studentData } = useAuth();
  const [stats, setStats] = useState({});

  useEffect(() => {
    // Fetch student data
    const fetchStudentData = async () => {
      // API calls would go here
    };
    fetchStudentData();
  }, []);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome back, {user?.profile?.firstName}! 👋</h1>
          <p>Here's your academic overview</p>
        </div>
        <QuickActions />
      </header>

      <div className="stats-grid">
        <PaymentStatus status={studentData?.paymentStatus} />
        <AttendanceChart attendance={studentData?.attendance} />
        
        <div className="stat-card">
          <h3>📚 Current Subjects</h3>
          <div className="subjects-list">
            {studentData?.subjects?.map(subject => (
              <span key={subject} className="subject-tag">{subject}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="content-row">
          <ReportsList reports={studentData?.academicRecords} />
          <div className="schedule-card">
            <h3>📅 Today's Schedule</h3>
            {/* Timetable component */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;