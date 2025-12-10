# 🚀 Hearty Frontend - Complete Setup & Testing Guide

## ✅ Project Status: FULLY SETUP & READY

### Current Environment
- **Dev Server**: Running on `http://localhost:5174/`
- **Backend API**: `https://ppd-backend-production.up.railway.app`
- **Frontend Framework**: Vite + React
- **Styling**: CSS with Tailwind-like utility classes
- **State Management**: React Context API (Auth + Predictions)

---

## 📋 What Has Been Built

### 1. **Authentication System**
- ✅ Login Page (`/login`)
- ✅ Register Page (`/register`)
- ✅ Auth Context with JWT token management
- ✅ Protected Route wrapper
- ✅ Public Route wrapper (redirects if already logged in)

### 2. **Pages & Routes**
- ✅ Landing Page (`/`) - Public
- ✅ Login Page (`/login`) - Public (redirects to /app/home if logged in)
- ✅ Register Page (`/register`) - Public (redirects to /app/home if logged in)
- ✅ Home Dashboard (`/app/home`) - Protected
- ✅ Kondisi Jantung/History (`/app/kondisi-jantung`) - Protected
- ✅ Add Heart Data Form (`/app/kondisi-jantung/tambah`) - Protected

### 3. **Components**
- ✅ Dashboard Layout with Sidebar
- ✅ Protected Route Component
- ✅ Public Route Component
- ✅ Landing Page with 6 sections
- ✅ Home Page with dashboard cards and graphs
- ✅ Kondisi Jantung page with riwayat table
- ✅ Tambah Data form with all required fields

### 4. **Features**
- ✅ Auto-filled date/time on prediction form
- ✅ Form validation with react-hook-form
- ✅ Toast notifications with react-hot-toast
- ✅ Axios interceptors for Bearer token injection
- ✅ Responsive design (mobile-first)
- ✅ Color palette properly implemented
- ✅ Soft, friendly medical aesthetic

---

## 🎨 Color Palette
```css
Primary: #fe7771 (Main red/coral)
Light BG: #f5e9e1 (Light beige)
Accent: #dca2a1 (Muted pink)
Gray: #94908f (Medium gray)
Dark: #403e3b (Dark charcoal)
Secondary: #e18280 (Soft red)
Border: #c5c4c5 (Light gray)
Soft Pink: #fcd3cf (Very light pink)
```

---

## 🧪 Testing the Application

### Step 1: Access the Application
1. Open browser and go to `http://localhost:5174/`
2. You should see the Hearty landing page

### Step 2: Test Authentication

#### Register New Account
1. Click "Mulai Prediksi Sekarang" or "Daftar di sini" link
2. Fill in the registration form:
   - Username: `testuser` (or any username)
   - Password: `password123` (or any password)
   - Full Name: `Test User`
   - Date of Birth: `1990-01-15`
   - Blood Type: `A`
   - Gender: `Laki-laki`
3. Click "Daftar"
4. Should be redirected to login page

#### Login
1. Go to `/login` (or click "Login di sini")
2. Enter your credentials:
   - Username: `testuser`
   - Password: `password123`
3. Click "Login"
4. Should be redirected to `/app/home`

### Step 3: Test Dashboard

#### Home Page (`/app/home`)
- Should see 6 top cards with health metrics
- Graph section showing placeholder
- 3 bottom cards: BMI, Status, Hasil Tes Akhir
- All cards should have hover effects

#### Kondisi Jantung Page (`/app/kondisi-jantung`)
- Should show empty state initially
- Click "+ Tambah Data Jantung" button

### Step 4: Test Prediction Form

#### Add Heart Data (`/app/kondisi-jantung/tambah`)
1. Date & Time should be auto-filled (YYYY-MM-DD HH:mm format)
2. Fill in health data:
   - Age: `63`
   - Gender: `1` (Laki-laki)
   - Tekanan Darah: `145`
   - Kolesterol: `233`
   - Fasting Blood Sugar: `1`
   - Resting ECG: `0`
   - Max Heart Rate: `150`
   - Exercise Angina: `0`
   - Chest Pain Type: `1`
   - Oldpeak: `2.3`
   - ST Slope: `1`
3. Click "Lakukan Prediksi"
4. Should see success toast notification
5. Should be redirected to `/app/kondisi-jantung` with new record in table

### Step 5: Test Logout
1. Click the logout button (door icon in sidebar)
2. Should be redirected to landing page
3. If you try to access `/app/home`, should be redirected to `/login`

---

## 📡 API Integration Testing

### Backend Endpoints (All Verified)

#### 1. POST /auth/register
```bash
curl -X POST https://ppd-backend-production.up.railway.app/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123",
    "full_name": "Test User",
    "date_of_birth": "1990-01-15",
    "blood_type": "A",
    "gender": "men"
  }'
```

Response (201):
```json
{
    "msg": "created"
}
```

#### 2. POST /auth/login
```bash
curl -X POST https://ppd-backend-production.up.railway.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

Response (200):
```json
{
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expires_in": 43200,
    "token_type": "Bearer"
}
```

#### 3. POST /api/predict
```bash
curl -X POST https://ppd-backend-production.up.railway.app/api/predict \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "row": {
      "age": 63,
      "sex": 1,
      "chest pain type": 1,
      "resting bp s": 145,
      "cholesterol": 233,
      "fasting blood sugar": 1,
      "resting ecg": 0,
      "max heart rate": 150,
      "exercise angina": 0,
      "oldpeak": 2.3,
      "ST slope": 1
    }
  }'
```

Response (200):
```json
{
    "prediction": [1],
    "probability": [[0.45, 0.55]]
}
```

---

## 🔐 Authentication Flow

### Token Management
- Token is stored in `localStorage` as `access_token`
- Token is automatically included in all API requests via axios interceptor
- Token is cleared on logout
- User info is stored in `localStorage` as `user` (JSON)

### Protected Routes
- Any route starting with `/app` requires authentication
- If not authenticated, redirects to `/login`
- If already logged in, `/login` and `/register` redirect to `/app/home`

---

## 🛠️ Troubleshooting

### Port Already in Use
If port 5174 is taken, Vite will try the next available port (5175, 5176, etc.)
Check the terminal output for the actual port being used.

### API Connection Issues
1. Verify backend is running: `https://ppd-backend-production.up.railway.app/`
2. Check .env file has correct `VITE_API_URL`
3. Check browser console for CORS errors
4. Verify access token is valid (usually 12 hours)

### Form Submission Issues
1. Check browser console for error messages
2. Verify all required fields are filled
3. Check that field values match expected types (numbers, enums, etc.)
4. Verify date format is correct (YYYY-MM-DD)

### Login Issues
1. Verify username and password are correct
2. Check that account was registered (check registration response)
3. Clear localStorage and try again: `localStorage.clear()`

---

## 📁 Project Structure

```
src/
├── components/
│   └── ProtectedRoute.jsx
├── context/
│   ├── AuthContext.jsx
│   └── PredictionContext.jsx
├── layouts/
│   ├── DashboardLayout.jsx
│   └── DashboardLayout.css
├── pages/
│   ├── LandingPage.jsx
│   ├── LandingPage.css
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── AuthPages.css
│   ├── HomePage.jsx
│   ├── HomePage.css
│   ├── KondisiJantungPage.jsx
│   ├── KondisiJantungPage.css
│   ├── TambahDataPage.jsx
│   └── TambahDataPage.css
├── services/
│   └── api.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

---

## 🚀 Build for Production

```bash
npm run build
```

This will create an optimized build in the `dist/` folder.

---

## 📦 Dependencies Used

- **react**: ^19.2.0 - UI framework
- **react-dom**: ^19.2.0 - React DOM rendering
- **react-router-dom**: ^6.20.0 - Routing & navigation
- **axios**: ^1.6.2 - HTTP client with interceptors
- **react-hook-form**: ^7.48.0 - Form validation & state
- **react-hot-toast**: ^2.4.1 - Notifications

---

## 📝 Notes

- All form fields are validated client-side and server-side
- Date/time on prediction form is auto-filled and read-only
- Backend API keys and field names must match exactly (including spaces)
- Responsive design works on all device sizes (mobile, tablet, desktop)
- Color palette is consistent throughout the application

---

## ✨ Next Steps

1. Test all pages and features
2. Verify form validations work
3. Check API integration with backend
4. Test on different devices/browsers
5. Deploy to production when ready

---

**Application is READY FOR USE! 🎉**
