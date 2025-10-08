import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import client from '../api/client';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('gw_token');
    if (!token) {
      setLoading(false);
      return;
    }

    client
      .get('/auth/profile')
      .then((response) => {
        setUser(response.data.user);
      })
      .catch(() => {
        localStorage.removeItem('gw_token');
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (credentials) => {
    const response = await client.post('/auth/login', credentials);
    localStorage.setItem('gw_token', response.data.token);
    setUser(response.data.user);
    return response.data.user;
  };

  const signup = async (payload) => {
    const response = await client.post('/auth/signup', payload);
    localStorage.setItem('gw_token', response.data.token);
    setUser(response.data.user);
    return response.data.user;
  };

  const logout = () => {
    localStorage.removeItem('gw_token');
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      loading,
      login,
      signup,
      logout
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
