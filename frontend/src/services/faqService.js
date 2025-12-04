import api from './api';

export const faqService = {
  getAllFAQs: async () => {
    try {
      const response = await api.get('/faq');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getFAQsByCategory: async (category) => {
    try {
      const response = await api.get(`/faq/category/${category}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};