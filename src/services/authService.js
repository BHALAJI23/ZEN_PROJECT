import api from './api';

export const authService = {
  register: async ({ username, email, password }) => {
    const res = await api.post('/auth/register', { username, email, password });
    return res.data;
  },

  login: async ({ username, password }) => {
    const res = await api.post('/auth/login', { username, password });
    return res.data;
  },
};
