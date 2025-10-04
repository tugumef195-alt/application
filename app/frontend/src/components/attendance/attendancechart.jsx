// frontend/src/components/attendance/AttendanceChart.js
import React, { useState, useEffect } from 'react';
import { attendanceService } from '../../services/attendanceService';
import { useAuth } from '../../contexts/AuthContext';
import './AttendanceChart.css';

const AttendanceChart = ({ attendance }) => {
  const { user } = useAuth();
  const [attendanceData, setAttendanceData] = useState([]);
  const [timeRange, setTimeRange] = useState('month'); // month, semester, year

  useEffect(() => {
    fetchAttendanceData();
  }, [timeRange]);

  const fetchAttendanceData = async () => {
    try {
      const response = await attendanceService.getAttendance(timeRange);
      setAttendanceData(response.data);
    } catch (error) {
      console.error('Failed to fetch attendance data:', error);
      // Fallback to mock data
      setAttendanceData(generateMockAttendanceData());
    }
  };

  const generateMockAttendanceData = () => {
    const subjects = ['Mathematics', 'Science', 'English', 'History', 'Geography'];
    return subjects.map(subject => ({
      subject,
      present: Math.floor(Math.random() * 30) + 70, // 70-100%
      total: 100,
      percentage: Math.floor(Math.random() * 30) + 70
    }));
  };

  const calculateOverallAttendance = () => {
    if (!attendanceData.length) return 0;
    const totalPresent = attendanceData.reduce((sum, item) => sum + item.present, 0);
    const totalClasses = attendanceData.reduce((sum, item) => sum + item.total, 0);
    return totalClasses > 0 ? Math.round((totalPresent / totalClasses) * 100) : 0;
  };

  const getAttendanceColor = (percentage) => {
    if (percentage >= 90) return '#10b981'; // Green
    if (percentage >= 75) return '#f59e0b'; // Yellow
    return '#ef4444'; // Red
  };

  return (
    <div className="attendance-chart-card">
      <div className="attendance-header">
        <h3>📊 Attendance Overview</h3>
        <div className="time-range-selector">
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="range-select"
          >
            <option value="month">This Month</option>
            <option value="semester">This Semester</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      <div className="overall-attendance">
        <div className="overall-percentage">
          <span className="percentage">{calculateOverallAttendance()}%</span>
          <span className="label">Overall Attendance</span>
        </div>
        <div className="attendance-breakdown">
          <div className="breakdown-item">
            <span className="count present">{attendanceData.reduce((sum, item) => sum + item.present, 0)}</span>
            <span className="type">Present</span>
          </div>
          <div className="breakdown-item">
            <span className="count absent">{attendanceData.reduce((sum, item) => sum + (item.total - item.present), 0)}</span>
            <span className="type">Absent</span>
          </div>
        </div>
      </div>

      <div className="subject-attendance">
        <h4>By Subject</h4>
        <div className="subject-list">
          {attendanceData.map((subject, index) => (
            <div key={index} className="subject-item">
              <div className="subject-info">
                <span className="subject-name">{subject.subject}</span>
                <span className="subject-stats">
                  {subject.present}/{subject.total} classes
                </span>
              </div>
              <div className="attendance-bar">
                <div 
                  className="progress-fill"
                  style={{
                    width: `${subject.percentage}%`,
                    backgroundColor: getAttendanceColor(subject.percentage)
                  }}
                ></div>
                <span className="percentage-text">{subject.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {calculateOverallAttendance() < 75 && (
        <div className="attendance-warning">
          ⚠️ Your attendance is below 75%. Please improve your attendance.
        </div>
      )}
    </div>
  );
};

export default AttendanceChart;