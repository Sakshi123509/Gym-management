
import api from './api';

const paymentService = {
  subscribe: async ({ plan, paymentMethod, billingCycle = 'monthly' }) => {
    const response = await api.post('/payments/subscribe', {
      plan,
      paymentMethod,
      billingCycle,
    });
    return response.data;
  },

  getMyPayments: async () => {
    const response = await api.get('/payments/my');
    return response.data;
  },
};

export default paymentService;