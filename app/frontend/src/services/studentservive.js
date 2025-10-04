// frontend/src/services/studentService.js
import api from './api';

export const studentService = {
  getDashboard: async () => {
    const response = await api.get('/students/dashboard');
    return response.data;
  },

  getAttendance: async (period = 'monthly') => {
    const response = await api.get(`/students/attendance?period=${period}`);
    return response.data;
  },

  getReports: async () => {
    const response = await api.get('/students/reports');
    return response.data;
  },

  getTimetable: async () => {
    const response = await api.get('/students/timetable');
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.patch('/students/profile', profileData);
    return response.data;
  }
};