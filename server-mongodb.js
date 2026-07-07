const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();

// ==================== MIDDLEWARE ====================
app.use(cors());
app.use(express.static(path.join(__dirname)));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// ==================== MONGODB SETUP ====================
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://testuser:testpass@testcluster.mongodb.net/neuro-care-test?retryWrites=true&w=majority';
const safeMongoUri = MONGODB_URI.replace(/(mongodb(?:\+srv)?:\/\/[^:]+:)([^@]+)(@)/, '$1*****$3');
console.log('Using MongoDB URI:', safeMongoUri);

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.log('❌ MongoDB Connection Error:', err.message));

// ==================== SCHEMAS ====================

// Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  age: String,
  email: String,
  mobile: String,
  studentid: { type: String, unique: true },
  password: String,
  photo: String,
  test: String,
  registrationDate: { type: Date, default: Date.now },
  testResults: [
    {
      testName: String,
      score: Number,
      date: Date
    }
  ]
});

// Approval Request Schema
const approvalSchema = new mongoose.Schema({
  requestId: { type: String, unique: true },
  studentId: String,
  studentName: String,
  studentEmail: String,
  studentMobile: String,
  testName: String,
  examCode: String,
  approved: { type: Boolean, default: false },
  timestamp: { type: Date, default: Date.now },
  approvedAt: Date
});

// Test Result Schema
const testResultSchema = new mongoose.Schema({
  studentId: String,
  testName: String,
  answers: Array,
  questions: Array,
  totalQuestions: Number,
  correctAnswers: Number,
  score: Number,
  percentage: Number,
  startedAt: Date,
  submittedAt: { type: Date, default: Date.now },
  timeSpent: Number
});

// Exam Link Schema
const examLinkSchema = new mongoose.Schema({
  code: { type: String, unique: true },
  name: String,
  testName: String,
  testType: String,
  expiryDate: Date,
  approved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  createdBy: String
});

// ==================== MODELS ====================
const Student = mongoose.model('Student', studentSchema);
const ApprovalRequest = mongoose.model('ApprovalRequest', approvalSchema);
const TestResult = mongoose.model('TestResult', testResultSchema);
const ExamLink = mongoose.model('ExamLink', examLinkSchema);
const ObjectId = mongoose.Types.ObjectId;
const DATA_FILE = path.join(__dirname, 'data.json');

function readDataFile() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(raw);
    }
  } catch (error) {
    console.warn('⚠️ Could not read data.json:', error.message);
  }
  return { students: {}, approvalRequests: {}, testResults: {}, examLinks: {}, adminPassword: '1234' };
}

function getFallbackStudentStore() {
  const data = readDataFile();
  return data.students || {};
}

function getFallbackTestResultStore() {
  const data = readDataFile();
  return data.testResults || {};
}

function flattenFallbackResults(studentId) {
  const store = getFallbackTestResultStore();
  const raw = store[studentId];
  if (!raw) return [];
  if (Array.isArray(raw)) {
    return raw;
  }
  if (typeof raw === 'object') {
    return Object.values(raw).flatMap(item => Array.isArray(item) ? item : []);
  }
  return [];
}

// ==================== STATIC ROUTES ====================
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/admin-login', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin-login.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard.html'));
});

app.get('/test', (req, res) => {
  res.sendFile(path.join(__dirname, 'test.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

app.get('/exam-join', (req, res) => {
  res.sendFile(path.join(__dirname, 'exam-join.html'));
});

app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'home.html'));
});

// ==================== STUDENT API ENDPOINTS ====================

// Register student
app.post('/api/student/register', async (req, res) => {
  try {
    const { name, age, email, mobile, studentid, password, photo, test } = req.body;

    if (!name || !studentid || !password) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const existingStudent = await Student.findOne({ studentid });
    if (existingStudent) {
      return res.status(400).json({ success: false, message: 'Student ID already exists' });
    }

    const student = new Student({
      name,
      age,
      email,
      mobile,
      studentid,
      password,
      photo: photo ? photo.substring(0, 100000) : null,
      test,
      testResults: []
    });

    await student.save();
    res.json({ success: true, message: 'Student registered successfully', student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Login student
app.post('/api/student/login', async (req, res) => {
  try {
    const { studentid, password } = req.body;

    const student = await Student.findOne({ studentid });
    if (!student || student.password !== password) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    res.json({ success: true, student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ==================== APPROVAL REQUEST ENDPOINTS ====================

// Create approval request
app.post('/api/approval/create', async (req, res) => {
  try {
    const { requestId, studentId, studentName, studentEmail, studentMobile, testName, examCode } = req.body;

    if (!requestId) {
      return res.status(400).json({ success: false, message: 'Missing requestId' });
    }

    const approval = new ApprovalRequest({
      requestId,
      studentId,
      studentName,
      studentEmail,
      studentMobile,
      testName,
      examCode,
      approved: false
    });

    await approval.save();
    res.json({ success: true, message: 'Approval request created' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Check approval status
app.get('/api/approval/:requestId', async (req, res) => {
  try {
    const { requestId } = req.params;
    const request = await ApprovalRequest.findOne({ requestId });

    if (!request) {
      return res.status(404).json({ success: false, approved: false, message: 'Request not found' });
    }

    res.json({ success: true, approved: request.approved, timestamp: request.timestamp });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all pending approvals (for admin)
app.get('/api/approvals/pending', async (req, res) => {
  try {
    const pending = await ApprovalRequest.find({ approved: false }).sort({ timestamp: -1 });
    res.json({ success: true, pending });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Approve request (admin action)
app.post('/api/approval/:requestId/approve', async (req, res) => {
  try {
    const { requestId } = req.params;
    const request = await ApprovalRequest.findOneAndUpdate(
      { requestId },
      { approved: true, approvedAt: new Date() },
      { new: true }
    );

    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    res.json({ success: true, message: 'Request approved', request });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Reject request (admin action)
app.post('/api/approval/:requestId/reject', async (req, res) => {
  try {
    const { requestId } = req.params;
    await ApprovalRequest.findOneAndDelete({ requestId });
    res.json({ success: true, message: 'Request rejected' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ==================== EXAM LINK ENDPOINTS ====================

// Generate exam link
app.post('/api/exam/generate-link', async (req, res) => {
  try {
    const { name, testName, testType, expiryDate } = req.body;

    if (!name || !testName || !testType) {
      return res.status(400).json({ success: false, message: 'Missing exam details' });
    }

    const code = Math.random().toString(36).substring(2, 8).toUpperCase();

    const examLink = new ExamLink({
      code,
      name,
      testName,
      testType,
      expiryDate,
      approved: false,
      createdBy: 'admin'
    });

    await examLink.save();

    const PORT = process.env.PORT || 3000;
    res.json({
      success: true,
      code,
      link: `${process.env.DEPLOY_URL || `http://localhost:${PORT}`}/exam-join.html?code=${code}`
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get exam link details
app.get('/api/exam/link/:code', async (req, res) => {
  try {
    const { code } = req.params;
    const examData = await ExamLink.findOne({ code });

    if (!examData) {
      return res.status(404).json({ success: false, message: 'Exam link not found or expired' });
    }

    res.json({ success: true, exam: examData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all exam links (for admin)
app.get('/api/exam/links', async (req, res) => {
  try {
    const links = await ExamLink.find().sort({ createdAt: -1 });
    res.json({ success: true, links });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ==================== TEST RESULT ENDPOINTS ====================

// Submit test result
app.post('/api/test/submit', async (req, res) => {
  try {
    const { studentId, testName, answers, questions, totalQuestions, correctAnswers, score, percentage, startedAt, submittedAt, timeSpent } = req.body;

    if (!studentId || !testName) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const result = new TestResult({
      studentId,
      testName,
      answers,
      questions,
      totalQuestions,
      correctAnswers,
      score: parseFloat(score),
      percentage: percentage !== undefined ? parseFloat(percentage) : parseFloat(score),
      startedAt: startedAt ? new Date(startedAt) : undefined,
      submittedAt: submittedAt ? new Date(submittedAt) : new Date(),
      timeSpent: timeSpent ? Number(timeSpent) : undefined
    });

    await result.save();

    // Update student record
    await Student.findOneAndUpdate(
      { studentid: studentId },
      {
        $push: {
          testResults: {
            testName,
            score: parseFloat(score),
            percentage: percentage !== undefined ? parseFloat(percentage) : parseFloat(score),
            date: submittedAt ? new Date(submittedAt).toLocaleString() : new Date().toLocaleString()
          }
        }
      },
      { new: true }
    );

    res.json({ success: true, message: 'Test result submitted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get test results for student
app.get('/api/test/results/:studentId', async (req, res) => {
  try {
    const { studentId } = req.params;
    const results = await TestResult.find({ studentId }).sort({ submittedAt: -1 });
    const mongoResults = Array.isArray(results)
      ? results.map(result => (result && result.toObject ? result.toObject() : result))
      : [];
    const fallbackResults = flattenFallbackResults(studentId);
    const mergedResults = [...mongoResults];

    fallbackResults.forEach(result => {
      const duplicate = mergedResults.some(r =>
        r.testName === result.testName && String(r.date) === String(result.date) && String(r.score) === String(result.score)
      );
      if (!duplicate) mergedResults.push(result);
    });

    res.json({ success: true, results: mergedResults });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ==================== ADMIN ENDPOINTS ====================

// Admin login
app.post('/api/admin/login', async (req, res) => {
  try {
    const { password } = req.body;

    if (password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ success: false, message: 'Invalid admin password' });
    }

    res.json({ success: true, message: 'Admin authenticated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get dashboard data
app.get('/api/admin/dashboard', async (req, res) => {
  try {
    const students = await Student.find();
    const pendingApprovals = await ApprovalRequest.find({ approved: false });
    const completedTests = await TestResult.find();

    res.json({
      success: true,
      stats: {
        totalStudents: students.length,
        pendingApprovals: pendingApprovals.length,
        totalTests: completedTests.length,
        approvals: pendingApprovals
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Search students
app.get('/api/admin/students/search', async (req, res) => {
  try {
    const { query } = req.query;
    const students = await Student.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { studentid: { $regex: query, $options: 'i' } }
      ]
    });

    res.json({ success: true, students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all students
app.get('/api/admin/students', async (req, res) => {
  try {
    let students = await Student.find().sort({ registrationDate: -1 });
    const fallbackStudents = Object.values(getFallbackStudentStore());
    const fallbackTestResultsStore = getFallbackTestResultStore();

    const mergedStudents = [];
    const seenIds = new Set();

    students.forEach(student => {
      const plain = student && student.toObject ? student.toObject() : student;
      const studentId = plain.studentid;
      const fallbackResults = flattenFallbackResults(studentId);
      const currentResults = Array.isArray(plain.testResults) ? plain.testResults : [];
      const mergedResults = [...currentResults];
      fallbackResults.forEach(result => {
        const duplicate = mergedResults.some(r =>
          r.testName === result.testName && String(r.date) === String(result.date) && String(r.score) === String(result.score)
        );
        if (!duplicate) mergedResults.push(result);
      });
      mergedStudents.push({
        ...plain,
        testResults: mergedResults,
        _id: plain._id?.toString?.() || plain.studentid || plain._id
      });
      if (studentId) seenIds.add(studentId);
    });

    fallbackStudents.forEach(fallback => {
      if (!fallback || !fallback.studentid || seenIds.has(fallback.studentid)) return;
      const studentId = fallback.studentid;
      const currentResults = Array.isArray(fallback.testResults) ? fallback.testResults : [];
      const fallbackResults = flattenFallbackResults(studentId);
      const mergedResults = [...currentResults];
      fallbackResults.forEach(result => {
        const duplicate = mergedResults.some(r =>
          r.testName === result.testName && String(r.date) === String(result.date) && String(r.score) === String(result.score)
        );
        if (!duplicate) mergedResults.push(result);
      });
      mergedStudents.push({
        ...fallback,
        testResults: mergedResults,
        _id: fallback._id || fallback.studentid
      });
    });

    res.json({ success: true, students: mergedStudents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete single student by studentid or _id (admin)
app.delete('/api/admin/student/:studentId', async (req, res) => {
  try {
    const { studentId } = req.params;
    if (!studentId) return res.status(400).json({ success: false, message: 'Missing studentId' });

    let query = { studentid: studentId };
    if (ObjectId.isValid(studentId)) {
      query = { $or: [{ studentid: studentId }, { _id: ObjectId(studentId) }] };
    }

    const deleted = await Student.findOneAndDelete(query);
    if (deleted) {
      await TestResult.deleteMany({ studentId: deleted.studentid });
      return res.json({ success: true, message: 'Student deleted' });
    }

    res.status(404).json({ success: false, message: 'Student not found' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Clear all students, test results and approvals (admin)
app.delete('/api/admin/students', async (req, res) => {
  try {
    await Student.deleteMany({});
    await TestResult.deleteMany({});
    await ApprovalRequest.deleteMany({});
    await ExamLink.deleteMany({});

    res.json({ success: true, message: 'All student data cleared' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ==================== ERROR HANDLING ====================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server error', error: err.message });
});

// ==================== START SERVER ====================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Neuro Care Test Server running on port ${PORT}`);
  console.log(`🌐 Home: http://localhost:${PORT}`);
  console.log(`📊 Admin Dashboard: http://localhost:${PORT}/dashboard`);
  console.log(`📝 MongoDB Connected`);
});

module.exports = app;
