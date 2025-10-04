// frontend/src/services/paymentService.js
import api from './api';

export const paymentService = {
  processPayment: async (paymentData) => {
    const response = await api.post('/payments/process', paymentData);
    return response.data;
  },

  getPaymentHistory: async () => {
    const response = await api.get('/payments/history');
    return response.data;
  },

  getPaymentStatus: async (classId) => {
    const response = await api.get(`/payments/status/${classId}`);
    return response.data;
  }
};