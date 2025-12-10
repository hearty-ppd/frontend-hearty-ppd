# Hearty - Heart Disease Prediction Frontend

A modern React + Vite frontend application for predicting heart disease risk using machine learning.

## 🎯 Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Dashboard**: Comprehensive health monitoring with visual cards
- **Heart Health History**: Track and view all prediction history
- **Smart Prediction Form**: Auto-filled date/time, intuitive form validation
- **Responsive Design**: Mobile-first, works on all devices
- **Modern UI**: Soft, warm medical aesthetic with Hearty color palette

## 🛠️ Tech Stack

- **Framework**: React 19.2.0 + Vite 7.2.4
- **Routing**: React Router DOM v6
- **Form Handling**: React Hook Form
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Styling**: CSS with design tokens (color palette)
- **Build Tool**: Vite

## 📋 Prerequisites

- Node.js 16+ and npm 8+
- Backend API running on `https://ppd-backend-production.up.railway.app` (Production)
- Or local backend on `http://localhost:5000` (Development)

## 🚀 Installation

### 1. Clone and Install Dependencies

```bash
# Navigate to the frontend directory
cd frontend-hearty-ppd

# Install all dependencies
npm install
```

### 2. Configure Environment

Create a `.env` file in the root directory:

```env
# Production (Already Set)
VITE_API_URL=https://ppd-backend-production.up.railway.app

# Or for local development:
# VITE_API_URL=http://localhost:5000
```

The `.env` file is already configured for the production backend.

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   └── ProtectedRoute.jsx   # Auth-protected route wrapper
├── context/              # React Context for state management
│   ├── AuthContext.jsx       # Authentication state
│   └── PredictionContext.jsx # Prediction history state
├── layouts/              # Page layouts
│   └── DashboardLayout.jsx   # Main dashboard wrapper
├── pages/                # Page components
│   ├── LandingPage.jsx       # Public landing page
│   ├── LoginPage.jsx         # Login page
│   ├── RegisterPage.jsx      # Registration page
│   ├── HomePage.jsx          # Dashboard home
│   ├── KondisiJantungPage.jsx # History/riwayat
│   └── TambahDataPage.jsx    # Prediction form
├── services/             # API integration
│   └── api.js            # Axios configuration & endpoints
├── App.jsx              # Main app component with routing
├── main.jsx             # Entry point
├── index.css            # Global styles & design tokens
└── App.css              # App-specific styles
```

## 🔐 Authentication Flow

1. **Registration** (`/register`)
   - User fills in personal details
   - Sends POST request to `/auth/register`
   - On success, redirects to login

2. **Login** (`/login`)
   - User enters username and password
   - Sends POST request to `/auth/login`
   - Receives `access_token`
   - Token saved in localStorage
   - User redirected to `/app/home`

3. **Protected Routes**
   - All `/app/*` routes require authentication
   - If not authenticated, user redirected to `/login`
   - If already logged in on `/login` or `/register`, redirected to `/app/home`

## 📊 API Integration

### Authentication Endpoints

#### Register
```
POST /auth/register
{
  "username": string,
  "password": string,
  "full_name": string,
  "date_of_birth": "YYYY-MM-DD",
  "blood_type": string,
  "gender": "men" | "women"
}
Response: { "msg": "created" }
```

#### Login
```
POST /auth/login
{
  "username": string,
  "password": string
}
Response: {
  "access_token": string,
  "expires_in": number,
  "token_type": "Bearer"
}
```

### Prediction Endpoint

```
POST /api/predict
Header: Authorization: Bearer <access_token>

{
  "row": {
    "age": number,
    "sex": 0 | 1,
    "chest pain type": number,
    "resting bp s": number,
    "cholesterol": number,
    "fasting blood sugar": number,
    "resting ecg": number,
    "max heart rate": number,
    "exercise angina": number,
    "oldpeak": number,
    "ST slope": number
  }
}

Response: {
  "prediction": [0 or 1],
  "probability": [[p0, p1]]
}
```

**Note**: Keys must match EXACTLY, including spaces (e.g., "resting bp s", "max heart rate")

## 🎨 Design System

### Color Palette

```css
--primary: #fe7771         (Primary Red)
--light-bg: #f5e9e1        (Light Beige)
--accent: #dca2a1          (Soft Rose)
--gray: #94908f            (Warm Gray)
--dark: #403e3b            (Dark Gray)
--secondary: #e18280       (Secondary Red)
--border: #c5c4c5          (Light Gray)
--soft-pink: #fcd3cf       (Very Light Pink)
```

### Component Styles

- **Buttons**: Rounded corners, soft shadows, hover effects
- **Cards**: White background, subtle box-shadow, responsive grid
- **Forms**: Clean inputs, focus states with color, error messages
- **Layout**: Flexible sidebar, responsive header, smooth transitions

## 📱 Responsive Breakpoints

- **Desktop**: Full layout with sidebar
- **Tablet (≤ 768px)**: Collapsed sidebar, adjusted spacing
- **Mobile (< 600px)**: Stack layout, full-width buttons, optimized touch targets

## 🔄 State Management

### AuthContext
- `isAuthenticated`: Boolean login status
- `user`: User object with username
- `token`: JWT access token
- `login(token, user)`: Set auth state
- `logout()`: Clear auth state

### PredictionContext
- `predictions`: Array of all predictions
- `lastPrediction`: Most recent prediction
- `addPrediction(data)`: Add new prediction to history

## 🚀 Build for Production

```bash
# Build optimized bundle
npm run build

# Preview production build
npm run preview
```

## 🧪 Development Tips

1. **API URL**: Update `.env` VITE_API_URL to match your backend
2. **CORS**: Ensure backend has CORS enabled for localhost:5173
3. **Local Storage**: Token is persisted in localStorage (keys: `access_token`, `user`)
4. **Console**: Check browser console for API errors
5. **Form Validation**: React Hook Form handles all validation

## 📝 Features Checklist

- ✅ Landing page with 6 CTA sections
- ✅ User registration with validation
- ✅ Secure login with JWT
- ✅ Dashboard home with health cards
- ✅ Prediction history table
- ✅ Auto-filled date/time on prediction form
- ✅ Real-time API integration
- ✅ Error handling with toast notifications
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Protected routes with auth guards
- ✅ Local storage persistence
- ✅ Soft medical aesthetic design

## 🐛 Troubleshooting

### "Cannot POST /auth/register"
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in `.env`
- Verify CORS is enabled on backend

### "Cannot find module 'react-router-dom'"
- Run `npm install` to install all dependencies
- Clear node_modules and run `npm install` again if issues persist

### Token not persisting
- Check browser localStorage (DevTools → Application → Local Storage)
- Verify token is being returned from `/auth/login`

### Forms not submitting
- Open browser console (F12) for validation errors
- Ensure all required fields are filled
- Check Redux DevTools for state updates

## 📖 Additional Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Vite Documentation](https://vite.dev)
- [React Hook Form Documentation](https://react-hook-form.com)
- [Axios Documentation](https://axios-http.com)

## 📄 License

This project is part of a university course (Praktikum Penambangan Data).

---

Built with ❤️ for heart health awareness
