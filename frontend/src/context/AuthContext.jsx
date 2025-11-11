import { createContext, useState, useContext, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // Ambil token dari localStorage saat aplikasi pertama kali dimuat
  const [token, setToken] = useState(localStorage.getItem('token'));

  // useEffect ini berjalan setiap kali 'token' berubah
  useEffect(() => {
    if (token) {
      // Jika ada token, simpan di localStorage
      localStorage.setItem('token', token);
      // Set header default Axios untuk semua request berikutnya
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      // Coba ambil data user untuk memvalidasi token
      api.get('/auth/me')
        .then(response => {
          setUser(response.data);
        })
        .catch(() => {
          // Jika gagal (token expired/invalid), panggil logout
          logout();
        });
    } else {
      // Jika tidak ada token (misal, setelah logout)
      localStorage.removeItem('token');
      delete api.defaults.headers.common['Authorization'];
      setUser(null);
    }
  }, [token]); // <-- Dependensi array

  // Fungsi untuk login
  const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    const { access_token, user } = response.data;
    
    // Set token & user. Ini akan memicu useEffect di atas
    setToken(access_token);
    setUser(user);
  };

  // Fungsi untuk logout
  const logout = () => {
    // Set token ke null. Ini akan memicu useEffect di atas
    setToken(null);
  };

  // Sediakan value ini ke semua komponen di bawahnya
  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook kustom untuk memudahkan pemanggilan context
export const useAuth = () => {
  return useContext(AuthContext);
};