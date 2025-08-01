import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  useEffect(() => {
    const fetchAuth = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/teachers/me', {
          withCredentials: true,
        });

        // ✅ Adjust this based on your actual API response shape
        setTeacher(res.data.teacher || res.data);
        sessionStorage.setItem('teacher', JSON.stringify(res.data.teacher || res.data));
      } catch (err) {
        if (err.response?.status !== 401) {
          console.error('Auth check failed:', err);
        }
      } finally {
        setLoading(false);
      }
    };

    const stored = sessionStorage.getItem('teacher');
    if (stored) {
      setTeacher(JSON.parse(stored));
      setLoading(false);
    } else if (!isLoginPage) {
      fetchAuth();
    } else {
      setLoading(false);
    }
  }, [isLoginPage]);

  return (
    <AuthContext.Provider value={{ teacher, setTeacher, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
