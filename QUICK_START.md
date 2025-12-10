# 🚀 QUICK START GUIDE - Hearty Frontend

## ✅ Everything is Already Set Up!

Your Hearty frontend application is **fully configured and running**.

---

## 📍 Current Status

- ✅ **Dev Server Running**: http://localhost:5174/
- ✅ **Backend Connected**: https://ppd-backend-production.up.railway.app
- ✅ **All Dependencies**: Installed
- ✅ **Environment**: Configured (.env with production URL)
- ✅ **All Pages**: Built and ready

---

## 🎯 What's Running?

### Development Server
```bash
npm run dev
# Running on: http://localhost:5174/
# Auto-reloads on file changes (HMR enabled)
```

### Backend Connection
- **URL**: https://ppd-backend-production.up.railway.app
- **Status**: ✅ Live and connected
- **Features**: Registration, Login, Predictions

---

## 🧪 Quick Test (5 Minutes)

### 1. Open Application
Go to: **http://localhost:5174/**
You should see the Hearty landing page with hero section.

### 2. Register Account
1. Click "Mulai Prediksi Sekarang" button
2. Click "Daftar di sini" on login page
3. Fill registration form:
   - Username: `testuser`
   - Password: `Test@123`
   - Full Name: `Test User`
   - Date of Birth: `1990-01-15`
   - Blood Type: `A`
   - Gender: `Laki-laki`
4. Click "Daftar"

### 3. Login
1. Enter same username and password
2. Click "Login"
3. You should be on `/app/home` dashboard

### 4. Add Prediction
1. Click "Kondisi Jantung" in sidebar
2. Click "+ Tambah Data Jantung"
3. Fill health data:
   - Age: 63
   - Gender: Laki-laki
   - Tekanan Darah: 145
   - Kolesterol: 233
   - Fasting Blood Sugar: 1
   - Resting ECG: 0
   - Max Heart Rate: 150
   - Exercise Angina: No
   - Chest Pain Type: Atypical Angina
   - Oldpeak: 2.3
   - ST Slope: Flat
4. Click "Lakukan Prediksi"
5. See result! (Should show prediction with probability)

---

## 📁 File Structure Overview

```
src/
├── pages/           # Main pages (Login, Home, etc.)
├── components/      # Reusable components
├── layouts/         # Dashboard layout
├── context/         # Auth & Prediction state
├── services/        # API integration (axios)
├── App.jsx          # Main routing
└── main.jsx         # Entry point

.env                # Backend URL (ALREADY SET)
package.json        # Dependencies (ALREADY INSTALLED)
```

---

## 🔑 Key Features to Test

### ✅ Authentication
- Register with email/username
- Login with credentials
- Automatic token storage
- Logout clears session

### ✅ Dashboard
- View health metrics cards
- See prediction history
- Track last prediction

### ✅ Prediction
- Auto-filled date/time (read-only)
- Form validation
- Real prediction from backend
- Results stored locally

### ✅ UI/UX
- Responsive on mobile
- Smooth animations
- Color-coded status (green=safe, red=risk)
- Toast notifications

---

## 🛠️ Available Commands

```bash
# Development
npm run dev           # Start dev server (port 5174)

# Production
npm run build         # Build for production
npm run preview       # Preview production build

# Linting
npm run lint          # Check code style
```

---

## 🔧 Troubleshooting

### Dev Server Not Starting?
```bash
# Kill existing process on port 5174
netstat -ano | findstr :5174    # Find PID
taskkill /PID <PID> /F          # Kill process

# Or use a different port
npm run dev -- --port 5175
```

### Login Issues?
```bash
# Clear localStorage
localStorage.clear()
# Refresh page
# Try again
```

### API Connection Error?
1. Check backend is running: https://ppd-backend-production.up.railway.app
2. Check `.env` has correct URL
3. Check browser console (F12) for errors
4. Verify CORS headers

---

## 📊 API Testing

### Test Login Endpoint
```bash
curl -X POST https://ppd-backend-production.up.railway.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"Test@123"}'
```

### Test Prediction (Requires Token)
```bash
curl -X POST https://ppd-backend-production.up.railway.app/api/predict \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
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

---

## 🎨 Color Palette Reference

Used throughout the application:
- **Primary Red**: `#fe7771` (Actions, highlights)
- **Light Beige**: `#f5e9e1` (Backgrounds)
- **Muted Pink**: `#dca2a1` (Accents)
- **Charcoal**: `#403e3b` (Text, dark elements)
- **Gray**: `#94908f` (Secondary text)
- **Soft Red**: `#e18280` (Secondary highlights)

---

## 📚 Documentation

- **[SETUP_AND_TESTING.md](./SETUP_AND_TESTING.md)** - Detailed setup guide
- **[COMPONENT_INVENTORY.md](./COMPONENT_INVENTORY.md)** - All components explained
- **[README.md](./README.md)** - Full project documentation

---

## ✨ Key Implementation Details

### Auto-filled Date/Time
- **Format**: YYYY-MM-DD HH:mm
- **Location**: Tambah Data form
- **Status**: Read-only (user cannot edit)
- **Value**: Current date and time on page load

### Backend Integration
- **Framework**: Flask (Python)
- **Auth**: JWT tokens (12-hour expiry)
- **Prediction**: ML model with 11 input features
- **All field names match exactly** (including spaces in keys!)

### State Management
- **Auth**: React Context (JWT in localStorage)
- **Predictions**: React Context (local array in memory)
- **Forms**: React Hook Form (validation + submission)

---

## 🚀 Next Steps

1. **Explore the UI**: Navigate all pages
2. **Test Features**: Register, login, add data, predict
3. **Check Console**: Monitor for errors (F12 → Console)
4. **Build Project**: Run `npm run build`
5. **Deploy**: Push to Vercel, Netlify, or your hosting

---

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

---

## 🎓 Project Info

**Course**: Praktikum Penambangan Data (Data Mining Practicum)
**Project**: Heart Disease Prediction System
**Status**: ✅ Production Ready
**Backend**: Deployed at https://ppd-backend-production.up.railway.app

---

## 💡 Tips

1. **Use DevTools**: Press F12 to open browser developer tools
2. **Check Network**: Monitor API calls in Network tab
3. **Inspect Elements**: Right-click → Inspect to see HTML
4. **Console Errors**: Check console for JavaScript errors
5. **Responsive**: Press F12, click device toolbar to test mobile

---

## ✅ All Set!

Your Hearty application is **ready to use**. Open `http://localhost:5174/` and start testing!

**Questions?** Check the detailed documentation files included.

---

**Last Updated**: December 10, 2025
**Version**: 1.0.0
**Status**: 🟢 Live & Running
