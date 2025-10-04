// frontend/src/services/authService.js
import api from './api';

export const authService = {
  login: async (userType, username, password) => {
    const response = await api.post('/auth/login', {
      username,
      password,
      userType
    });
    return response.data;
  },

  signup: async (userData) => {
    const response = await api.post('/auth/signup', userData);
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/auth/logout');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return response.data;
  },

  forgotPassword: async (emailOrUsername) => {
    const response = await api.post('/auth/forgot-password', {
      email: emailOrUsername,
      username: emailOrUsername
    });
    return response.data;
  },

  resetPassword: async (token, newPassword, passwordConfirm) => {
    const response = await api.patch(`/auth/reset-password/${token}`, {
      password: newPassword,
      passwordConfirm
    });
    return response.data;
  }
};