
import api from './api';

const publicService = {
  getPosts: async (category = 'All') => {
    const { data } = await api.get('/posts', {
      params: category && category !== 'All' ? { category } : {},
    });
    return data.posts || [];
  },

  getPublicTrainers: async () => {
    const { data } = await api.get('/trainers/public');
    return data.trainers || [];
  },

  getPublicClasses: async () => {
    const { data } = await api.get('/classes');
    return data.classes || [];
  },

  submitFreeTrialLead: async (payload) => {
    const { data } = await api.post('/leads/public', payload);
    return data;
  },
};

export default publicService;