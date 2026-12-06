import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user,setUser] = useState(null); const [loading,setLoading] = useState(true);
  useEffect(() => { const token = localStorage.getItem('sahulat_token'); if (!token) { setLoading(false); return; } api.get('/auth/me').then(({data}) => setUser(data.data.user)).catch(() => localStorage.removeItem('sahulat_token')).finally(() => setLoading(false)); }, []);
  const login = async (credentials) => { const {data} = await api.post('/auth/login',credentials); localStorage.setItem('sahulat_token',data.data.token); setUser(data.data.user); return data.data.user; };
  const register = async (details) => { const {data} = await api.post('/auth/register',details); localStorage.setItem('sahulat_token',data.data.token); setUser(data.data.user); return data.data.user; };
  const logout = async () => { try { await api.post('/auth/logout'); } catch {} localStorage.removeItem('sahulat_token'); setUser(null); };
  return <AuthContext.Provider value={{user,loading,login,register,logout,setUser}}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
