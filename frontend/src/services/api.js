import axios from 'axios';

// Buat instance axios dengan baseURL ke backend Express Anda
export const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Sesuaikan port jika beda
});

/*
  INTERCEPTOR PENTING!
  Ini akan "mencegat" setiap respons dari backend.
  Jika responsnya adalah 401 (Unauthorized), itu artinya token kita
  sudah kedaluwarsa (1 jam) atau tidak valid.
*/
api.interceptors.response.use(
  (response) => response, // Jika sukses (200-299), lanjutkan
  (error) => {
    // Jika error-nya 401
    if (error.response && error.response.status === 401) {
      console.error("AKSES DITOLAK (401): Token mungkin kedaluwarsa.");

      // 1. Hapus token yang sudah tidak valid dari localStorage
      localStorage.removeItem('token');

      // 2. Hapus header Authorization dari default axios
      delete api.defaults.headers.common['Authorization'];

      // 3. Paksa reload dan arahkan ke halaman login
      // Ini akan membersihkan state aplikasi dan memicu ProtectedRoute
      window.location.href = '/login';
    }

    // Kembalikan error agar bisa ditangani oleh .catch() di tempat lain
    return Promise.reject(error);
  }
);