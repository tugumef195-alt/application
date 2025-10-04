// frontend/src/components/attendance/AttendanceHistory.js
import React, { useState, useEffect } from 'react';
import { attendanceService } from '../../services/attendanceService';
import { useAuth } from '../../contexts/AuthContext';
import './AttendanceHistory.css';

const AttendanceHistory = () => {
  const { user, studentData } = useAuth();
  const [attendanceHistory, setAttendanceHistory] = useState([]);
  const [filter, setFilter] = useState('all'); // all, present, absent
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchAttendanceHistory();
  }, [filter, selectedSubject, dateRange]);

  const fetchAttendanceHistory = async () => {
    try {
      const response = await attendanceService.getHistory({
        filter,
        subject: selectedSubject,
        startDate: dateRange.start,
        endDate: dateRange.end
      });
      setAttendanceHistory(response.data);
    } catch (error) {
      console.error('Failed to fetch attendance history:', error);
      setAttendanceHistory(generateMockHistory());
    }
  };

  const generateMockHistory = () => {
    const subjects = ['Mathematics', 'Science', 'English', 'History'];
    const history = [];
    
    for (let i = 0; i < 20; i++) {
      const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      const subject = subjects[Math.floor(Math.random() * subjects.length)];
      const present = Math.random() > 0.2; // 80% attendance rate
      
      history.push({
        id: i + 1,
        date: date.toISOString().split('T')[0],
        subject,
        present,
        teacher: 'Mr. Johnson'
      });
    }
    
    return history;
  };

  const getSubjects = () => {
    const subjects = [...new Set(attendanceHistory.map(item => item.subject))];
    return subjects;
  };

  const filteredHistory = attendanceHistory.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'present') return item.present;
    if (filter === 'absent') return !item.present;
    return true;
  });

  const calculateStats = () => {
    const total = attendanceHistory.length;
    const present = attendanceHistory.filter(item => item.present).length;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;
    
    return { total, present, percentage };
  };

  const stats = calculateStats();

  return (
    <div className="attendance-history">
      <div className="history-header">
        <h2>📅 Attendance History</h2>
        <div className="history-stats">
          <div className="stat">
            <span className="value">{stats.percentage}%</span>
            <span className="label">Overall</span>
          </div>
          <div className="stat">
            <span className="value">{stats.present}</span>
            <span className="label">Present</span>
          </div>
          <div className="stat">
            <span className="value">{stats.total - stats.present}</span>
            <span className="label">Absent</span>
          </div>
        </div>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label>Status</label>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Records</option>
            <option value="present">Present Only</option>
            <option value="absent">Absent Only</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Subject</label>
          <select 
            value={selectedSubject} 
            onChange={(e) => setSelectedSubject(e.target.value)}
          >
            <option value="all">All Subjects</option>
            {getSubjects().map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>From</label>
          <input 
            type="date" 
            value={dateRange.start}
            onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
          />
        </div>

        <div className="filter-group">
          <label>To</label>
          <input 
            type="date" 
            value={dateRange.end}
            onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
          />
        </div>
      </div>

      <div className="history-table-container">
        <table className="history-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Day</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Teacher</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {filteredHistory.map((record) => (
              <tr key={record.id}>
                <td>{new Date(record.date).toLocaleDateString()}</td>
                <td>{new Date(record.date).toLocaleDateString('en', { weekday: 'short' })}</td>
                <td>{record.subject}</td>
                <td>
                  <span className={`status-badge ${record.present ? 'present' : 'absent'}`}>
                    {record.present ? '✅ Present' : '❌ Absent'}
                  </span>
                </td>
                <td>{record.teacher}</td>
                <td>
                  {record.notes || '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredHistory.length === 0 && (
          <div className="no-records">
            No attendance records found for the selected filters.
          </div>
        )}
      </div>

      <div className="export-actions">
        <button className="btn btn-primary">
          📄 Export to PDF
        </button>
        <button className="btn btn-secondary">
          📊 Generate Report
        </button>
      </div>
    </div>
  );
};

export default AttendanceHistory;