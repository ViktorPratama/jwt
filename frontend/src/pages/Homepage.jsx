import React from 'react';
import { useAuth } from '../context/AuthContext';

function Homepage() {
  const { user, logout } = useAuth(); // Ambil data user dan fungsi logout

  return (
    <div className="homepage-container">
      {/* Tampilkan nama user jika ada, jika tidak tampilkan 'Tamu' */}
      <h1>Selamat Datang, {user ? user.name : 'Tamu'}!</h1>
      <p>Anda berhasil login ke homepage sederhana ini.</p>
      <p>
        Token Anda akan kedaluwarsa dalam 1 jam (diatur oleh backend). 
        Jika itu terjadi, Anda akan otomatis dikeluarkan dan harus login kembali.
      </p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Homepage;