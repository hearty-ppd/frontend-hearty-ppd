import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { authService, userService } from '../services/api';
import './AuthPages.css';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { register, handleSubmit, formState: { errors }, isSubmitting } = useForm();
  const [apiError, setApiError] = useState('');

  const onSubmit = async (data) => {
    setApiError('');
    try {
      const response = await authService.login(data);
      const { access_token, token_type } = response.data;
      
      // Simpan token dulu ke localStorage agar API call berikutnya bisa pakai token
      localStorage.setItem('access_token', access_token);
      
      // Ambil user data dari localStorage (disimpan saat registrasi)
      const savedUser = localStorage.getItem('user');
      let userData = savedUser ? JSON.parse(savedUser) : { username: data.username };
      
      login(access_token, userData);
      toast.success('Login berhasil!');
      navigate('/app/home');
    } catch (error) {
      const message = error.response?.data?.msg || 'Login gagal. Periksa username dan password.';
      setApiError(message);
      toast.error(message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <img src="/logo_hearty.png" alt="Hearty" className="auth-logo-img" />
          <h2>Masuk ke Akun Anda</h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          {apiError && <div className="error-banner">{apiError}</div>}

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Masukkan username Anda"
              {...register('username', {
                required: 'Username diperlukan',
                minLength: { value: 3, message: 'Username minimal 3 karakter' }
              })}
            />
            {errors.username && <span className="error-text">{errors.username.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Masukkan password Anda"
              {...register('password', {
                required: 'Password diperlukan',
                minLength: { value: 6, message: 'Password minimal 6 karakter' }
              })}
            />
            {errors.password && <span className="error-text">{errors.password.message}</span>}
          </div>

          <button
            type="submit"
            className="btn-primary btn-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sedang Login...' : 'Login'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Belum punya akun?{' '}
            <Link to="/register" className="auth-link">
              Daftar di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
