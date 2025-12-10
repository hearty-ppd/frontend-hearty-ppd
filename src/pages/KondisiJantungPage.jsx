import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userService } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import toast from 'react-hot-toast';
import './KondisiJantungPage.css';

export const KondisiJantungPage = () => {
  const navigate = useNavigate();
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchPredictionHistory(currentPage);
  }, [currentPage]);

  const fetchPredictionHistory = async (page = 1) => {
    setLoading(true);
    try {
      const response = await userService.getHistory(page);
      setHistoryData(response.data.history || []);
      setTotalPages(response.data.total_pages || 1);
    } catch (err) {
      console.error('Error fetching history:', err);
      
      // Fallback ke getDashboard jika getHistory gagal
      try {
        const dashboardResponse = await userService.getDashboard();
        if (dashboardResponse.data.latest_prediction) {
          setHistoryData([dashboardResponse.data.latest_prediction]);
          setTotalPages(1);
        } else {
          const message = err.response?.data?.msg || err.message || 'Gagal memuat riwayat prediksi';
          toast.error(message);
        }
      } catch (fallbackErr) {
        const message = fallbackErr.response?.data?.msg || fallbackErr.message || 'Gagal memuat riwayat prediksi';
        toast.error(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleTambahData = () => {
    navigate('/app/kondisi-jantung/tambah');
  };

  const getPredictionBadge = (prediction) => {
    return prediction === 0 ? 'Tidak Berisiko' : 'Berisiko';
  };

  const getPredictionColor = (prediction) => {
    return prediction === 0 ? '#4caf50' : '#d32f2f';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <DashboardLayout pageTitle="Kondisi Jantung">
        <div className="kondisi-jantung-content">
          <div style={{ textAlign: 'center', padding: '50px', color: 'var(--gray)' }}>
            Memuat riwayat prediksi...
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout pageTitle="Kondisi Jantung">
      <div className="kondisi-jantung-content">
        <div className="kondisi-header">
          <button className="btn-primary" onClick={handleTambahData}>
            + Tambah Data Jantung
          </button>
          <h2>Riwayat Prediksi</h2>
        </div>

        {historyData.length === 0 ? (
          <div className="empty-state card">
            <div className="empty-state-icon">❤️</div>
            <h3>Belum Ada Data Prediksi</h3>
            <p>Mulai dengan menambahkan data kesehatan jantung Anda untuk melihat riwayat prediksi.</p>
            <button className="btn-primary" onClick={handleTambahData}>
              Tambah Data Pertama Anda
            </button>
          </div>
        ) : (
          <>
            <div className="table-container card">
              <table className="riwayat-table">
                <thead>
                  <tr>
                    <th>Tanggal</th>
                    <th>Tekanan Darah</th>
                    <th>Kolesterol</th>
                    <th>Oldpeak</th>
                    <th>Max Heart Rate</th>
                    <th>Angina</th>
                    <th>Hasil Prediksi</th>
                  </tr>
                </thead>
                <tbody>
                  {historyData.map((prediction) => {
                    const input = prediction.input_json;
                    const output = prediction.output_json;
                    return (
                      <tr key={prediction.id}>
                        <td>{formatDate(prediction.created_at)}</td>
                        <td>{input['resting bp s']} mmHg</td>
                        <td>{input.cholesterol} mg/dL</td>
                        <td>{input.oldpeak}</td>
                        <td>{input['max heart rate']}</td>
                        <td>{input['exercise angina'] === 1 ? 'Ya' : 'Tidak'}</td>
                        <td>
                          <span
                            className="prediction-badge"
                            style={{ backgroundColor: getPredictionColor(output.prediction[0]) }}
                          >
                            {getPredictionBadge(output.prediction[0])}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="btn-secondary"
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  ← Sebelumnya
                </button>
                <span className="page-info">
                  Halaman {currentPage} dari {totalPages}
                </span>
                <button
                  className="btn-secondary"
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  Selanjutnya →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
};
