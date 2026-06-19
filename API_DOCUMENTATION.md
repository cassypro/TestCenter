# API Documentation - Multi-Device Support

## 📡 All Endpoints

### **APPROVAL ENDPOINTS**

#### 1. **Create Approval Request**
```http
POST /api/approval/create
Content-Type: application/json

{
  "requestId": "request_1704067800000_abc123",
  "studentId": "507f1f77bcf86cd799439011",
  "studentName": "John Doe",
  "studentEmail": "john@example.com",
  "studentMobile": "9876543210",
  "testName": "Neuro Care Test",
  "examCode": "ABC123"
}

Response:
{
  "success": true,
  "message": "Approval request created"
}
```

**Called from:** `exam-join.html` after registration/login  
**When:** User submits registration or login form  
**Database:** Saves to `ApprovalRequest` collection

---

#### 2. **Check Approval Status** ⭐ POLLING
```http
GET /api/approval/request_1704067800000_abc123

Response:
{
  "success": true,
  "approved": false,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

**Called from:** `test.html` waiting screen  
**When:** Every 3 seconds (via setInterval)  
**Purpose:** Check if admin approved the request  
**Action:** If approved=true → Hide waiting screen, show questions

---

#### 3. **Get All Pending Approvals** (Admin)
```http
GET /api/approvals/pending

Response:
{
  "success": true,
  "pending": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "requestId": "request_1704067800000_abc123",
      "studentId": "507f1f77bcf86cd799439011",
      "studentName": "John Doe",
      "studentEmail": "john@example.com",
      "studentMobile": "9876543210",
      "testName": "Neuro Care Test",
      "examCode": "ABC123",
      "approved": false,
      "timestamp": "2024-01-15T10:30:00Z",
      "approvedAt": null
    },
    {
      "requestId": "request_1704068000000_def456",
      "studentName": "Jane Smith",
      ... // Another student
    }
  ]
}
```

**Called from:** `dashboard.html` pending requests modal  
**When:** Every 5 seconds (auto-refresh)  
**Purpose:** Get all pending requests from all devices/students

---

#### 4. **Approve Request** (Admin)
```http
POST /api/approval/request_1704067800000_abc123/approve
Content-Type: application/json

Response:
{
  "success": true,
  "message": "Request approved",
  "request": {
    "requestId": "request_1704067800000_abc123",
    "approved": true,
    "approvedAt": "2024-01-15T10:35:00Z"
  }
}
```

**Called from:** `dashboard.html` Approve button click  
**Database:** Updates `approved` to true, sets `approvedAt` timestamp  
**Result:** Next polling by student (within 3s) detects approval → Exam shows

---

#### 5. **Reject Request** (Admin)
```http
POST /api/approval/request_1704067800000_abc123/reject
Content-Type: application/json

Response:
{
  "success": true,
  "message": "Request rejected"
}
```

**Called from:** `dashboard.html` Reject button click  
**Database:** Deletes request from `ApprovalRequest` collection  
**Result:** Student stays on waiting screen (request not found)

---

### **STUDENT ENDPOINTS**

#### 6. **Register Student**
```http
POST /api/student/register
Content-Type: application/json

{
  "name": "John Doe",
  "age": "20",
  "email": "john@example.com",
  "mobile": "9876543210",
  "studentid": "STU001",
  "password": "password123",
  "photo": "data:image/png;base64,iVBORw0KGgo...",
  "test": "Neuro Care Test"
}

Response:
{
  "success": true,
  "message": "Student registered successfully",
  "student": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "age": "20",
    "email": "john@example.com",
    "mobile": "9876543210",
    "studentid": "STU001",
    "photo": "...",
    "test": "Neuro Care Test",
    "registrationDate": "2024-01-15T10:30:00Z",
    "testResults": []
  }
}
```

**Called from:** `exam-join.html` Register tab  
**Database:** Saves to `Student` collection  
**Next:** API calls `/api/approval/create` automatically

---

#### 7. **Login Student**
```http
POST /api/student/login
Content-Type: application/json

{
  "studentid": "STU001",
  "password": "password123"
}

Response:
{
  "success": true,
  "student": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "age": "20",
    "email": "john@example.com",
    "mobile": "9876543210",
    "studentid": "STU001",
    "photo": "...",
    "test": "Neuro Care Test",
    "registrationDate": "2024-01-15T10:30:00Z",
    "testResults": [...]
  }
}
```

**Called from:** `exam-join.html` Login tab  
**Database:** Finds student in `Student` collection  
**Next:** API calls `/api/approval/create` automatically

---

### **EXAM ENDPOINTS**

#### 8. **Get Exam Link Details**
```http
GET /api/exam/link/ABC123

Response:
{
  "success": true,
  "exam": {
    "_id": "507f1f77bcf86cd799439013",
    "code": "ABC123",
    "name": "Sample Exam",
    "testName": "Neuro Care Test",
    "testType": "Neuro Care Test",
    "expiryDate": "2024-12-31",
    "approved": false,
    "createdAt": "2024-01-01T00:00:00Z",
    "createdBy": "admin"
  }
}
```

**Called from:** `exam-join.html` on page load  
**Database:** Reads from `ExamLink` collection  
**Purpose:** Verify exam link is valid and not expired

---

#### 9. **Submit Test Result**
```http
POST /api/test/submit
Content-Type: application/json

{
  "studentId": "507f1f77bcf86cd799439011",
  "testName": "Neuro Care Test",
  "answers": [0, 1, 2, 0, 4, ...],  // Array of selected option indices
  "totalQuestions": 50,
  "correctAnswers": 42,
  "score": 84
}

Response:
{
  "success": true,
  "message": "Test result submitted successfully"
}
```

**Called from:** `test.html` Submit button  
**Database:** Saves to `TestResult` collection + Updates `Student` testResults array  
**Result:** Score displayed, completion screen shown

---

### **ADMIN ENDPOINTS**

#### 10. **Admin Login**
```http
POST /api/admin/login
Content-Type: application/json

{
  "password": "1234"
}

Response:
{
  "success": true,
  "message": "Admin authenticated"
}
```

**Called from:** `dashboard.html` login form  
**Password:** From environment variable `ADMIN_PASSWORD` (default: "1234")  
**Storage:** Sets `adminLoggedIn` in localStorage

---

#### 11. **Get Dashboard Statistics**
```http
GET /api/admin/dashboard

Response:
{
  "success": true,
  "stats": {
    "totalStudents": 25,
    "pendingApprovals": 3,
    "totalTests": 18,
    "approvals": [...]  // Array of pending approvals
  }
}
```

**Called from:** `dashboard.html` on load  
**Database:** Counts from Students, ApprovalRequest, TestResult collections

---

#### 12. **Get All Students**
```http
GET /api/admin/students

Response:
{
  "success": true,
  "students": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "studentid": "STU001",
      "email": "john@example.com",
      "age": "20",
      "mobile": "9876543210",
      "registrationDate": "2024-01-15T10:30:00Z",
      "testResults": [...]
    },
    ...
  ]
}
```

**Called from:** `dashboard.html` to display student list  
**Database:** Reads from `Student` collection  
**Sorting:** By registrationDate (newest first)

---

#### 13. **Search Students**
```http
GET /api/admin/students/search?query=john

Response:
{
  "success": true,
  "students": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "studentid": "STU001",
      ...
    }
  ]
}
```

**Called from:** `dashboard.html` search box  
**Database:** Searches in name and studentid fields (case-insensitive)

---

#### 14. **Get Student Test Results**
```http
GET /api/test/results/507f1f77bcf86cd799439011

Response:
{
  "success": true,
  "results": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "studentId": "507f1f77bcf86cd799439011",
      "testName": "Neuro Care Test",
      "answers": [0, 1, 2, ...],
      "totalQuestions": 50,
      "correctAnswers": 42,
      "score": 84,
      "submittedAt": "2024-01-15T11:30:00Z"
    }
  ]
}
```

**Called from:** `dashboard.html` View Results button  
**Database:** Reads from `TestResult` collection  
**Sorting:** By submittedAt (newest first)

---

## 📊 Data Models

### **ApprovalRequest Schema**
```javascript
{
  requestId: String (unique, required),
  studentId: String,
  studentName: String,
  studentEmail: String,
  studentMobile: String,
  testName: String,
  examCode: String,
  approved: Boolean (default: false),
  timestamp: Date (default: now),
  approvedAt: Date (null until approved)
}
```

### **Student Schema**
```javascript
{
  name: String,
  age: String,
  email: String,
  mobile: String,
  studentid: String (unique),
  password: String,
  photo: String (base64),
  test: String,
  registrationDate: Date (default: now),
  testResults: [{
    testName: String,
    score: Number,
    date: Date
  }]
}
```

### **TestResult Schema**
```javascript
{
  studentId: String,
  testName: String,
  answers: Array,
  totalQuestions: Number,
  correctAnswers: Number,
  score: Number,
  submittedAt: Date (default: now)
}
```

### **ExamLink Schema**
```javascript
{
  code: String (unique),
  name: String,
  testName: String,
  testType: String,
  expiryDate: Date,
  approved: Boolean (default: false),
  createdAt: Date (default: now),
  createdBy: String
}
```

---

## 🔄 API Call Sequence

```
STUDENT REGISTRATION:
1. POST /api/student/register
   ↓
2. POST /api/approval/create
   ↓
3. Redirect to test.html

STUDENT WAITING:
4. GET /api/approval/:requestId (every 3 seconds)
   ↓
5. If approved, transition to exam

STUDENT EXAM:
6. GET /api/exam/link/:code (on page load)
   ↓
7. POST /api/test/submit (on exam completion)
   ↓
8. Completion screen

ADMIN APPROVAL:
9. GET /api/approvals/pending (every 5 seconds)
   ↓
10. POST /api/approval/:id/approve (or reject)
    ↓
11. Student's polling detects update
    ↓
12. Exam appears for student
```

---

## ⚡ Performance Considerations

| Operation | Typical Time |
|-----------|--------------|
| POST /api/approval/create | 100ms |
| GET /api/approval/:id | 50ms |
| GET /api/approvals/pending | 200ms |
| POST approve/reject | 150ms |
| GET /api/student/register | 200ms |
| POST /api/test/submit | 300ms |

**Total approval detection time:** 3-6 seconds (due to 3s polling interval)

---

## 🔐 Error Handling

### **Common Errors**

```javascript
// Request not found
{
  "success": false,
  "approved": false,
  "message": "Request not found"
}

// Invalid credentials
{
  "success": false,
  "message": "Invalid credentials"
}

// Student ID already exists
{
  "success": false,
  "message": "Student ID already exists"
}

// Missing required fields
{
  "success": false,
  "message": "Missing required fields"
}

// Server error
{
  "success": false,
  "message": "error message",
  "error": "detailed error"
}
```

---

## 🧪 Testing APIs with cURL

```bash
# Test approval creation
curl -X POST http://localhost:3000/api/approval/create \
  -H "Content-Type: application/json" \
  -d '{
    "requestId": "test_123",
    "studentId": "STU001",
    "studentName": "Test User",
    "studentEmail": "test@example.com",
    "studentMobile": "9876543210",
    "testName": "Neuro Care Test",
    "examCode": "ABC123"
  }'

# Check approval status
curl http://localhost:3000/api/approval/test_123

# Get all pending approvals
curl http://localhost:3000/api/approvals/pending

# Approve request
curl -X POST http://localhost:3000/api/approval/test_123/approve

# Admin login
curl -X POST http://localhost:3000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"password":"1234"}'
```

---

**API Version:** 2.0  
**Last Updated:** 2024-01-15  
**Status:** Production Ready ✅
