import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import './index.css'; // Kita akan tambahkan CSS

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Bungkus dengan AuthProvider agar semua komponen bisa tahu status login */}
    <AuthProvider>
      {/* Bungkus dengan BrowserRouter agar React Router Dom berfungsi */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);