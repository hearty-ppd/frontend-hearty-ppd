# 🚀 Quick Start Guide

Get Hearty running in 5 minutes!

## Prerequisites

- Node.js 16+ 
- npm 8+
- Python Flask backend running on `http://localhost:5000`

## Steps

### 1. Install Dependencies (Already Done!)
```bash
npm install
```

### 2. Configure Backend URL

The `.env` file is already configured:
```env
VITE_API_URL=http://localhost:5000
```

If your backend runs on a different port/URL, update this.

### 3. Start Development Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### 4. Test the Application

#### Quick Test Flow:
1. **Register** at `/register`
   - Username: testuser
   - Password: testpass123
   - Fill other fields
   - Submit

2. **Login** at `/login`
   - Username: testuser
   - Password: testpass123

3. **View Dashboard** at `/app/home`
   - See health metrics cards
   - Check status display

4. **Add Prediction** at `/app/kondisi-jantung/tambah`
   - Fill health data
   - Date/time auto-fills
   - Submit prediction

5. **View History** at `/app/kondisi-jantung`
   - See all predictions in table

6. **Logout**
   - Click logout in sidebar
   - Redirects to landing page

## Build for Production

```bash
npm run build
npm run preview
```

Optimized files in `/dist` folder ready for deployment.

## Project Structure

```
src/
├── components/       # UI components
├── context/          # State management
├── layouts/          # Page layouts
├── pages/            # Page components
├── services/         # API client
├── App.jsx          # Main app
├── main.jsx         # Entry
└── index.css        # Styles
```

## Key Files

- **App.jsx** - Routing configuration
- **src/context/AuthContext.jsx** - Login/logout logic
- **src/services/api.js** - Backend API calls
- **src/pages/TambahDataPage.jsx** - Prediction form

## Common Issues

**Problem:** Cannot connect to backend
- Ensure Flask running on port 5000
- Check `.env` VITE_API_URL
- Enable CORS on backend

**Problem:** Form validation errors
- Check console for details
- Ensure all fields filled correctly
- Verify number fields have valid values

**Problem:** Styles not showing
- Clear browser cache (Ctrl+Shift+Del)
- Hard refresh (Ctrl+Shift+R)
- Check CSS file paths

## Documentation

- **README.md** - Features and setup
- **SETUP_GUIDE.md** - Architecture details
- **API_TESTING_GUIDE.md** - Testing procedures
- **PROJECT_COMPLETION.md** - Feature checklist

## Support

For detailed information, see the full documentation files.

---

**Happy testing! ❤️**
