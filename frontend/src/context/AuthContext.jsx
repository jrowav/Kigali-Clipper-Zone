import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const adminApi = axios.create({
  baseURL: '/api/admin',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkSession = useCallback(async () => {
    try {
      const res = await adminApi.get('/auth/session');
      if (res.data.success) {
        setAdmin(res.data.data);
      }
    } catch {
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { checkSession(); }, [checkSession]);

  // Auto-redirect to login on 401
  useEffect(() => {
    const interceptor = adminApi.interceptors.response.use(
      (res) => res,
      (err) => {
        if (err.response?.status === 401) {
          setAdmin(null);
        }
        return Promise.reject(err);
      }
    );
    return () => adminApi.interceptors.response.eject(interceptor);
  }, []);

  const login = async (username, password) => {
    const res = await adminApi.post('/auth/login', { username, password });
    if (res.data.success) {
      setAdmin(res.data.data);
      return { success: true };
    }
    return { success: false, message: res.data.message };
  };

  const logout = async () => {
    try {
      await adminApi.post('/auth/logout');
    } catch { /* ignore */ }
    setAdmin(null);
  };

  const changePassword = async (currentPassword, newPassword) => {
    const res = await adminApi.put('/auth/password', { currentPassword, newPassword });
    return res.data;
  };

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, changePassword, adminApi }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export { adminApi };
