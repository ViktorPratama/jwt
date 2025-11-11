import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth(); // Ambil token dari context

  if (!token) {
    // Jika tidak ada token (belum login), lempar user ke halaman /login
    return <Navigate to="/login" replace />;
  }

  // Jika ada token, izinkan user melihat 'children' (halaman yang dituju)
  return children;
};

export default ProtectedRoute;