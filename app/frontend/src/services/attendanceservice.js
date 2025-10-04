// frontend/src/services/attendanceService.js
import api from './api';

export const attendanceService = {
  // Get attendance data for student
  getAttendance: async (period = 'month') => {
    const response = await api.get(`/attendance?period=${period}`);
    return response.data;
  },

  // Get attendance history with filters
  getHistory: async (filters = {}) => {
    const queryParams = new URLSearchParams(filters).toString();
    const response = await api.get(`/attendance/history?${queryParams}`);
    return response.data;
  },

  // Mark attendance (for teachers/admins)
  markAttendance: async (attendanceRecords) => {
    const response = await api.post('/attendance/mark', {
      records: attendanceRecords
    });
    return response.data;
  },

  // Get class attendance for specific date
  getClassAttendance: async (classId, date) => {
    const response = await api.get(`/attendance/class/${classId}?date=${date}`);
    return response.data;
  },

  // Update attendance record
  updateAttendance: async (attendanceId, updates) => {
    const response = await api.patch(`/attendance/${attendanceId}`, updates);
    return response.data;
  },

  // Get attendance statistics
  getStats: async () => {
    const response = await api.get('/attendance/stats');
    return response.data;
  },

  // Export attendance report
  exportReport: async (filters) => {
    const response = await api.get('/attendance/export', {
      params: filters,
      responseType: 'blob'
    });
    return response.data;
  }
};