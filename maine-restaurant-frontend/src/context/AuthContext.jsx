import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { userAuthService } from '../services';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('adminInfo') || localStorage.getItem('userInfo');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('adminInfo');
        localStorage.removeItem('userInfo');
      }
    }
    setLoading(false);
  }, []);

  const userLogin = useCallback(async (email, password) => {
    const res = await userAuthService.login({ email, password });
    const { token, user: userData } = res.data;
    localStorage.setItem('userToken', token);
    localStorage.setItem('userInfo', JSON.stringify(userData));
    setUser(userData);
    return userData;
  }, []);

  const userRegister = useCallback(async (name, email, password) => {
    const res = await userAuthService.register({ name, email, password });
    const { token, user: userData } = res.data;
    localStorage.setItem('userToken', token);
    localStorage.setItem('userInfo', JSON.stringify(userData));
    setUser(userData);
    return userData;
  }, []);

  const userLogout = useCallback(() => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userInfo');
    setUser(null);
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    userLogin,
    userRegister,
    userLogout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
