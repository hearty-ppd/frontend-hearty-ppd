import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { usePrediction } from '../context/PredictionContext';
import { useAuth } from '../context/AuthContext';
import { predictionService, userService } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import './TambahDataPage.css';

export const TambahDataPage = () => {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const { addPrediction } = usePrediction();
  const [isLoading, setIsLoading] = useState(false);
  const [currentDateTime, setCurrentDateTime] = useState('');
  const [profileLoading, setProfileLoading] = useState(true);

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm({
    defaultValues: {
      age: '',
      sex: '',
      'chest pain type': '',
      'resting bp s': '',
      cholesterol: '',
      'fasting blood sugar': '',
      'resting ecg': '',
      'max heart rate': '',
      'exercise angina': '',
      oldpeak: '',
      'ST slope': '',
    },
  });

  // Fetch user profile on component mount
  useEffect(() => {
    const loadProfile = async () => {
      setProfileLoading(true);
      try {
        // First, try to use data from AuthContext (from localStorage)
        if (authUser && authUser.age) {
          const genderValue = authUser.gender === 'men' ? '1' : authUser.gender === 'women' ? '0' : '';
          setValue('age', authUser.age || '');
          setValue('sex', genderValue);
          setProfileLoading(false);
          return;
        }

        // If not available in AuthContext, fetch from API
        const response = await userService.getProfile();
        const profile = response.data;
        
        // Convert gender to form value (men = 1, women = 0)
        const genderValue = profile.gender === 'men' ? '1' : profile.gender === 'women' ? '0' : '';
        
        // Set form values
        setValue('age', profile.age || '');
        setValue('sex', genderValue);
      } catch (err) {
        console.error('Failed to fetch profile:', err);
        // Use AuthContext data as fallback
        if (authUser && authUser.age) {
          const genderValue = authUser.gender === 'men' ? '1' : authUser.gender === 'women' ? '0' : '';
          setValue('age', authUser.age || '');
          setValue('sex', genderValue);
        } else {
          toast.error('Gagal memuat profil user. Silakan refresh halaman.');
        }
      } finally {
        setProfileLoading(false);
      }
    };

    loadProfile();
  }, [setValue, authUser]);

  // Set auto-filled date/time
  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    const formatted = `${year}-${month}-${day} ${hours}:${minutes}`;
    setCurrentDateTime(formatted);
  }, []);

  const onSubmit = async (formData) => {
    setIsLoading(true);
    try {
      // Construct the payload with exact backend keys
      const payload = {
        row: {
          age: parseInt(formData.age),
          sex: parseInt(formData.sex),
          'chest pain type': parseInt(formData['chest pain type']),
          'resting bp s': parseInt(formData['resting bp s']),
          cholesterol: parseInt(formData.cholesterol),
          'fasting blood sugar': parseInt(formData['fasting blood sugar']),
          'resting ecg': parseInt(formData['resting ecg']),
          'max heart rate': parseInt(formData['max heart rate']),
          'exercise angina': parseInt(formData['exercise angina']),
          oldpeak: parseFloat(formData.oldpeak),
          'ST slope': parseInt(formData['ST slope']),
        },
      };

      // Send prediction request
      const response = await predictionService.predict(payload);
      const { prediction, probability } = response.data;

      // Add to prediction context
      addPrediction({
        prediction: prediction[0],
        probability: probability[0],
        data: payload.row,
        timestamp: new Date(),
      });

      toast.success('Prediksi berhasil!');
      reset();
      
      // Redirect to kondisi jantung page
      navigate('/app/kondisi-jantung');
    } catch (error) {
      const message = error.response?.data?.msg || 'Prediksi gagal. Coba lagi.';
      toast.error(message);
      console.error('Prediction error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout pageTitle="Tambah Data Jantung">
      <div className="tambah-data-content">
        <div className="form-header">
          <h2>Input Data Kesehatan Jantung</h2>
          <p>Isi semua data di bawah dengan informasi kesehatan Anda yang akurat</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="tambah-form card">
          {/* Auto-filled DateTime */}
          <div className="form-group datetime-group">
            <label>Tanggal & Waktu Pemeriksaan</label>
            <input
              type="text"
              value={currentDateTime}
              disabled
              className="datetime-input"
            />
            <small style={{ color: 'var(--gray)', marginTop: '4px' }}>
              Otomatis terisi dengan waktu saat ini. Tidak dapat diubah.
            </small>
          </div>

          {/* Personal Information */}
          <div className="form-section">
            <h3 className="section-header">Informasi Pribadi</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="age">Umur (Tahun)</label>
                <input
                  id="age"
                  type="number"
                  disabled
                  {...register('age', {
                    required: 'Umur diperlukan',
                    min: { value: 0, message: 'Umur tidak valid' },
                    max: { value: 150, message: 'Umur tidak valid' }
                  })}
                />
                <small style={{ color: 'var(--gray)', marginTop: '4px' }}>
                  Otomatis terisi dari data profil. Tidak dapat diubah.
                </small>
                {errors.age && <span className="error-text">{errors.age.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="sex">Jenis Kelamin</label>
                <select
                  id="sex"
                  disabled
                  {...register('sex', { required: 'Jenis kelamin diperlukan' })}
                >
                  <option value="">Pilih jenis kelamin</option>
                  <option value="1">Laki-laki</option>
                  <option value="0">Perempuan</option>
                </select>
                <small style={{ color: 'var(--gray)', marginTop: '4px' }}>
                  Otomatis terisi dari data profil. Tidak dapat diubah.
                </small>
                {errors.sex && <span className="error-text">{errors.sex.message}</span>}
              </div>
            </div>
          </div>

          {/* Tekanan Darah & Kolesterol */}
          <div className="form-section">
            <h3 className="section-header">Data Kesehatan Kardiovaskular</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="resting_bp_s">Tekanan Darah (mmHg)</label>
                <p className='mbottom'>Angka tekanan darah</p>
                <input
                  id="resting_bp_s"
                  type="number"
                  placeholder="Contoh: 120"
                  min="0"
                  {...register('resting bp s', {
                    required: 'Tekanan darah diperlukan',
                    min: { value: 0, message: 'Nilai tidak valid' }
                  })}
                />
                {errors['resting bp s'] && <span className="error-text">{errors['resting bp s'].message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="cholesterol">Kolesterol (mg/dL)</label>
                <p className='mbottom'>Jumlah kolesterol dalam darah</p>
                <input
                  id="cholesterol"
                  type="number"
                  placeholder="Contoh: 200"
                  min="0"
                  {...register('cholesterol', {
                    required: 'Kolesterol diperlukan',
                    min: { value: 0, message: 'Nilai tidak valid' }
                  })}
                />
                {errors.cholesterol && <span className="error-text">{errors.cholesterol.message}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="max_heart_rate">Max Heart Rate (bpm)</label>
                <p className='mbottom'>Detak jantung tertinggi saat beraktivitas</p>
                <input
                  id="max_heart_rate"
                  type="number"
                  placeholder="Contoh: 130"
                  min="0"
                  {...register('max heart rate', {
                    required: 'Max heart rate diperlukan',
                    min: { value: 0, message: 'Nilai tidak valid' }
                  })}
                />
                {errors['max heart rate'] && <span className="error-text">{errors['max heart rate'].message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="oldpeak">Oldpeak</label>
                <p className='mbottom'>Indikator perubahan gelombang EKG istrahat dan beraktivitas</p>
                <input
                  id="oldpeak"
                  type="number"
                  placeholder="Contoh: 1.5"
                  step="0.1"
                  min="0"
                  {...register('oldpeak', {
                    required: 'Oldpeak diperlukan',
                    min: { value: 0, message: 'Nilai tidak valid' }
                  })}
                />
                {errors.oldpeak && <span className="error-text">{errors.oldpeak.message}</span>}
              </div>
            </div>
          </div>

          {/* Chest Pain & Angina */}
          <div className="form-section">
            <h3 className="section-header">Gejala Nyeri & Angina</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="chest_pain">Jenis Nyeri Dada</label>
                <p className='mbottom'>Tipe nyeri dada yang dirasakan</p>
                <select
                  id="chest_pain"
                  {...register('chest pain type', { required: 'Jenis nyeri dada diperlukan' })}
                >
                  <option value="">Pilih jenis nyeri dada</option>
                  <option value="1">Typical Angina</option>
                  <option value="2">Atypical Angina</option>
                  <option value="3">Non-anginal Pain</option>
                  <option value="4">Asymptomatic</option>
                </select>
                {errors['chest pain type'] && <span className="error-text">{errors['chest pain type'].message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="exercise_angina">Exercise Angina</label>
                <p className='mbottom'>Apakah nyeri dada muncul saat beraktivitas berat</p>
                <select
                  id="exercise_angina"
                  {...register('exercise angina', { required: 'Exercise angina diperlukan' })}
                >
                  <option value="">Pilih</option>
                  <option value="0">Tidak</option>
                  <option value="1">Ya</option>
                </select>
                {errors['exercise angina'] && <span className="error-text">{errors['exercise angina'].message}</span>}
              </div>
            </div>
          </div>

          {/* Additional Tests */}
          <div className="form-section">
            <h3 className="section-header">Data Pemeriksaan Tambahan</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="fasting_blood">Fasting Blood Sugar (mg/dL)</label>
                <p className='mbottom'>Kadar gula darah setelah tidak makan/minum</p>
                <select
                  id="fasting_blood"
                  {...register('fasting blood sugar', { required: 'Fasting blood sugar diperlukan' })}
                >
                  <option value="">Pilih hasil Fasting Blood Sugar</option>
                  <option value="0">≤ 120 mg/dL</option>
                  <option value="1">&gt; 120 mg/dL</option>
                </select>
                {errors['fasting blood sugar'] && <span className="error-text">{errors['fasting blood sugar'].message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="resting_ecg">Resting ECG</label>
                <p className='mbottom'>Hasil rekaman jantung saat istirahat</p>
                <select
                  id="resting_ecg"
                  {...register('resting ecg', { required: 'Resting ECG diperlukan' })}
                >
                  <option value="">Pilih hasil ECG</option>
                  <option value="0">Normal</option>
                  <option value="1">ST-T Abnormality</option>
                  <option value="2">LV Hypertrophy</option>
                </select>
                {errors['resting ecg'] && <span className="error-text">{errors['resting ecg'].message}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="st_slope">ST Slope</label>
                <p className='mbottom'>Bentuk garis EKG setelah aktivitas</p>
                <select
                  id="st_slope"
                  {...register('ST slope', { required: 'ST slope diperlukan' })}
                >
                  <option value="">Pilih ST slope</option>
                  <option value="1">Upsloping</option>
                  <option value="2">Flat</option>
                  <option value="3">Downsloping</option>
                </select>
                {errors['ST slope'] && <span className="error-text">{errors['ST slope'].message}</span>}
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="submit"
              className="btn-primary"
              disabled={isLoading}
            >
              {isLoading ? 'Sedang Memproses...' : 'Lakukan Prediksi'}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate('/app/kondisi-jantung')}
              disabled={isLoading}
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};
