# MongoDB Setup & Configuration Guide

## 🎯 Complete Setup Instructions

### Step 1: Create MongoDB Account (If Not Done)
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Sign up or login with your account
3. Create a new project (e.g., "Test Center")
4. Create a new cluster (Free tier is fine)

### Step 2: Get Your MongoDB Connection String
1. In MongoDB Atlas, go to your cluster
2. Click "Connect"
3. Select "Drivers" → "Node.js" (version 4.0 and later)
4. Copy the connection string (looks like below):
   ```
   mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority
   ```

### Step 3: Update .env File
Replace the values in `.env` file:

```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster-name.xxxxx.mongodb.net/examdb?retryWrites=true&w=majority&appName=Cluster0
PORT=5000
ADMIN_PASSWORD=your_admin_password_here
```

**Replace:**
- `YOUR_USERNAME` - Your MongoDB username
- `YOUR_PASSWORD` - Your MongoDB password
- `cluster-name` - Your cluster name
- `examdb` - Your database name (any name you like)

### Step 4: Verify Connection
Run this command to test the connection:
```bash
node server.js
```

You should see:
```
✅ MongoDB Connected
✅ Neuro Care Test Server running on port 5000
```

### Step 5: Test the System

1. **Registration Flow:**
   - Go to http://localhost:5000/index.html
   - Fill the registration form
   - Student data should be saved to MongoDB

2. **Login Flow:**
   - Go to http://localhost:5000/login.html
   - Use the registered credentials
   - Should login successfully

3. **Multi-Device Sync:**
   - Register on Device 1
   - Login on Device 2 with same Student ID
   - Both devices should see the same data (stored in MongoDB)

4. **Exam Flow:**
   - Use exam join link with admin approval
   - Student waits for approval
   - Admin approves in dashboard
   - Exam starts automatically

---

## 📊 MongoDB Collections

Your database will have these collections:

### `students`
```json
{
  "_id": ObjectId,
  "name": "Student Name",
  "age": "20",
  "email": "student@email.com",
  "mobile": "1234567890",
  "studentid": "STU001",
  "password": "password123",
  "photo": "base64_image_data",
  "test": "Neuro Care Test",
  "registrationDate": ISODate,
  "testResults": []
}
```

### `approvalrequests`
```json
{
  "_id": ObjectId,
  "requestId": "request_123_abc",
  "studentId": ObjectId,
  "studentName": "Student Name",
  "studentEmail": "student@email.com",
  "studentMobile": "1234567890",
  "testName": "Neuro Care Test",
  "examCode": "ABC123",
  "approved": false,
  "timestamp": ISODate,
  "approvedAt": ISODate
}
```

### `testresults`
```json
{
  "_id": ObjectId,
  "studentId": ObjectId,
  "testName": "Neuro Care Test",
  "answers": [...],
  "totalQuestions": 30,
  "correctAnswers": 25,
  "score": 83.33,
  "submittedAt": ISODate
}
```

### `examlinks`
```json
{
  "_id": ObjectId,
  "code": "ABC123",
  "name": "Exam 1",
  "testName": "Neuro Care Test",
  "testType": "Psychological",
  "expiryDate": ISODate,
  "approved": false,
  "createdAt": ISODate,
  "createdBy": "admin"
}
```

---

## 🔧 Troubleshooting

### MongoDB Connection Error
**Error:** `❌ MongoDB Connection Error`

**Solution:**
1. Check your connection string in `.env`
2. Ensure username and password are correct
3. Check if IP is whitelisted in MongoDB Atlas (IP Whitelist)
4. Verify database name exists

### Students Data Not Showing
**Error:** Data saved in some devices but not appearing in others

**Solution:**
- System is now using MongoDB (cloud), not localStorage
- All data is stored centrally
- Any device can access the same data

### Approval Not Working
**Error:** Admin approval not showing in exam page

**Solution:**
1. Keep MongoDB connected
2. Admin must be logged in and approve requests
3. Exam page polls every 2 seconds for approval
4. Check browser console for errors

---

## ✅ Checklist

- [ ] MongoDB Atlas account created
- [ ] Cluster created
- [ ] Connection string copied
- [ ] `.env` file updated with correct credentials
- [ ] Server starts without errors
- [ ] Registration works
- [ ] Login works
- [ ] Multi-device sync works
- [ ] Admin approval works
- [ ] Exam can be taken

---

## 📞 Support

If you face any issues:
1. Check MongoDB Atlas dashboard
2. View server logs
3. Check browser console (F12)
4. Verify all environment variables in `.env`

**Contact:** 9356519902 or tusharingle5555@gmail.com
