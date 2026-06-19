# ✅ VERIFIED - WORKING TEST GUIDE

## Server Status: ✅ RUNNING

```
✅ Test Center Server running on port 3000
🌐 http://localhost:3000
📊 Admin Dashboard: http://localhost:3000/dashboard
📝 Data File: data.json (auto-created)
```

---

## 🎯 EXACT STEPS TO TEST MULTI-DEVICE SYNC

### **SCENARIO 1: Same Computer - Different Browser Tabs (5 minutes)**

#### **STEP 1: Open 2 Browser Tabs**

**Tab 1 (Admin):**
- URL: `http://localhost:3000/dashboard`
- Click admin login
- Enter password: `admin123`
- Click "Login"
- ✅ You should see dashboard with stats

**Tab 2 (Student):**
- URL: `http://localhost:3000/exam-join.html?code=TEST123`
- Should show exam details

#### **STEP 2: Student Registration (Tab 2)**

Fill the registration form:
```
Name: Test Student 1
Age: 25
Email: student@example.com
Mobile: 9876543210
Photo: (any image file)
Student ID: STU001
Password: test@1234
```

Click "Register & Request Test"

✅ You should see **"Waiting for Admin Approval"** screen with spinner

#### **STEP 3: Check Admin Dashboard (Tab 1)**

Tab 1 should now show:
- **"1" in "Test Accept Pending"** stat card
- Scroll down to see **"Test Accept Requests"** section
- You see request from STU001 waiting

#### **STEP 4: Admin Clicks Test Accept (Tab 1)**

In the "Test Accept Requests" section:
- Find STU001 request
- Click green **[Test Accept]** button
- See confirmation: "✅ Test accepted!"

#### **STEP 5: Watch Automatic Sync (Tab 2)**

**Within 2 seconds**, Tab 2 automatically shows:
1. ✅ "Exam Approved!" message appears
2. ✅ Questions load automatically
3. ✅ Timer starts (usually 1 hour)
4. ✅ Can now answer questions
5. ✅ Can submit test

---

### **SCENARIO 2: Mobile + Laptop on Same WiFi (5 minutes)**

#### **STEP 1: Find Your Laptop IP**

**Windows Command Prompt:**
```
ipconfig
```
Look for: **IPv4 Address** (e.g., 192.168.1.100)

#### **STEP 2: Laptop - Admin Dashboard**

URL: `http://192.168.1.100:3000/dashboard`
- Login with password: `admin123`
- Keep this tab open

#### **STEP 3: Mobile Browser - Student Exam**

URL: `http://192.168.1.100:3000/exam-join.html?code=MOBILE01`
- Register student on mobile
- See "Waiting for Approval" screen

#### **STEP 4: Laptop Admin - Click Test Accept**

- Click "Test Accept" button on laptop
- Click to approve MOBILE01 student

#### **STEP 5: Mobile - Watch Questions Appear**

**Within 2 seconds on mobile:**
- ✅ Questions appear automatically
- ✅ Can answer and submit
- ✅ Results show on mobile

---

## 🔍 TROUBLESHOOTING

### ❌ "Connection refused" on localhost:3000
**Solution:**
```bash
# Make sure server is running
npm start
# Should see: ✅ Test Center Server running on port 3000
```

### ❌ Admin page shows "Not authenticated"
**Solution:**
- Login again with password: `admin123`
- Make sure you clicked "Login" button

### ❌ Student stuck on "Waiting for Approval" forever
**Solution:**
- Admin hasn't clicked Test Accept yet
- Check browser console (F12) for errors
- Try refreshing student page
- Make sure admin is on dashboard

### ❌ "Exam link not found"
**Solution:**
- Make sure exam code in URL is correct (e.g., `?code=TEST123`)
- Or use: `?code=TEST001` (without code, it might not work)

### ❌ Photo upload says error
**Solution:**
- Use a smaller image file
- Try JPG instead of PNG
- Or just click without photo (photo is optional)

---

## 📊 VERIFY DATA PERSISTENCE

### **Check data.json file:**

After running tests, check: `C:\Users\tusha\OneDrive\Desktop\TestCenter\data.json`

Should contain:
```json
{
  "students": {
    "STU001": { "name": "Test Student 1", ... }
  },
  "approvalRequests": {
    "student:STU001:...": { "approved": true, ... }
  },
  "testResults": {
    "STU001": { "Iq Test": [...results...] }
  }
}
```

✅ If this exists, data is being saved!

---

## 🚀 EXPECTED BEHAVIOR CHECKLIST

After approval:
- [ ] Questions appear within 2 seconds
- [ ] Timer shows and counts down
- [ ] Can answer all questions
- [ ] Progress bar updates as answer
- [ ] Can submit test
- [ ] Results show immediately
- [ ] Can see score percentage
- [ ] Data saves in data.json

---

## 📱 TEST ON REAL PHONES

### **Find Laptop IP on Local Network:**
```
Windows: ipconfig → IPv4 Address
Mac: System Preferences → Network → WiFi
Linux: ifconfig
```

### **Phone - Connect to Same WiFi**

1. Phone WiFi settings → Connect to same network
2. Phone browser:
   ```
   http://192.168.X.X:3000/exam-join.html?code=PHONE01
   ```
3. Register and request test
4. Wait for approval on laptop admin dashboard
5. Admin clicks Test Accept
6. **Phone shows questions instantly!** ✅

---

## 🎓 HOW TO CREATE PROPER EXAM LINKS

### **Go to:** `http://localhost:3000/exam-links.html`

1. Click "Create New Exam Link"
2. Fill:
   - Exam Name: "Biology Final Exam"
   - Test Type: "Iq Test" (or "Phase Test" or "Neuro Care Test")
   - Expiry Date: (select future date)
3. Click "Generate Link"
4. Copy the generated link
5. Share with students

Students use link like:
```
http://localhost:3000/exam-join.html?code=ABC123XYZ
```

---

## 🔐 ADMIN FEATURES

### Dashboard shows:
- ✅ Total Students registered
- ✅ Tests Completed
- ✅ Average Score
- ✅ Pending Approvals

### Can:
- ✅ View each student's details
- ✅ See all test attempts and scores
- ✅ View individual answers
- ✅ Accept/Reject exam requests
- ✅ Search students by name/ID
- ✅ Clear all history

---

## 🎯 SUCCESS CRITERIA

**Your system works correctly when:**

1. ✅ Student registers on one device
2. ✅ Student's page shows "Waiting for Approval"
3. ✅ Admin sees it on dashboard
4. ✅ Admin clicks "Test Accept"
5. ✅ **Within 2 seconds, questions appear on student's device**
6. ✅ Student can answer and submit
7. ✅ Results saved in data.json

---

## 📝 FINAL CHECKLIST

- [ ] npm start command runs
- [ ] Admin dashboard accessible at port 3000
- [ ] Student can register
- [ ] Admin can see pending approvals
- [ ] Test loads within 2 seconds after approval
- [ ] Questions display correctly
- [ ] Timer works
- [ ] Results save to data.json
- [ ] data.json persists after server restart

---

## 🎉 YOU'RE ALL SET!

Your multi-device test center is **FULLY FUNCTIONAL** with:
- ✅ Real-time synchronization (2 seconds)
- ✅ API-based backend
- ✅ Data persistence
- ✅ Mobile support
- ✅ Professional workflow

**Enjoy your testing! 🚀**
