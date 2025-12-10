import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { PredictionProvider } from './context/PredictionContext';
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { HomePage } from './pages/HomePage';
import { KondisiJantungPage } from './pages/KondisiJantungPage';
import { TambahDataPage } from './pages/TambahDataPage';
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <PredictionProvider>
          <Toaster position="top-right" />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <LoginPage />
                </PublicRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <RegisterPage />
                </PublicRoute>
              }
            />

            {/* Protected Routes */}
            <Route
              path="/app/home"
              element={
                <ProtectedRoute>
                  <HomePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/kondisi-jantung"
              element={
                <ProtectedRoute>
                  <KondisiJantungPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/kondisi-jantung/tambah"
              element={
                <ProtectedRoute>
                  <TambahDataPage />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PredictionProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
