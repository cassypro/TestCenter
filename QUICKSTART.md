# 🚀 Quick Start Guide - Test Center

## Running on Localhost

### Option 1: Using Python (Recommended for Windows)

1. **Open Command Prompt (CMD)** in the TestCenter folder
2. **Run one of these commands:**

   For Python 3:
   ```
   python -m http.server 8000
   ```

   For Python 2:
   ```
   python -m SimpleHTTPServer 8000
   ```

3. **Open Browser** and go to:
   ```
   http://localhost:8000
   ```

---

### Option 2: Using Node.js

If you have Node.js installed:

1. **Install http-server globally:**
   ```
   npm install -g http-server
   ```

2. **Run server:**
   ```
   http-server -p 8000
   ```

3. **Open Browser:**
   ```
   http://localhost:8000
   ```

---

### Option 3: Using PHP

If you have PHP installed:

1. **Run in command prompt:**
   ```
   php -S localhost:8000
   ```

2. **Open Browser:**
   ```
   http://localhost:8000
   ```

---

## 📱 Access the Website

### Home Page
```
http://localhost:8000/home.html
```

### Student Registration
```
http://localhost:8000/index.html
```

### Student Login
```
http://localhost:8000/login.html
```

### Join via Exam Link
```
http://localhost:8000/exam-links.html
```

### Admin Dashboard
```
http://localhost:8000/admin-login.html
```
Default Credentials:
- Admin ID: `admin`
- Password: `12345`

---

## ✨ New Exam Link Feature

### For Teachers/Admins:

1. **Go to Exam Links Page** - `http://localhost:8000/exam-links.html`
2. **Click "Create Link" Tab**
3. **Fill in exam details:**
   - Select Test Type (IQ, Neuro, Phase)
   - Enter Exam Name
   - Set Expiry Date
4. **Generate Link** - You'll get:
   - Full URL (to share with students)
   - Exam Code (short code for sharing)
5. **Copy and Share** the link or code with students

### For Students:

#### Method 1: Via Direct Link
- Click the link sent by instructor
- Or paste full URL in browser

#### Method 2: Via Exam Code
1. Go to `http://localhost:8000/exam-links.html`
2. Click "Join Exam" tab
3. Paste exam code or full link
4. Click "Join"
5. Login or Register
6. Start exam

---

## 🎯 Complete Workflow

### For New Student:
1. **Register:** `http://localhost:8000/index.html`
2. **Get Exam Link** from instructor
3. **Go to:** `http://localhost:8000/exam-links.html`
4. **Paste Code/Link** in "Join Exam" tab
5. **Login** with Student ID
6. **Take Test** → See Score → Success!

### For Returning Student:
1. **Get Exam Link** from instructor
2. **Go to Exam Link**
3. **Login** (no registration needed)
4. **Take Test**

### For Admin/Teacher:
1. **Login:** `http://localhost:8000/admin-login.html`
2. **Go to Dashboard** - See all students and results
3. **Click "Manage Exams"** to create exam links
4. **Create Link** and share with students
5. **View Exam Results** - See which students took the exam and their scores

---

## 📂 File Structure

```
TestCenter/
├── home.html              # Main landing page
├── index.html             # Student registration
├── login.html             # Student login
├── exam-links.html        # Create & join exam links (NEW)
├── exam-join.html         # Student joins via exam link (NEW)
├── test.html              # Test taking interface
├── admin-login.html       # Admin login
├── dashboard.html         # Admin dashboard with analytics
├── questions.js           # Question database
└── README.md              # Full documentation
```

---

## 🔧 Troubleshooting

### Issue: "Cannot find localhost"
**Solution:** Make sure Python/Node.js server is running. Check command prompt for errors.

### Issue: "Static files not loading (CSS/JS broken)"
**Solution:** Restart the server and refresh the page (Ctrl+Shift+Delete).

### Issue: "Port 8000 already in use"
**Solution:** Use different port:
```
python -m http.server 8080
```
Then go to: `http://localhost:8080`

### Issue: "Data not saving"
**Solution:** 
- Make sure browser has LocalStorage enabled
- Clear browser cache and try again
- Check browser console (F12) for errors

### Issue: "Exam link not working"
**Solution:**
- Check expiry date hasn't passed
- Make sure exam code is correct (case-sensitive)
- Refresh the page

---

## 💾 Data Storage

All data is stored in **browser's LocalStorage**:
- Student accounts
- Test results
- Exam links
- Admin sessions

**Data persists** between sessions but is deleted if you clear browser data.

---

## 🎨 Mobile Testing

### Desktop Browser
Just open `http://localhost:8000`

### Mobile/Tablet Testing
1. Find your computer's IP:
   - Windows CMD: `ipconfig` (look for IPv4 Address)
   - Linux/Mac Terminal: `ifconfig`

2. On phone/tablet, open:
   ```
   http://YOUR_IP:8000
   ```
   Example: `http://192.168.1.5:8000`

---

## 🔐 Important Notes

✅ **Works offline** - No internet needed after first load
✅ **No database needed** - Uses browser storage
✅ **Fully responsive** - Works on all devices
✅ **No installation** - Just HTML/CSS/JavaScript
✅ **Fast & lightweight** - No heavy frameworks

---

## 📞 Support

**Developer:** Tushar Ingale  
**Contact:** 9356519902  
**WhatsApp:** https://wa.me/919356519902

---

## ✨ Features Summary

| Feature | Status |
|---------|--------|
| Student Registration | ✅ |
| Student Login | ✅ |
| Test Taking | ✅ |
| Timer & Progress | ✅ |
| Admin Dashboard | ✅ |
| Exam Link Creation | ✅ NEW |
| Exam Join via Link | ✅ NEW |
| Exam Analytics | ✅ NEW |
| Mobile Responsive | ✅ |
| Offline Support | ✅ |

---

**Happy Testing! 🎓**
