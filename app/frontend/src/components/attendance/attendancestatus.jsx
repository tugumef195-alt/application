// frontend/src/components/attendance/AttendanceStats.js
import React from 'react';
import './AttendanceStats.css';

const AttendanceStats = ({ stats }) => {
  const {
    overallPercentage = 85,
    presentDays = 45,
    totalDays = 50,
    subjectBreakdown = [],
    monthlyTrend = []
  } = stats;

  const getTrendIcon = (trend) => {
    if (trend > 0) return '📈';
    if (trend < 0) return '📉';
    return '➡️';
  };

  return (
    <div className="attendance-stats">
      <h3>📈 Attendance Analytics</h3>
      
      <div className="stats-grid">
        <div className="stat-card main-stat">
          <div className="stat-content">
            <div className="percentage-circle">
              <svg width="100" height="100" viewBox="0 0 100 100">
                <circle 
                  cx="50" 
                  cy="50" 
                  r="45" 
                  fill="none" 
                  stroke="#e5e7eb" 
                  strokeWidth="8"
                />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="45" 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="8"
                  strokeDasharray={`${overallPercentage * 2.83} 283`}
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <span className="percentage-text">{overallPercentage}%</span>
            </div>
            <div className="stat-info">
              <h4>Overall Attendance</h4>
              <p>{presentDays} of {totalDays} days</p>
              <span className="trend positive">
                {getTrendIcon(5)} +5% from last month
              </span>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-details">
            <h4>Target</h4>
            <p className="value">75%</p>
            <span className={`status ${overallPercentage >= 75 ? 'achieved' : 'not-achieved'}`}>
              {overallPercentage >= 75 ? '✅ Achieved' : '❌ Not Achieved'}
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-details">
            <h4>Current Streak</h4>
            <p className="value">12 days</p>
            <span className="streak">🔥 Keep it up!</span>
          </div>
        </div>
      </div>

      <div className="subject-breakdown">
        <h4>Subject-wise Performance</h4>
        <div className="breakdown-grid">
          {subjectBreakdown.map((subject, index) => (
            <div key={index} className="subject-stat">
              <span className="subject-name">{subject.name}</span>
              <div className="attendance-bar">
                <div 
                  className="progress"
                  style={{ width: `${subject.percentage}%` }}
                ></div>
              </div>
              <span className="percentage">{subject.percentage}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="monthly-trend">
        <h4>Monthly Trend</h4>
        <div className="trend-chart">
          {monthlyTrend.map((month, index) => (
            <div key={index} className="month-bar">
              <div 
                className="bar"
                style={{ height: `${month.percentage}%` }}
                title={`${month.percentage}% in ${month.month}`}
              ></div>
              <span className="month-label">{month.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AttendanceStats;