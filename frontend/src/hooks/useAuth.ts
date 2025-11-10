import { authAPI } from '../services/api.service';

interface User {
  id: string;
  email: string;
  role: 'contractor' | 'verifier';
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, role: string, publicKey: any) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;
}

let authState: AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  login: async () => {},
  register: async () => {},
  logout: () => {},
  checkAuth: async () => {}
};

const listeners = new Set<() => void>();

const setState = (partial: Partial<AuthState>) => {
  authState = { ...authState, ...partial };
  listeners.forEach(listener => listener());
};

authState.login = async (email, password) => {
  const { data } = await authAPI.login({ email, password });
  localStorage.setItem('token', data.token);
  setState({ user: data.user, token: data.token, isAuthenticated: true });
};

authState.register = async (email, password, role, publicKey) => {
  const { data } = await authAPI.register({ email, password, role, publicKey });
  localStorage.setItem('token', data.token);
  setState({ user: data.user, token: data.token, isAuthenticated: true });
};

authState.logout = () => {
  localStorage.removeItem('token');
  setState({ user: null, token: null, isAuthenticated: false });
};

authState.checkAuth = async () => {
  try {
    const { data } = await authAPI.getMe();
    setState({ user: data.user, isAuthenticated: true });
  } catch {
    localStorage.removeItem('token');
    setState({ user: null, token: null, isAuthenticated: false });
  }
};

import React from 'react';

export const useAuth = () => {
  const [, forceUpdate] = React.useReducer(x => x + 1, 0);
  
  React.useEffect(() => {
    listeners.add(forceUpdate);
    return () => { listeners.delete(forceUpdate); };
  }, []);
  
  return authState;
};
