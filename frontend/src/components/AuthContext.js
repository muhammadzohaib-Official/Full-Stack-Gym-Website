import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getMyProfile } from '../api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    const token = localStorage.getItem('gymToken');
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const res = await getMyProfile();
      setUser(res.data.user);
    } catch {
      localStorage.removeItem('gymToken');
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const login = (token, userData) => {
    localStorage.setItem('gymToken', token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('gymToken');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
