import axios from 'axios';

const API_URL = '/api/auth';

type User = {
  id: string;
  email: string;
  role: 'user' | 'verifier';
};

export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    return response.data.user;
  },

  register: async (email: string, password: string, role: 'user' | 'verifier'): Promise<User> => {
    const response = await axios.post(`${API_URL}/register`, { email, password, role });
    return response.data.user;
  },

  logout: async (): Promise<void> => {
    await axios.post(`${API_URL}/logout`);
  },

  getCurrentUser: async (): Promise<User | null> => {
    try {
      const response = await axios.get(`${API_URL}/me`);
      return response.data.user;
    } catch (error) {
      return null;
    }
  },
};
