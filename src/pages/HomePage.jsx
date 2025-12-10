import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userService, predictionService } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import toast from 'react-hot-toast';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import './HomePage.css';

export const HomePage = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Custom Tooltip untuk chart
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          backgroundColor: 'white',
          border: '2px solid var(--primary)',
          borderRadius: '8px',
          padding: '10px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <p style={{ margin: '0 0 5px 0', color: 'var(--dark)', fontWeight: 'bold' }}>
            {payload[0].payload.date}
          </p>
          {payload.map((entry, index) => (
            <p key={index} style={{ margin: '3px 0', color: entry.color, fontSize: '0.9rem' }}>
              {entry.name}: <strong>{entry.value}</strong>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  useEffect(() => {
    fetchDashboardData();
    fetchChartData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await userService.getDashboard();
      setDashboardData(response.data);
    } catch (err) {
      const message = err.response?.data?.msg || 'Gagal memuat data dashboard';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const fetchChartData = async () => {
    try {
      const response = await userService.getHistory();
      const historyList = response.data.history || [];
      
      // Transform data dari history untuk chart
      const transformedData = historyList
        .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
        .map((item) => ({
          date: new Date(item.created_at).toLocaleDateString('id-ID', {
            month: 'short',
            day: 'numeric',
          }),
          timestamp: new Date(item.created_at).getTime(),
          kolesterol: item.input_json.cholesterol,
          tekananDarah: item.input_json['resting bp s'],
          heartRate: item.input_json['max heart rate'],
        }));
      
      setChartData(transformedData);
    } catch (err) {
      // Silent fail untuk chart data - fallback ke latest prediction
      console.log('Gagal memuat data history untuk chart, fallback ke latest');
      try {
        const response = await userService.getDashboard();
        const latest = response.data.latest_prediction;
        const transformedData = latest ? [
          {
            date: new Date(latest.created_at).toLocaleDateString('id-ID', {
              month: 'short',
              day: 'numeric',
            }),
            timestamp: new Date(latest.created_at).getTime(),
            kolesterol: latest.input_json.cholesterol,
            tekananDarah: latest.input_json['resting bp s'],
            heartRate: latest.input_json['max heart rate'],
          }
        ] : [];
        setChartData(transformedData);
      } catch (fallbackErr) {
        console.log('Gagal memuat data grafik');
      }
    }
  };

  const getHealthStatus = (prediction) => {
    return prediction === 0 ? 'Tidak Berisiko' : 'Berisiko';
  };

  const getStatusColor = (prediction) => {
    return prediction === 0 ? '#4caf50' : '#d32f2f';
  };

  const getStatusLabel = (prediction) => {
    return prediction === 0 ? 'Sehat' : 'Berisiko Tinggi';
  };

  const isPredictionTodayExists = () => {
    if (!dashboardData?.latest_prediction) return false;
    
    const latestDate = new Date(dashboardData.latest_prediction.created_at);
    const today = new Date();
    
    return (
      latestDate.getFullYear() === today.getFullYear() &&
      latestDate.getMonth() === today.getMonth() &&
      latestDate.getDate() === today.getDate()
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderDetailMetrics = () => {
    if (!dashboardData?.latest_prediction) {
      return (
        <div style={{
          gridColumn: '1 / -1',
          textAlign: 'center',
          padding: '40px',
          backgroundColor: '#f5f5f5',
          borderRadius: '12px',
        }}>
          <p style={{ color: 'var(--gray)', fontSize: '1rem', marginBottom: '10px' }}>
            Belum ada data prediksi
          </p>
          <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>
            Lakukan prediksi kesehatan jantung Anda terlebih dahulu untuk melihat hasil analisis
          </p>
        </div>
      );
    }

    const input = dashboardData.latest_prediction.input_json;
    const detailCards = [
      { title: 'Kolesterol', value: input.cholesterol, unit: 'mg/dL' },
      { title: 'Tekanan Darah', value: input['resting bp s'], unit: 'mmHg' },
      { title: 'Heart Rate Maksimal', value: input['max heart rate'], unit: 'bpm' },
      { title: 'Oldpeak', value: input.oldpeak, unit: '' },
      { title: 'ST Slope', value: input['ST slope'], unit: '' },
    ];

    return detailCards.map((card, index) => (
      <div key={index} className="detail-metric-card card">
        <div className="metric-label">{card.title}</div>
        <div className="metric-value">
          {card.value}
          {card.unit && <span className="metric-unit">{card.unit}</span>}
        </div>
      </div>
    ));
  };

  if (loading) {
    return (
      <DashboardLayout pageTitle="Home">
        <div className="home-content">
          <div style={{ textAlign: 'center', padding: '50px', color: 'var(--gray)' }}>
            Memuat data dashboard...
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout pageTitle="Home">
      <div className="home-content">
        {/* CTA Card - Ajakan Prediksi (Hanya tampil jika belum ada prediksi hari ini) */}
        {!isPredictionTodayExists() && (
          <div className="cta-card card">
            <div className="cta-card-content">
              <div className="cta-icon">❤️</div>
              <div className="cta-text">
                <h2>Periksa Kesehatan Jantung Anda</h2>
                <p>Lakukan prediksi kesehatan jantung Anda sekarang untuk mengetahui status kesehatan jantung Anda secara akurat.</p>
              </div>
              <button 
                className="btn-primary cta-btn" 
                onClick={() => navigate('/app/kondisi-jantung/tambah')}
              >
                Mulai Prediksi →
              </button>
            </div>
          </div>
        )}

        {/* Summary Cards Grid - PALING ATAS */}
        <div className="summary-cards-grid">
          {/* Total Predictions */}
          <div className="card summary-card">
            <h3>Total Analisis</h3>
            <div className="summary-card-content">
              <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '10px' }}>
                {dashboardData?.total_predictions || 0}
              </div>
              <p style={{ color: 'var(--gray)', fontSize: '0.9rem', margin: '0' }}>
                Jumlah analisis kesehatan yang telah dilakukan
              </p>
            </div>
          </div>

          {/* Status Card */}
          <div className="card summary-card">
            <h3>Status Terkini</h3>
            <div className="summary-card-content">
              {dashboardData?.latest_prediction ? (
                <div style={{ textAlign: 'center' }}>
                  <div
                    className="status-badge"
                    style={{
                      backgroundColor: getStatusColor(dashboardData.latest_prediction.output_json.prediction[0]),
                    }}
                  >
                    {getHealthStatus(dashboardData.latest_prediction.output_json.prediction[0])}
                  </div>
                  <p style={{ marginTop: '12px', fontSize: '0.8rem', color: 'var(--gray)', fontStyle: 'italic' }}>
                    <strong>Waktu prediksi:</strong>
                    <br />
                    {formatDate(dashboardData.latest_prediction.created_at)}
                  </p>
                </div>
              ) : (
                <p style={{ color: 'var(--gray)', textAlign: 'center' }}>
                  Status kesehatan akan ditampilkan setelah prediksi pertama
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Detail Metrics Cards Grid - DI TENGAH */}
        <div className="detail-metrics-grid">
          {renderDetailMetrics()}
        </div>

        {/* Graph Section - PALING BAWAH */}
        {!dashboardData?.latest_prediction || chartData.length === 0 ? (
          <div className="graph-section card">
            <h3> Analisis Kesehatan Jantung</h3>
            <div style={{
              padding: '40px',
              textAlign: 'center',
              backgroundColor: '#f5f5f5',
              borderRadius: '8px',
            }}>
              <p style={{ color: 'var(--gray)', marginBottom: '15px' }}>
                Mulai dari sekarang, lakukan prediksi kesehatan jantung Anda!
              </p>
              <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>
                Data analisis dan grafik akan ditampilkan setelah Anda melakukan prediksi pertama
              </p>
            </div>
          </div>
        ) : (
          <div className="graph-section card">
            <h3>Tren Kesehatan Jantung (Kolesterol, Tekanan Darah, Heart Rate)</h3>
            <div style={{ padding: '20px' }}>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis 
                    dataKey="date" 
                    stroke="var(--gray)"
                    style={{ fontSize: '0.85rem' }}
                  />
                  <YAxis stroke="var(--gray)" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="kolesterol" 
                    stroke="#fe7771" 
                    strokeWidth={2}
                    dot={{ fill: '#fe7771', r: 4 }}
                    activeDot={{ r: 6 }}
                    name="Kolesterol (mg/dL)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="tekananDarah" 
                    stroke="#e18280" 
                    strokeWidth={2}
                    dot={{ fill: '#e18280', r: 4 }}
                    activeDot={{ r: 6 }}
                    name="Tekanan Darah (mmHg)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="heartRate" 
                    stroke="#d4a5a4" 
                    strokeWidth={2}
                    dot={{ fill: '#d4a5a4', r: 4 }}
                    activeDot={{ r: 6 }}
                    name="Heart Rate Max (bpm)"
                  />
                </LineChart>
              </ResponsiveContainer>
              <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#f5f5f5',
                borderRadius: '8px',
                fontSize: '0.9rem',
                color: 'var(--gray)',
              }}>
                <p style={{ margin: '0' }}>
                  📌 <strong>Catatan:</strong> Grafik menampilkan tren nilai kesehatan Anda berdasarkan prediksi-prediksi sebelumnya. 
                  Monitor nilai-nilai ini untuk menjaga kesehatan jantung Anda tetap optimal.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
