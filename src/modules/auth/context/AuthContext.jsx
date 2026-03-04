import { createContext, useState, useEffect } from 'react';
import { authAPI } from '../../../api/auth';
import toast from 'react-hot-toast';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  /* restore session */
  useEffect(() => {
    const t = localStorage.getItem('token');
    const u = localStorage.getItem('user');
    if (t && u) setUser(JSON.parse(u));
    setLoading(false);
  }, []);

  const login = async (creds) => {
    const { data: res } = await authAPI.login(creds);
    if (res.success) {
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      toast.success(`Welcome back, ${res.data.user.name}!`);
    }
    return res;
  };

  const register = async (body) => {
    const { data: res } = await authAPI.register(body);
    if (res.success) toast.success('Account created — please log in.');
    return res;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    toast.success('Logged out');
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
