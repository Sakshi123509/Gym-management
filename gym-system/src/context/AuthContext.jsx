

import React, { createContext, useState, useEffect, useCallback } from 'react';
import authService from '../services/authService';
import userService from '../services/userService';

export const AuthContext = createContext(null);

const normalizeUser = (raw) => {
  if (!raw) return null;
  const u = raw.user ? raw.user : raw;
  return {
    ...u,
    id: u.id || u._id,
  };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('user');
      return saved ? normalizeUser(JSON.parse(saved)) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  const syncUser = useCallback((userData) => {
    const normalized = normalizeUser(userData);
    setUser(normalized);
    if (normalized) {
      localStorage.setItem('user', JSON.stringify(normalized));
    } else {
      localStorage.removeItem('user');
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('gym_token');
    if (!token) {
      setLoading(false);
      return null;
    }
    try {
      const res = await userService.getProfile();
      syncUser(res.user || res);
      return res.user || res;
    } catch {
      try {
        const me = await authService.getMe();
        syncUser(me.user || me);
        return me.user || me;
      } catch {
        authService.logout();
        syncUser(null);
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, [syncUser]);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (email, password) => {
    const data = await authService.login(email, password);
    if (data.token) {
      localStorage.setItem('gym_token', data.token);
    }
    const loggedIn = normalizeUser(data.user || data);
    syncUser(loggedIn);
    // Fetch full formatted profile
    try {
      const prof = await userService.getProfile();
      syncUser(prof.user);
      return prof.user;
    } catch {
      return loggedIn;
    }
  };

  const register = async (formData) => {
    const data = await authService.register(formData);
    if (data.token) {
      localStorage.setItem('gym_token', data.token);
    }
    const created = normalizeUser(data.user || data);
    syncUser(created);
    return created;
  };

  const logout = () => {
    authService.logout();
    syncUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user && localStorage.getItem('gym_token')),
        login,
        register,
        logout,
        refreshUser,
        setUser: syncUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};