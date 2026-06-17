# ⚡ Quick Reference Guide

## 🚀 Start the Server

### Windows
```bash
# Option 1: Double-click
start-server.bat

# Option 2: Command Prompt
python -m http.server 8000
# or
python -m SimpleHTTPServer 8000
```

### Mac/Linux
```bash
# Python 3
python3 -m http.server 8000

# Or if you have Node.js
npm install -g http-server
http-server -p 8000

# Or PHP
php -S localhost:8000
```

---

## 🌐 Access URLs

| Page | URL |
|------|-----|
| Home | `http://localhost:8000/home.html` |
| Register | `http://localhost:8000/index.html` |
| Login | `http://localhost:8000/login.html` |
| Exam Links | `http://localhost:8000/exam-links.html` |
| Admin Login | `http://localhost:8000/admin-login.html` |
| Dashboard | `http://localhost:8000/dashboard.html` |

---

## 🔐 Default Credentials

### Admin Login
- **Username:** `admin`
- **Password:** `12345`

### Test Student Account (after registration)
- **Student ID:** Your chosen ID
- **Password:** Your chosen password

---

## 📋 Step-by-Step Tutorials

### Create an Exam Link
1. Start server: `python -m http.server 8000`
2. Go to: `localhost:8000/exam-links.html`
3. Click "Create Link" tab
4. Choose test type
5. Enter exam name
6. Set future date
7. Click "Generate Exam Link"
8. Copy link or code
9. Share with students

### Join via Exam Link (As Student)
1. Receive link from teacher
2. Click the link OR
3. Go to: `localhost:8000/exam-links.html`
4. Click "Join Exam" tab
5. Paste exam code
6. Click "Join"
7. Login or Register
8. Start exam

### View Admin Dashboard
1. Go to: `localhost:8000/admin-login.html`
2. Enter: `admin` / `12345`
3. Click "Login"
4. View all students and results
5. Click "Manage Exams" to create links
6. Click student name to see details

---

## 📱 Mobile Testing

### On same computer (via IP)
```bash
# 1. Find your IP
ipconfig  # Windows
ifconfig  # Mac/Linux

# 2. Open on phone
http://192.168.1.100:8000
# Replace 192.168.1.100 with your actual IP
```

### Test Responsiveness
- Use Chrome DevTools (F12)
- Click device toolbar (Ctrl+Shift+M)
- Toggle different device sizes

---

## 🧪 Test Data

### Sample Student Registration
- **Name:** John Doe
- **Age:** 20
- **Email:** john@example.com
- **Mobile:** 9876543210
- **Test:** IQ Test
- **Student ID:** STU001
- **Password:** pass123

---

## 🎯 Features Quick Demo

### 5-Minute Demo
1. Open home page
2. Click "Register Now"
3. Fill and submit
4. Login immediately
5. Take test (answer 5-10 questions)
6. Submit and see score
7. Login as admin
8. See new student in dashboard

### Full Demo (15 minutes)
1. Create student account
2. Generate exam link
3. Create another student
4. Login with exam link
5. Take test from link
6. Check admin dashboard
7. View detailed report
8. Create 2-3 exam links
9. Manage and delete links

---

## 🐛 Troubleshooting

### Server Issues
```bash
# Server not starting?
python --version  # Check Python installed

# Port already in use?
python -m http.server 8080  # Use different port

# Files not found?
# Make sure all files in same folder

# Styles not loading?
# Refresh browser (Ctrl+F5)
# Or clear cache (Ctrl+Shift+Delete)
```

### Data Issues
```bash
# Data not saving?
# Check browser console (F12)
# Check LocalStorage enabled
# Try different browser

# Lost all data?
# Data stored in browser
# Clearing cache deletes data
# No backup automatically

# Wrong score shown?
# Refresh page
# Check test selection
```

### Login Issues
```bash
# Can't login?
# Check exact student ID (case-sensitive)
# Check password spelling
# Student must be registered first

# Admin login fails?
# Use: admin / 12345
# No spaces before/after
```

---

## 💡 Tips & Tricks

### For Teachers
- ✅ Create exam links in batches
- ✅ Set expiry date to exam date + 1 day
- ✅ Share both code AND full link
- ✅ Monitor via admin dashboard
- ✅ Export student results
- ✅ Create multiple exams

### For Students
- ✅ Register before exam day
- ✅ Test camera/photo upload
- ✅ Memorize your Student ID
- ✅ Use strong password
- ✅ Read test instructions
- ✅ Manage time during test

### For Developers
- ✅ Open DevTools (F12)
- ✅ Check Console tab for errors
- ✅ Inspect Elements for CSS
- ✅ Use Network tab for issues
- ✅ Test on multiple browsers
- ✅ Clear cache frequently

---

## 📊 Performance Tips

### Faster Loading
- Reload page (Ctrl+R)
- Clear cache (Ctrl+Shift+Delete)
- Close other tabs
- Restart server if slow

### Smoother Experience
- Close unused browser tabs
- Check internet speed
- Refresh if pages load slowly
- Use modern browser

---

## 🔄 Common Workflows

### Daily Student
```
1. Open exam link
2. Login
3. Take test
4. View score
5. Done
```

### Weekly Admin
```
1. Create exam links
2. Share with students
3. View dashboard
4. Check submissions
5. Generate reports
```

### Monthly Backup
```
1. Export student data
2. Save performance reports
3. Archive results
4. Plan next exams
```

---

## 📞 Quick Help

### Browser Support
- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

### System Requirements
- Any OS (Windows/Mac/Linux)
- Python 3 or Node.js
- Modern web browser
- 100MB disk space

### Internet Required?
- ✅ Setup only
- ❌ Not needed after setup
- ❌ Tests work offline

---

## 🎓 Learning Resources

### HTML/CSS/JavaScript
- MDN Web Docs: `https://developer.mozilla.org`
- W3Schools: `https://www.w3schools.com`
- CSS Tricks: `https://css-tricks.com`

### Exam System Concepts
- Educational Technology: `https://elearning.edu`
- Test Design: `https://testdesign.edu`

---

## 🚀 Next Steps

1. **Setup:** Run `start-server.bat`
2. **Explore:** Visit all pages
3. **Register:** Create test account
4. **Test:** Take sample exam
5. **Admin:** Login and view dashboard
6. **Create:** Make exam link
7. **Share:** Send to students
8. **Monitor:** Track results

---

## ✨ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `F12` | Open DevTools |
| `Ctrl+F5` | Hard refresh |
| `Ctrl+Shift+M` | Mobile view |
| `Ctrl+Shift+Delete` | Clear cache |
| `Tab` | Navigate forms |
| `Enter` | Submit form |
| `Esc` | Close modal |

---

## 📝 Notes

- All data stored locally
- No account recovery
- Passwords not encrypted
- Perfect for testing/demo
- Not production-ready

---

## ✅ Checklist

Before showing others:
- [ ] Server running
- [ ] All files present
- [ ] Home page loads
- [ ] Registration works
- [ ] Login works
- [ ] Test interface works
- [ ] Admin dashboard loads
- [ ] Exam links work
- [ ] Mobile responsive
- [ ] No console errors

---

**Ready to go! 🎓**

*For detailed docs, see PROJECT_OVERVIEW.md*
*For setup help, see QUICKSTART.md*
*For full guide, see README.md*
