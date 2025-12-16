import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LandingPage.css';

export const LandingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [navActive, setNavActive] = useState(false);

  const handleStartPrediction = () => {
    if (isAuthenticated) {
      navigate('/app/home');
    } else {
      navigate('/login');
    }
  };

  const scrollToSection = (id) => {
    setNavActive(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="landing-page">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="container navbar-container">
          <div className="navbar-brand">
            <img src="/logo_hearty.png" alt="Hearty Logo" className="logo-img" />
          </div>

          <button 
            className={`hamburger ${navActive ? 'active' : ''}`}
            onClick={() => setNavActive(!navActive)}
            aria-label="Toggle navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`navbar-menu ${navActive ? 'active' : ''}`}>
            <li>
              <a href="#" onClick={(e) => {
                e.preventDefault();
                scrollToSection('hero');
              }}>
                Beranda
              </a>
            </li>
            <li>
              <a href="#" onClick={(e) => {
                e.preventDefault();
                scrollToSection('cara-kerja');
              }}>
                Cara Kerja
              </a>
            </li>
            <li>
              <a href="#" onClick={(e) => {
                e.preventDefault();
                scrollToSection('manfaat');
              }}>
                Manfaat
              </a>
            </li>
            {isAuthenticated ? (
              <>
                <li>
                  <Link to="/app/home" className="nav-dashboard">
                    Dashboard
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" className="nav-login">
                    Masuk
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="nav-register">
                    Daftar
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Jaga Kesehatan <span className="highlight">Jantungmu</span> Sekarang
              </h1>
              <p className="hero-subtitle">
                Prediksi risiko penyakit jantung dengan teknologi AI terdepan. Dapatkan hasil akurat dalam hitungan detik dan konsultasikan dengan dokter Anda.
              </p>
              <div className="hero-buttons">
                <button className="btn-primary btn-large" onClick={handleStartPrediction}>
                  Mulai Sekarang
                </button>
                <button 
                  className="btn-secondary btn-large"
                  onClick={() => scrollToSection('cara-kerja')}
                >
                  Pelajari Lebih Lanjut
                </button>
              </div>
              <p className="hero-trust">Akurat hingga 95%</p>
            </div>
            <div className="hero-visual">
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <h3 className="stat-number">95%</h3>
              <p className="stat-label">Akurasi Prediksi</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">&lt;5s</h3>
              <p className="stat-label">Hasil Instan</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">24/7</h3>
              <p className="stat-label">Akses Gratis</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cara Kerjanya Section */}
      <section id="cara-kerja" className="cara-kerja-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">5 Langkah Mudah</h2>
            <p className="section-subtitle">Prosesnya cepat, aman, dan mudah dipahami</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Daftar</h3>
              <p>Buat akun dengan data diri Anda yang lengkap. Hanya perlu 2 menit.</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Login</h3>
              <p>Masuk ke akun Anda dengan username dan password yang aman.</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Isi Data</h3>
              <p>Input data kesehatan jantung Anda dengan form yang user-friendly.</p>
            </div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3>Analisis</h3>
              <p>AI kami menganalisis data Anda dengan akurasi tinggi.</p>
            </div>
            <div className="step-card">
              <div className="step-number">5</div>
              <h3>Hasil</h3>
              <p>Dapatkan hasil prediksi dengan probabilitas yang akurat.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Manfaat Section */}
      <section id="manfaat" className="benefits-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Mengapa Memilih Hearty?</h2>
            <p className="section-subtitle">Fitur unggulan yang dirancang untuk kesehatan Anda</p>
          </div>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🎯</div>
              <h3>Akurasi Tinggi</h3>
              <p>Teknologi machine learning terbaru dengan akurasi hingga 95%</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">⚡</div>
              <h3>Hasil Instan</h3>
              <p>Dapatkan hasil prediksi dalam waktu kurang dari 5 detik</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">👨‍⚕️</div>
              <h3>Konsultasi Dokter</h3>
              <p>Hasil dapat dibawa untuk konsultasi lebih lanjut dengan dokter</p>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="disclaimer-section">
        <div className="container">
          <div className="disclaimer-card">
            <div className="disclaimer-header">
              {/* Ikon Alert SVG Professional */}
              <svg className="disclaimer-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <h3>Pemberitahuan & Penafian Medis</h3>
            </div>
            
            <p className="disclaimer-main-text">
              Platform Hearty dikembangkan menggunakan teknologi Kecerdasan Buatan (AI) untuk tujuan skrining awal dan edukasi. 
              <strong>Hasil prediksi sistem ini BUKAN diagnosis medis resmi.</strong>
            </p>

            <div className="disclaimer-grid">
              <div className="disclaimer-item">
                <div className="dot-indicator"></div>
                <p>Hasil analisis hanyalah estimasi statistik berdasarkan data yang Anda masukkan.</p>
              </div>
              <div className="disclaimer-item">
                <div className="dot-indicator"></div>
                <p>Hearty tidak menggantikan peran dokter, diagnosis klinis, atau pengujian laboratorium.</p>
              </div>
              <div className="disclaimer-item">
                <div className="dot-indicator"></div>
                <p>Jika hasil menunjukkan risiko tinggi, segera jadwalkan konsultasi dengan kardiolog.</p>
              </div>
              <div className="disclaimer-item">
                <div className="dot-indicator"></div>
                <p>Pengembang tidak bertanggung jawab atas keputusan medis mandiri yang diambil pengguna.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Siap Menjaga Kesehatan Jantungmu?</h2>
          <p className="cta-subtitle">Prediksi risiko Anda sekarang dan dapatkan hasil dalam 5 detik</p>
          <button className="btn-primary btn-large" onClick={handleStartPrediction}>
            Mulai Sekarang - Gratis!
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container footer-content">
          <div className="footer-section">
            <h4>Hearty</h4>
            <p>Prediksi risiko penyakit jantung dengan teknologi AI terdepan.</p>
          </div>
          <div className="footer-section">
            <h4>Menu</h4>
            <ul>
              <li><a href="#cara-kerja" onClick={(e) => { e.preventDefault(); scrollToSection('cara-kerja'); }}>Cara Kerja</a></li>
              <li><a href="#manfaat" onClick={(e) => { e.preventDefault(); scrollToSection('manfaat'); }}>Manfaat</a></li>
              <li><a href="#privasi" onClick={(e) => { e.preventDefault(); scrollToSection('privasi'); }}>Privasi</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Akun</h4>
            <ul>
              <li><Link to="/login">Masuk</Link></li>
              <li><Link to="/register">Daftar</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Hubungi Kami</h4>
            <ul>
              <li>Email: info@hearty.app</li>
              <li>Support: 24/7 Available</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Hearty - Prediksi Risiko Penyakit Jantung. Semua hak dilindungi.</p>
        </div>
      </footer>
    </div>
  );
};
