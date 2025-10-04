// frontend/src/components/admin/StatsOverview.js
import React from 'react';
import './StatsOverview.css';

const StatsOverview = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: '👨‍🎓',
      color: 'blue',
      change: '+12%'
    },
    {
      title: 'Total Teachers',
      value: stats.totalTeachers,
      icon: '👨‍🏫',
      color: 'green',
      change: '+5%'
    },
    {
      title: 'Active Classes',
      value: stats.totalClasses,
      icon: '🏫',
      color: 'purple',
      change: '+2'
    },
    {
      title: 'Pending Payments',
      value: stats.pendingPayments,
      icon: '💰',
      color: 'orange',
      change: '-8%'
    }
  ];

  return (
    <div className="stats-overview">
      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.color}`}>
            <div className="stat-icon">
              {stat.icon}
            </div>
            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
              <span className={`change ${stat.change.includes('+') ? 'positive' : 'negative'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">🎓</div>
            <div className="activity-content">
              <p><strong>John Doe</strong> registered for Grade 10A</p>
              <span className="activity-time">2 minutes ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">💰</div>
            <div className="activity-content">
              <p><strong>Sarah Smith</strong> completed fee payment</p>
              <span className="activity-time">1 hour ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">📚</div>
            <div className="activity-content">
              <p>New report uploaded for <strong>Mathematics</strong></p>
              <span className="activity-time">3 hours ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;