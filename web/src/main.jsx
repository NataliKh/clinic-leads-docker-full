import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './styles.css';
import PublicFormPage from './pages/PublicFormPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import { auth } from './auth.js';

const Private = ({ children }) => {
  const token = auth.get();
  return token ? children : <Navigate to="/login" replace />;
};

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicFormPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<Private><AdminPage /></Private>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
