## 🎯 Hearty Frontend - Complete Setup & Implementation Guide

This document provides a complete overview of the Hearty frontend application architecture, features, and implementation details.

### 📦 What's Been Built

#### 1. **Project Structure**
```
src/
├── components/
│   └── ProtectedRoute.jsx          # Route protection wrapper
├── context/
│   ├── AuthContext.jsx              # Authentication state management
│   └── PredictionContext.jsx        # Prediction history management
├── layouts/
│   └── DashboardLayout.jsx          # Main dashboard layout with sidebar
├── pages/
│   ├── LandingPage.jsx              # Landing/home page
│   ├── LoginPage.jsx                # Login page
│   ├── RegisterPage.jsx             # Registration page
│   ├── HomePage.jsx                 # Dashboard home with health cards
│   ├── KondisiJantungPage.jsx       # Heart condition history page
│   └── TambahDataPage.jsx           # Prediction form page
├── services/
│   └── api.js                       # API client with Axios
├── App.jsx                          # Main app with routing
├── main.jsx                         # Entry point
├── index.css                        # Global styles
└── App.css                          # App-specific styles
```

#### 2. **Core Features Implemented**

✅ **Authentication System**
- User registration with validation
- Secure login with JWT token
- Local storage persistence
- Automatic token inclusion in API calls
- Protected route guards

✅ **Landing Page**
- Hero section with CTAs
- 5-step process explanation
- 6 benefit cards
- Privacy & security section
- Disclaimer section
- Closing CTA
- Responsive design

✅ **Dashboard System**
- Persistent sidebar with navigation
- User avatar with initials
- Page titles
- Logout functionality
- Mobile-responsive toggle

✅ **Health Dashboard (Home)**
- 6 top cards with health metrics
- Graph section for future data
- 3 bottom cards: BMI, Status, Hasil Tes Akhir
- Real-time status display based on predictions
- Color-coded status (green/red)

✅ **Prediction History**
- Table view of all predictions
- Date-formatted entries
- Color-coded results
- Empty state UI
- Add new data button

✅ **Prediction Form**
- 11 health input fields
- Auto-filled date/time (non-editable)
- Form validation with error messages
- Section-based organization
- Real API integration
- Toast notifications

✅ **Responsive Design**
- Mobile-first approach
- 3 breakpoints: desktop, tablet, mobile
- Touch-friendly interactions
- Optimized forms for small screens

#### 3. **API Integration**

**Configured Endpoints:**
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /api/predict` - Heart disease prediction

**Authorization:**
- JWT Bearer token in Authorization header
- Automatic token injection via Axios interceptor
- Token stored in localStorage

**Payload Structure (Exact Backend Keys):**
```json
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
```

#### 4. **Color Palette**

Applied throughout all components:
- `#fe7771` - Primary Red (buttons, highlights)
- `#f5e9e1` - Light Beige (backgrounds)
- `#dca2a1` - Soft Rose (accents)
- `#94908f` - Warm Gray (text secondary)
- `#403e3b` - Dark Gray (main text)
- `#e18280` - Secondary Red (gradients)
- `#c5c4c5` - Light Gray (borders)
- `#fcd3cf` - Very Light Pink (soft backgrounds)

#### 5. **State Management**

**AuthContext**
```javascript
{
  isAuthenticated: boolean,
  user: { username: string },
  token: string,
  loading: boolean,
  login(token, user): void,
  logout(): void
}
```

**PredictionContext**
```javascript
{
  predictions: Array,
  lastPrediction: object | null,
  addPrediction(data): void
}
```

### 🚀 Getting Started

#### 1. Install Dependencies
```bash
npm install
```

#### 2. Configure Environment
Create `.env` file:
```env
VITE_API_URL=http://localhost:5000
```

#### 3. Start Development Server
```bash
npm run dev
```

Server will run on `http://localhost:5173`

#### 4. Build for Production
```bash
npm run build
npm run preview
```

### 🔐 Authentication Flow

#### Registration Flow
1. User → `/register` page
2. Fill form (username, password, full_name, date_of_birth, blood_type, gender)
3. Submit → `POST /auth/register`
4. On success → Redirect to `/login`

#### Login Flow
1. User → `/login` page
2. Enter username & password
3. Submit → `POST /auth/login`
4. Receive `access_token`
5. Store token in localStorage
6. Set Auth context
7. Redirect to `/app/home`

#### Protected Routes
- Any route starting with `/app` requires authentication
- If not authenticated → Redirect to `/login`
- If already logged in on auth pages → Redirect to `/app/home`

### 💾 Data Persistence

**localStorage Keys**
- `access_token`: JWT token (auto-refreshed on app load)
- `user`: User object (username, etc.)

**In-Memory State**
- Predictions array in PredictionContext
- Last prediction for home page display

### 🎯 Form Handling

**React Hook Form Integration**
- All forms use RHF for state & validation
- Client-side validation before API calls
- Error messages displayed inline
- Submit buttons disabled during loading

**Form Pages**
1. **Register** - 7 fields with validation
2. **Login** - 2 fields
3. **Prediction** - 11 fields + auto-filled date/time

### 🎨 Component Styling

**CSS Architecture**
- Global styles in `index.css` (CSS variables, utility classes)
- Component-specific styles in `.css` files
- Consistent spacing, colors, shadows
- Smooth transitions and animations

**Responsive Classes**
- `.container` - Max width 1200px with padding
- `.btn-primary` / `.btn-secondary` - Button styles
- `.card` - Card wrapper with shadow
- `.form-group` - Form field wrapper
- Grid layouts with auto-fit for flexibility

### 📊 Data Flow

```
User Registration/Login
        ↓
AuthContext (Token stored)
        ↓
Protected Routes
        ↓
Dashboard Pages
        ↓
Prediction Form
        ↓
API Call (with Bearer token)
        ↓
Store in PredictionContext
        ↓
Update Home Page & History Table
```

### 🧪 Testing the Application

#### Test Registration
1. Go to `/register`
2. Fill all fields
3. Submit
4. Should redirect to `/login` on success

#### Test Login
1. Go to `/login`
2. Enter valid credentials
3. Submit
4. Should redirect to `/app/home`

#### Test Protected Routes
1. Try accessing `/app/home` without login
2. Should redirect to `/login`

#### Test Prediction
1. Go to `/app/kondisi-jantung/tambah`
2. Fill prediction form
3. Submit
4. Should show result and redirect to history
5. New entry should appear in table

### 🔧 Troubleshooting

#### Problem: "Cannot reach backend"
- Verify backend running on port 5000
- Check `.env` VITE_API_URL
- Enable CORS on backend

#### Problem: "Form validation errors"
- Check browser console for details
- Ensure all required fields filled
- Verify number fields contain valid numbers

#### Problem: "Token not persisting"
- Check localStorage in DevTools
- Verify API returns `access_token`
- Clear browser cache

#### Problem: "Styles not loading"
- Verify CSS files are in correct paths
- Check for CSS import statements
- Clear browser cache and reload

### 📈 Performance Optimization

- Lazy loading possible with React.lazy()
- CSS is minified in production
- Images should be optimized
- Vite handles code splitting automatically

### 🔒 Security Best Practices

- JWT tokens stored in localStorage (consider httpOnly cookies for future)
- All API calls use Bearer token
- Form inputs validated client-side
- CORS configured on backend
- No sensitive data in logs

### 🚀 Deployment

#### Vite Build Output
```bash
npm run build
```
Creates optimized build in `/dist` folder

#### Deploy to:
- Vercel (recommended for Vite)
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting

### 📚 Key Technologies

| Package | Version | Purpose |
|---------|---------|---------|
| React | 19.2.0 | UI framework |
| Vite | 7.2.4 | Build tool |
| React Router | 6.20.0 | Routing |
| Axios | 1.6.2 | HTTP client |
| React Hook Form | 7.48.0 | Form handling |
| React Hot Toast | 2.4.1 | Notifications |

### 📝 Notes

- All form fields are required unless otherwise specified
- Prediction results stored in memory (not persisted to backend)
- Date/time auto-filled cannot be manually edited
- Backend API keys must match exactly (including spaces)
- Mobile responsive breakpoints: 768px, 600px

### 🎓 Learning Resources

- React Docs: https://react.dev
- React Router: https://reactrouter.com
- Vite Guide: https://vite.dev
- RHF Docs: https://react-hook-form.com

---

**Application is production-ready for deployment!**
