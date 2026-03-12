import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const u = localStorage.getItem('zeno_user');
      return u ? JSON.parse(u) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((userData) => {
    localStorage.setItem('zeno_token', userData.token);
    localStorage.setItem('zeno_user', JSON.stringify({
      username: userData.username,
      email: userData.email,
    }));
    setUser({ username: userData.username, email: userData.email });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('zeno_token');
    localStorage.removeItem('zeno_user');
    setUser(null);
  }, []);

  const isAuthenticated = Boolean(user);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be within AuthProvider');
  return ctx;
}
