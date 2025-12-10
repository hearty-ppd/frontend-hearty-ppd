import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { authService } from '../services/api';
import './AuthPages.css';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors }, isSubmitting } = useForm();
  const [apiError, setApiError] = useState('');
  const password = watch('password');

  const onSubmit = async (data) => {
    setApiError('');
    
    // Remove confirmPassword before sending to API
    const { confirmPassword, ...apiData } = data;
    
    try {
      await authService.register(apiData);
      
      // Simpan user data ke localStorage untuk digunakan saat login
      const userData = {
        username: data.username,
        full_name: data.full_name,
        date_of_birth: data.date_of_birth,
        blood_type: data.blood_type,
        gender: data.gender,
      };
      localStorage.setItem('user', JSON.stringify(userData));
      
      toast.success('Registrasi berhasil! Silakan login.');
      navigate('/login');
    } catch (error) {
      const message = error.response?.data?.msg || 'Registrasi gagal. Coba lagi.';
      setApiError(message);
      toast.error(message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card auth-card-large">
        <div className="auth-header">
          <img src="/logo_hearty.png" alt="Hearty" className="auth-logo-img" />
          <h2>Daftar Akun Baru</h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          {apiError && <div className="error-banner">{apiError}</div>}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="Pilih username Anda"
                {...register('username', {
                  required: 'Username diperlukan',
                  minLength: { value: 3, message: 'Username minimal 3 karakter' }
                })}
              />
              {errors.username && <span className="error-text">{errors.username.message}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="full_name">Nama Lengkap</label>
              <input
                id="full_name"
                type="text"
                placeholder="Masukkan nama lengkap Anda"
                {...register('full_name', {
                  required: 'Nama lengkap diperlukan',
                  minLength: { value: 3, message: 'Nama minimal 3 karakter' }
                })}
              />
              {errors.full_name && <span className="error-text">{errors.full_name.message}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Buat password yang kuat"
                {...register('password', {
                  required: 'Password diperlukan',
                  minLength: { value: 6, message: 'Password minimal 6 karakter' }
                })}
              />
              {errors.password && <span className="error-text">{errors.password.message}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Konfirmasi Password</label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Ulangi password Anda"
                {...register('confirmPassword', {
                  required: 'Konfirmasi password diperlukan',
                  validate: (value) => value === password || 'Password tidak cocok'
                })}
              />
              {errors.confirmPassword && <span className="error-text">{errors.confirmPassword.message}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date_of_birth">Tanggal Lahir</label>
              <input
                id="date_of_birth"
                type="date"
                {...register('date_of_birth', {
                  required: 'Tanggal lahir diperlukan'
                })}
              />
              {errors.date_of_birth && <span className="error-text">{errors.date_of_birth.message}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="blood_type">Golongan Darah</label>
              <select
                id="blood_type"
                {...register('blood_type', {
                  required: 'Golongan darah diperlukan'
                })}
              >
                <option value="">Pilih golongan darah</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="AB">AB</option>
                <option value="O">O</option>
              </select>
              {errors.blood_type && <span className="error-text">{errors.blood_type.message}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="gender">Jenis Kelamin</label>
            <select
              id="gender"
              {...register('gender', {
                required: 'Jenis kelamin diperlukan'
              })}
            >
              <option value="">Pilih jenis kelamin</option>
              <option value="men">Laki-laki</option>
              <option value="women">Perempuan</option>
            </select>
            {errors.gender && <span className="error-text">{errors.gender.message}</span>}
          </div>

          <button
            type="submit"
            className="btn-primary btn-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sedang Mendaftar...' : 'Daftar'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Sudah punya akun?{' '}
            <Link to="/login" className="auth-link">
              Login di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
