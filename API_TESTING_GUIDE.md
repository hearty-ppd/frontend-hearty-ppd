## 🧪 API Testing Guide & Examples

This guide provides complete examples for testing the Hearty frontend with the backend API.

### 📝 Test Credentials

Use these for testing the application:

```
Username: testuser
Password: testpass123
Full Name: Test User
Date of Birth: 1990-01-15
Blood Type: O
Gender: men
```

### 1️⃣ Registration Test

**Endpoint:** `POST http://localhost:5000/auth/register`

**Request Body:**
```json
{
  "username": "testuser",
  "password": "testpass123",
  "full_name": "Test User",
  "date_of_birth": "1990-01-15",
  "blood_type": "O",
  "gender": "men"
}
```

**Expected Response (201):**
```json
{
  "msg": "created"
}
```

**Frontend Flow:**
1. Navigate to `/register`
2. Fill in all fields
3. Click "Daftar"
4. Should redirect to `/login` on success
5. Show success toast

### 2️⃣ Login Test

**Endpoint:** `POST http://localhost:5000/auth/login`

**Request Body:**
```json
{
  "username": "testuser",
  "password": "testpass123"
}
```

**Expected Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expires_in": 3600,
  "token_type": "Bearer"
}
```

**Frontend Flow:**
1. Navigate to `/login`
2. Enter username: `testuser`
3. Enter password: `testpass123`
4. Click "Login"
5. Token saved to localStorage
6. Redirect to `/app/home`
7. Show success toast

**Verify in Browser DevTools:**
- Open DevTools → Application → Local Storage
- Check for `access_token` and `user` keys

### 3️⃣ Prediction Test

**Endpoint:** `POST http://localhost:5000/api/predict`

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body (Example 1 - Low Risk):**
```json
{
  "row": {
    "age": 35,
    "sex": 0,
    "chest pain type": 0,
    "resting bp s": 120,
    "cholesterol": 200,
    "fasting blood sugar": 0,
    "resting ecg": 0,
    "max heart rate": 150,
    "exercise angina": 0,
    "oldpeak": 0.5,
    "ST slope": 1
  }
}
```

**Expected Response (200):**
```json
{
  "prediction": [0],
  "probability": [[0.95, 0.05]]
}
```

**Request Body (Example 2 - High Risk):**
```json
{
  "row": {
    "age": 65,
    "sex": 1,
    "chest pain type": 3,
    "resting bp s": 150,
    "cholesterol": 300,
    "fasting blood sugar": 1,
    "resting ecg": 2,
    "max heart rate": 100,
    "exercise angina": 1,
    "oldpeak": 3.0,
    "ST slope": 2
  }
}
```

**Expected Response (200):**
```json
{
  "prediction": [1],
  "probability": [[0.2, 0.8]]
}
```

**Frontend Flow:**
1. Login successfully
2. Navigate to `/app/kondisi-jantung`
3. Click "+ Tambah Data Jantung"
4. Fill all 11 fields
5. Date/time auto-filled
6. Click "Lakukan Prediksi"
7. Show success toast
8. Redirect to `/app/kondisi-jantung`
9. New entry appears in table
10. Home page shows updated status

### 🔍 Test Scenarios

#### Scenario 1: Full User Journey
```
1. Start at landing page (/)
2. Click "Mulai Prediksi Sekarang"
3. Redirects to login (not authenticated)
4. Click "Daftar di sini"
5. Fill registration form
6. Submit → Redirects to login
7. Login with credentials
8. Redirected to home (/app/home)
9. Navigate to Kondisi Jantung
10. Click "Tambah Data Jantung"
11. Fill prediction form
12. Submit → Shows result
13. Redirect to history
14. Entry appears in table
15. Go to home → Status updated
16. Click logout
17. Redirect to landing page
```

#### Scenario 2: Form Validation
```
1. Go to /register
2. Try submit with empty fields
   → Error messages appear
3. Enter invalid date format
   → Date field validation
4. Enter mismatched passwords
   → "Password tidak cocok" error
5. Username < 3 characters
   → Validation error
6. Password < 6 characters
   → Validation error
```

#### Scenario 3: Prediction with Various Results
```
Test Low Risk:
- age: 30, healthy vitals, no angina
- Expected: Tidak Berisiko (green)

Test Medium Risk:
- age: 50, slightly elevated BP, some symptoms
- Expected: Berisiko (red)

Test High Risk:
- age: 70, high BP, high cholesterol, angina
- Expected: Berisiko (red)
```

#### Scenario 4: Protected Routes
```
1. Clear localStorage (logout)
2. Try accessing /app/home
   → Redirects to /login
3. Try accessing /app/kondisi-jantung
   → Redirects to /login
4. Try accessing /app/kondisi-jantung/tambah
   → Redirects to /login
5. Login successfully
6. Try accessing /login again
   → Redirects to /app/home
7. Try accessing /register again
   → Redirects to /app/home
```

### 🛠️ Using Postman or cURL

#### Register User (cURL)
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "testpass123",
    "full_name": "Test User",
    "date_of_birth": "1990-01-15",
    "blood_type": "O",
    "gender": "men"
  }'
```

#### Login (cURL)
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "testpass123"
  }'
```

#### Predict (cURL with token)
```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "row": {
      "age": 35,
      "sex": 0,
      "chest pain type": 0,
      "resting bp s": 120,
      "cholesterol": 200,
      "fasting blood sugar": 0,
      "resting ecg": 0,
      "max heart rate": 150,
      "exercise angina": 0,
      "oldpeak": 0.5,
      "ST slope": 1
    }
  }'
```

### 🐛 Common Issues & Solutions

#### Issue: 401 Unauthorized on Prediction
**Cause:** Invalid or missing Bearer token

**Solution:**
1. Check localStorage for `access_token`
2. Verify token format in header: `Authorization: Bearer <token>`
3. Login again to get fresh token

#### Issue: 400 Bad Request
**Cause:** Invalid payload format

**Verify:**
- All keys match exactly (including spaces)
- All values are correct types
- No extra fields in `row` object
- All required fields present

#### Issue: 500 Internal Server Error
**Cause:** Backend error

**Debug:**
- Check backend console for error
- Verify all field types correct
- Check numerical ranges are valid
- Restart backend service

#### Issue: CORS Error
**Cause:** Backend CORS not configured

**Backend fix:** Add to Flask
```python
from flask_cors import CORS
CORS(app, origins=["http://localhost:5173"])
```

#### Issue: Token Expired
**Cause:** Token is no longer valid

**Solution:**
- Logout and login again
- Clear localStorage
- Get new token

### 📊 Sample Data for Testing

#### Healthy Profile
```json
{
  "age": 30,
  "sex": 0,
  "chest pain type": 0,
  "resting bp s": 110,
  "cholesterol": 180,
  "fasting blood sugar": 0,
  "resting ecg": 0,
  "max heart rate": 160,
  "exercise angina": 0,
  "oldpeak": 0.0,
  "ST slope": 1
}
```

#### At-Risk Profile
```json
{
  "age": 60,
  "sex": 1,
  "chest pain type": 2,
  "resting bp s": 140,
  "cholesterol": 280,
  "fasting blood sugar": 1,
  "resting ecg": 1,
  "max heart rate": 110,
  "exercise angina": 1,
  "oldpeak": 2.5,
  "ST slope": 2
}
```

### ✅ Success Indicators

#### Registration Success
- ✅ No validation errors
- ✅ Redirects to login
- ✅ Success toast shown
- ✅ Can login with credentials

#### Login Success
- ✅ Token saved to localStorage
- ✅ Redirects to /app/home
- ✅ User name shown in header
- ✅ Navigation sidebar accessible

#### Prediction Success
- ✅ Form validates all fields
- ✅ Prediction submitted
- ✅ Success toast shown
- ✅ Result displayed
- ✅ Entry added to history table
- ✅ Home page updated

### 📱 Browser DevTools Testing

#### Check Token Storage
1. Open DevTools (F12)
2. Go to Application tab
3. Click Local Storage
4. Check for `access_token` and `user`
5. Token format: `eyJ...` (JWT)

#### Check API Calls
1. Open DevTools
2. Go to Network tab
3. Perform login/predict
4. View request headers (Authorization: Bearer ...)
5. View response (should have prediction/token)

#### Check Console Errors
1. Open DevTools
2. Go to Console tab
3. Look for any errors
4. Check API error responses

### 🎯 Acceptance Criteria Testing

- [ ] User can register with all fields
- [ ] User can login with credentials
- [ ] Logged-in user sees dashboard
- [ ] Dashboard shows health metrics
- [ ] User can add new prediction
- [ ] Prediction displays result
- [ ] History table shows entries
- [ ] Status shows Berisiko/Tidak Berisiko
- [ ] Logout clears session
- [ ] Protected routes require login
- [ ] Mobile responsive layout works
- [ ] All forms validate input
- [ ] All API calls include token

---

**Ready for quality assurance testing!**
