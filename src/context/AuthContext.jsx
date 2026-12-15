import { createContext, useContext, useState } from 'react';
import axiosClient from '@/api/axiosClient';

const AuthContext = createContext(null);

function getStoredUser() {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [user, setUser] = useState(getStoredUser);

  const login = async (credentials) => {
    const res = await axiosClient.post('/auth/login', credentials);
    const receivedToken = res.data?.token || res.data?.data?.token || '';
    const receivedUser = res.data?.user ||
      res.data?.data?.user || {
        nama: credentials.email.split('@')[0],
        email: credentials.email,
      };

    if (!receivedToken) {
      throw new Error('Token tidak ditemukan pada respons server.');
    }

    localStorage.setItem('token', receivedToken);
    localStorage.setItem('user', JSON.stringify(receivedUser));
    setToken(receivedToken);
    setUser(receivedUser);
    return res.data;
  };

  const register = async (payload) => {
    const res = await axiosClient.post('/auth/register', payload);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}