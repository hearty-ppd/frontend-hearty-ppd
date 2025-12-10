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
            <li>
              <a href="#" onClick={(e) => {
                e.preventDefault();
                scrollToSection('privasi');
              }}>
                Privasi
              </a>
            </li>
            <li>
              <a href="#" onClick={(e) => {
                e.preventDefault();
                scrollToSection('faq');
              }}>
                FAQ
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
                  🚀 Mulai Sekarang
                </button>
                <button 
                  className="btn-secondary btn-large"
                  onClick={() => scrollToSection('cara-kerja')}
                >
                  📚 Pelajari Lebih Lanjut
                </button>
              </div>
              <p className="hero-trust">✨ Dipercaya oleh ribuan pengguna • Akurat hingga 95%</p>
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
              <h3 className="stat-number">&lt;2s</h3>
              <p className="stat-label">Hasil Instan</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">10K+</h3>
              <p className="stat-label">Pengguna Aktif</p>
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
              <h3>📝 Daftar</h3>
              <p>Buat akun dengan data diri Anda yang lengkap. Hanya perlu 2 menit.</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>🔐 Login</h3>
              <p>Masuk ke akun Anda dengan username dan password yang aman.</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>💪 Isi Data</h3>
              <p>Input data kesehatan jantung Anda dengan form yang user-friendly.</p>
            </div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3>🤖 Analisis</h3>
              <p>AI kami menganalisis data Anda dengan akurasi tinggi.</p>
            </div>
            <div className="step-card">
              <div className="step-number">5</div>
              <h3>📊 Hasil</h3>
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
              <p>Dapatkan hasil prediksi dalam waktu kurang dari 2 detik</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🔒</div>
              <h3>Privasi Terjamin</h3>
              <p>Data Anda dienkripsi dan hanya digunakan untuk prediksi</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">�</div>
              <h3>Akses Dimana Saja</h3>
              <p>Responsif di semua perangkat - desktop, tablet, dan mobile</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">�</div>
              <h3>Mudah Digunakan</h3>
              <p>Interface yang intuitif dan user-friendly untuk semua usia</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">👨‍⚕️</div>
              <h3>Konsultasi Dokter</h3>
              <p>Hasil dapat dibawa untuk konsultasi lebih lanjut dengan dokter</p>
            </div>
          </div>
        </div>
      </section>

      {/* Privasi Section */}
      <section id="privasi" className="privacy-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Privasi & Keamanan</h2>
            <p className="section-subtitle">Komitmen kami terhadap data Anda</p>
          </div>
          <div className="privacy-content">
            <div className="privacy-card">
              <h3>🔐 Data Anda Aman</h3>
              <ul className="privacy-list">
                <li>✅ Enkripsi SSL/TLS untuk semua komunikasi</li>
                <li>✅ Data tidak disimpan untuk keperluan lain</li>
                <li>✅ Hanya digunakan untuk prediksi kesehatan Anda</li>
                <li>✅ Sesuai dengan standar privasi internasional</li>
                <li>✅ Tidak dibagikan kepada pihak ketiga</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Pertanyaan Umum</h2>
            <p className="section-subtitle">Jawaban untuk pertanyaan Anda</p>
          </div>
          <div className="faq-grid">
            <div className="faq-card">
              <h4>❓ Apakah Hearty menggantikan dokter?</h4>
              <p>Tidak. Hearty adalah alat bantu prediksi saja. Selalu konsultasikan hasil dengan dokter profesional untuk diagnosis lengkap.</p>
            </div>
            <div className="faq-card">
              <h4>❓ Berapa akurasi Hearty?</h4>
              <p>Hearty memiliki akurasi hingga 95% berdasarkan dataset medis yang telah teruji secara klinis.</p>
            </div>
            <div className="faq-card">
              <h4>❓ Apakah data saya aman?</h4>
              <p>Ya. Semua data dienkripsi dan hanya digunakan untuk prediksi. Kami tidak menyimpan atau membagikan data Anda.</p>
            </div>
            <div className="faq-card">
              <h4>❓ Berapa biaya penggunaan Hearty?</h4>
              <p>Gratis! Anda dapat melakukan prediksi sebanyak yang Anda inginkan tanpa biaya apapun.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="disclaimer-section">
        <div className="container">
          <div className="disclaimer-content">
            <h3>⚠️ Penting: Disclaimer Kesehatan</h3>
            <p>
              <strong>Hearty adalah alat prediksi berbasis AI dan BUKAN pengganti konsultasi medis profesional.</strong>
            </p>
            <ul className="disclaimer-list">
              <li>Hasil prediksi adalah estimasi berdasarkan data yang Anda inputkan</li>
              <li>Jika hasil menunjukkan "Berisiko", segera konsultasikan dengan tenaga medis profesional</li>
              <li>Selalu diskusikan hasil prediksi dengan dokter sebelum mengambil keputusan kesehatan</li>
              <li>Kami tidak bertanggung jawab atas keputusan medis yang diambil berdasarkan hasil prediksi</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Siap Menjaga Kesehatan Jantungmu?</h2>
          <p className="cta-subtitle">Prediksi risiko Anda sekarang dan dapatkan hasil dalam 2 menit</p>
          <button className="btn-primary btn-large" onClick={handleStartPrediction}>
            🚀 Mulai Sekarang - Gratis!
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
              <li><a href="#faq" onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}>FAQ</a></li>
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
              <li>📧 Email: info@hearty.app</li>
              <li>📱 Support: 24/7 Available</li>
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
