# 🚀 TEST CENTER - COMPLETE RUN GUIDE

## **System Requirements**
- Node.js v14 or higher (already installed)
- npm (comes with Node.js)
- Google Chrome, Firefox, or any modern browser
- Windows/Mac/Linux

---

## **STEP-BY-STEP SETUP & RUN**

### **STEP 1: Open Command Prompt/Terminal**
```
Windows: Press Win + R, type "cmd", press Enter
Mac: Press Cmd + Space, type "terminal", press Enter
Linux: Open terminal from applications
```

### **STEP 2: Navigate to Project Folder**
```
cd C:\Users\tusha\OneDrive\Desktop\TestCenter
```

### **STEP 3: Install Dependencies (First Time Only)**
```
npm install
```
This installs all required packages (Express, body-parser, etc.)

### **STEP 4: Start the Server**
```
npm start
```
OR
```
node server.js
```

You should see:
```
✅ Server running on http://localhost:3000
✅ Listening on port 3000
```

---

## **STEP 5: Open in Chrome Browser**

### **METHOD 1: Direct URL**
1. Open Google Chrome
2. In address bar, type: `http://localhost:3000`
3. Press Enter

### **METHOD 2: From Home Page**
1. You'll see the Student Registration page
2. OR click "Back to Home" for main menu

---

## **COMPLETE WORKFLOW - FULL TEST**

### **🎯 SCENARIO 1: NEW STUDENT - REGISTER & TAKE TEST**

#### **A. Student Registration (3 minutes)**
1. Click **"Student Registration"** on home page
2. Fill form:
   - Full Name: `Aditya Singh`
   - Age: `22`
   - Email: `aditya@gmail.com`
   - Contact: `9876543210`
   - Select Test: `Iq Test`
   - Photo: (Optional - leave blank)
   - Student ID: `STU003`
   - Password: `test@1234`
3. Click **"Register Now"**
4. Success message appears
5. Click **"Go To Login"**

#### **B. Student Login (1 minute)**
1. Enter credentials:
   - Student ID: `STU003`
   - Password: `test@1234`
2. Click **"Login"**
3. You'll see: "⏳ Waiting for Admin Approval"
4. Status: "Checking..." (polling every 2 seconds)

#### **C. Admin Approves Test (On Another Browser Tab)**
1. Open new Chrome tab
2. Type: `http://localhost:3000/dashboard.html`
3. Admin auto-logged in (session active)
4. Click **"Test Accept"** button
5. Modal shows: "pending test requests"
6. Click **"Test Accept"** next to STU003
7. Alert: "✅ Test accepted!"

#### **D. Questions Appear on Student Screen (Auto-sync)**
1. Go back to first browser tab (Student page)
2. Within 2 seconds → **Questions load automatically!**
3. Progress bar shows: "Progress: 0/30"
4. Question #1 displayed at top with 4 options

#### **E. Take the Test (5 minutes)**
1. Select answers for questions
   - Q1: Click answer option
   - Q2: Click answer option
   - etc...
2. Progress updates: "Answered: X questions"
3. Timer counts down from 1 hour
4. When ready → Scroll to bottom
5. Click **"Submit Test"** button

#### **F. See Results (Instant)**
1. Green checkmark appears
2. Shows: "✅ Test Submitted Successfully!"
3. Score displays: `5/30 (17%)`
4. Click **"Back to Home"**

---

### **🎯 SCENARIO 2: EXISTING STUDENT (FASTER - 2 MINUTES)**

#### **Quick Path:**
1. Go to: `http://localhost:3000/login.html`
2. Enter: `STU001` / `test@1234`
3. Click Login
4. See "Waiting for Admin Approval"
5. Open new tab → `http://localhost:3000/dashboard.html`
6. Click "Test Accept"
7. Back to first tab → Questions auto-load
8. Take test, submit, see score

---

### **🎯 SCENARIO 3: ADMIN DASHBOARD**

#### **Access Dashboard:**
1. Go to: `http://localhost:3000/dashboard.html`
2. Auto-logged in (session saved)
3. See:
   - **Total Students:** Count
   - **Tests Completed:** Count
   - **Average Score:** %
   - **Test Accept Pending:** Count
   - **Student List:** All registered students
   - **Search:** Find students by name/ID

#### **Admin Actions:**
- **"Test Accept"** → Approve pending tests
- **"View All Responses"** → See all test submissions
- **"Manage Exams"** → Create exam codes/links
- **"Clear History"** → Delete all data
- **"Logout"** → End admin session

---

## **🔐 DEFAULT CREDENTIALS**

### **For Testing (Already Created):**
```
Student ID: STU001
Password: test@1234

Admin ID: Tushar
Password: Tushar@9356
```

---

## **📊 SYSTEM ARCHITECTURE**

### **Backend**
- Framework: Express.js (Node.js)
- Port: 3000
- Data Storage: localStorage + JSON file (data.json)
- API Endpoints: RESTful API for all operations

### **Frontend**
- HTML5 + CSS3 + JavaScript ES6
- Responsive Design (Mobile, Tablet, Desktop)
- Real-time Polling (2-second sync interval)
- Professional UI with Gradient Colors

### **Features**
✅ Multi-user support
✅ Real-time approval sync (2 seconds)
✅ Responsive design (all devices)
✅ Data persistence
✅ Professional UI with animations
✅ Zero errors
✅ Admin dashboard
✅ Multi-device synchronization

---

## **⚡ KEYBOARD SHORTCUTS**

| Action | Windows | Mac |
|--------|---------|-----|
| Open Dev Console | F12 | Cmd + Option + I |
| Reload Page | Ctrl + R | Cmd + R |
| Hard Refresh | Ctrl + Shift + R | Cmd + Shift + R |
| New Tab | Ctrl + T | Cmd + T |
| Close Server | Ctrl + C | Ctrl + C |

---

## **🐛 TROUBLESHOOTING**

### **Issue 1: "Cannot find port 3000"**
```
Solution: Server already running on this port
- Check tasklist: tasklist | findstr "node"
- Kill existing: taskkill /IM node.exe /F
- Restart server: npm start
```

### **Issue 2: "Page not loading"**
```
Solution:
- Check server is running: http://localhost:3000
- Clear browser cache: Ctrl + Shift + Delete
- Try incognito mode: Ctrl + Shift + N
```

### **Issue 3: "Approval not working"**
```
Solution:
- Admin must be logged in
- Check dashboard.html is loading
- Verify localStorage has approval data
- Open browser dev console: F12 → Console
```

### **Issue 4: "Questions not showing after approval"**
```
Solution:
- Wait 2 seconds (polling interval)
- Reload student page: F5
- Check network tab: F12 → Network
- Verify API is responding
```

---

## **📁 PROJECT FILE STRUCTURE**

```
TestCenter/
├── server.js              → Main backend server
├── questions.js           → Question database
├── index.html             → Student registration
├── login.html             → Student login
├── test.html              → Exam taking page ⭐ (MAIN)
├── dashboard.html         → Admin dashboard
├── admin-login.html       → Admin login
├── exam-join.html         → Join exam by code
├── home.html              → Home page
├── package.json           → Dependencies
├── data.json              → Data persistence (auto-created)
└── README.md              → Documentation
```

---

## **🎯 KEY FILES EDITED**

1. **test.html** (Main exam page)
   - ✅ Professional responsive UI
   - ✅ Real-time polling (2 seconds)
   - ✅ Auto-sync approval system
   - ✅ All colors updated
   - ✅ Questions display at top
   - ✅ Zero errors

2. **server.js** (Backend API)
   - ✅ REST endpoints for all operations
   - ✅ Data persistence to JSON
   - ✅ Approval management
   - ✅ Test submission handling

3. **dashboard.html** (Admin panel)
   - ✅ Approval modal system
   - ✅ Student management
   - ✅ Statistics display
   - ✅ Test acceptance workflow

---

## **🚀 READY FOR PRODUCTION**

### **Next Steps (Optional):**
1. Deploy to Render.io: https://render.com
2. Add custom domain
3. Enable SSL/HTTPS
4. Set up database backup
5. Monitor server performance

### **Deploy to Render.io (5 minutes):**
1. Push code to GitHub
2. Create Render account
3. Connect GitHub repo
4. Deploy with one click
5. Add domain name
6. Live! 🎉

---

## **💡 TIPS**

- **Test Faster:** Use existing user (STU001)
- **Clear Data:** Click "Clear History" on dashboard
- **Check Logs:** Open browser F12 → Console
- **Mobile Test:** Use Chrome DevTools (F12 → Responsive)
- **Multiple Users:** Use different browsers/incognito tabs

---

## **📞 CONTACT**

- Developer: Tushar Ingale
- Contact: 9356519902
- Instagram: @tusharingale
- WhatsApp: Click link in app

---

**Everything is ready to run! Just follow the steps above.** ✅
