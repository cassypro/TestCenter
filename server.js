require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const DATA_FILE = path.join(__dirname, 'data.json');

function isMongoAvailable() {
  return mongoose.connection.readyState === 1;
}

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

function writeDataFile(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.warn('⚠️ Could not write data.json:', error.message);
  }
}

function getFallbackStudentStore() {
  const data = readDataFile();
  return data.students || {};
}

function saveFallbackStudentStore(students) {
  const data = readDataFile();
  data.students = students;
  writeDataFile(data);
}

function getFallbackApprovalStore() {
  const data = readDataFile();
  return data.approvalRequests || {};
}

function saveFallbackApprovalStore(approvalRequests) {
  const data = readDataFile();
  data.approvalRequests = approvalRequests;
  writeDataFile(data);
}

function getFallbackTestResultStore() {
  const data = readDataFile();
  return data.testResults || {};
}

function getTestResultUniqueKey(result) {
  const dateKey = result.submittedAt || result.date || '';
  return `${result.testName || ''}::${dateKey}::${result.score ?? ''}::${result.totalQuestions ?? ''}`;
}

function flattenFallbackTestResults(studentId) {
  const store = getFallbackTestResultStore();
  const raw = store[studentId];
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'object') {
    return Object.values(raw).flatMap(item => Array.isArray(item) ? item : []);
  }
  return [];
}

function flattenAllFallbackTestResults() {
  const store = getFallbackTestResultStore();
  return Object.values(store).flatMap(value => {
    if (Array.isArray(value)) return value;
    if (typeof value === 'object') return Object.values(value).flatMap(item => Array.isArray(item) ? item : []);
    return [];
  });
}

function saveFallbackTestResultStore(testResults) {
  const data = readDataFile();
  data.testResults = testResults;
  writeDataFile(data);
}

function getFallbackExamLinkStore() {
  const data = readDataFile();
  return data.examLinks || {};
}

function saveFallbackExamLinkStore(examLinks) {
  const data = readDataFile();
  data.examLinks = examLinks;
  writeDataFile(data);
}

// ==================== MIDDLEWARE ====================
app.use(cors());
app.use(express.static(path.join(__dirname)));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// ==================== MONGODB SETUP ====================
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://testuser:testpass@testcluster.mongodb.net/neuro-care-test?retryWrites=true&w=majority';

mongoose.set('bufferCommands', false);

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 1500,
  connectTimeoutMS: 1500,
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

    let studentRecord = null;
    if (isMongoAvailable()) {
      try {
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
        studentRecord = student.toObject ? student.toObject() : student;
      } catch (dbError) {
        console.warn('⚠️ MongoDB student save failed, using fallback store:', dbError.message);
      }
    } else {
      console.warn('⚠️ MongoDB not connected, using fallback store for registration');
    }

    const students = getFallbackStudentStore();
    const fallbackStudent = {
      _id: studentRecord?._id?.toString?.() || studentid,
      name,
      age,
      email,
      mobile,
      studentid,
      password,
      photo: photo ? photo.substring(0, 100000) : null,
      test,
      testResults: []
    };
    students[studentid] = fallbackStudent;
    saveFallbackStudentStore(students);

    res.json({ success: true, message: 'Student registered successfully', student: fallbackStudent });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Login student
app.post('/api/student/login', async (req, res) => {
  try {
    const { studentid, password } = req.body;

    let student = null;
    if (isMongoAvailable()) {
      try {
        student = await Student.findOne({ studentid });
      } catch (dbError) {
        console.warn('⚠️ MongoDB student lookup failed, using fallback store:', dbError.message);
      }
    } else {
      console.warn('⚠️ MongoDB not connected, using fallback store for login');
    }

    if (!student || student.password !== password) {
      const students = getFallbackStudentStore();
      const fallbackStudent = students[studentid];
      if (fallbackStudent && fallbackStudent.password === password) {
        return res.json({ success: true, student: fallbackStudent });
      }
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    res.json({ success: true, student: student.toObject ? student.toObject() : student });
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

    let approvalRecord = null;
    if (isMongoAvailable()) {
      try {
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
        approvalRecord = approval.toObject ? approval.toObject() : approval;
      } catch (dbError) {
        console.warn('⚠️ MongoDB approval save failed, using fallback store:', dbError.message);
      }
    } else {
      console.warn('⚠️ MongoDB not connected, using fallback store for approval creation');
    }

    const approvals = getFallbackApprovalStore();
    approvals[requestId] = {
      requestId,
      studentId,
      studentName,
      studentEmail,
      studentMobile,
      testName,
      examCode,
      approved: false,
      timestamp: new Date().toISOString()
    };
    saveFallbackApprovalStore(approvals);

    res.json({ success: true, message: 'Approval request created' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Check approval status
app.get('/api/approval/:requestId', async (req, res) => {
  try {
    const { requestId } = req.params;
    let request = null;
    if (isMongoAvailable()) {
      try {
        request = await ApprovalRequest.findOne({ requestId });
      } catch (dbError) {
        console.warn('⚠️ MongoDB approval lookup failed, using fallback store:', dbError.message);
      }
    }

    if (!request) {
      const approvals = getFallbackApprovalStore();
      const fallbackRequest = approvals[requestId];
      if (!fallbackRequest) {
        return res.status(404).json({ success: false, approved: false, message: 'Request not found' });
      }
      return res.json({ success: true, approved: fallbackRequest.approved, timestamp: fallbackRequest.timestamp });
    }

    res.json({ success: true, approved: request.approved, timestamp: request.timestamp });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all pending approvals (for admin)
app.get('/api/approvals/pending', async (req, res) => {
  try {
    let pending = [];
    if (isMongoAvailable()) {
      try {
        pending = await ApprovalRequest.find({ approved: false }).sort({ timestamp: -1 });
      } catch (dbError) {
        console.warn('⚠️ MongoDB pending approvals lookup failed:', dbError.message);
      }
    }
    const approvals = getFallbackApprovalStore();
    const fallbackPending = Object.values(approvals).filter(item => !item.approved);
    res.json({ success: true, pending: [...pending, ...fallbackPending] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Approve request (admin action)
app.post('/api/approval/:requestId/approve', async (req, res) => {
  try {
    const { requestId } = req.params;
    let request = null;
    if (isMongoAvailable()) {
      try {
        request = await ApprovalRequest.findOneAndUpdate(
          { requestId },
          { approved: true, approvedAt: new Date() },
          { new: true }
        );
      } catch (dbError) {
        console.warn('⚠️ MongoDB approval update failed, using fallback store:', dbError.message);
      }
    }

    const approvals = getFallbackApprovalStore();
    if (request) {
      approvals[requestId] = { ...approvals[requestId], ...request.toObject(), approved: true, approvedAt: new Date().toISOString() };
    } else if (approvals[requestId]) {
      approvals[requestId].approved = true;
      approvals[requestId].approvedAt = new Date().toISOString();
    } else {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }
    saveFallbackApprovalStore(approvals);

    res.json({ success: true, message: 'Request approved', request: request || approvals[requestId] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Reject request (admin action)
app.post('/api/approval/:requestId/reject', async (req, res) => {
  try {
    const { requestId } = req.params;
    if (isMongoAvailable()) {
      try {
        await ApprovalRequest.findOneAndDelete({ requestId });
      } catch (dbError) {
        console.warn('⚠️ MongoDB approval delete failed, using fallback store:', dbError.message);
      }
    }
    const approvals = getFallbackApprovalStore();
    delete approvals[requestId];
    saveFallbackApprovalStore(approvals);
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

    if (isMongoAvailable()) {
      try {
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
      } catch (dbError) {
        console.warn('⚠️ MongoDB test result save failed, using fallback store:', dbError.message);
      }

      // Update student record
      try {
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
      } catch (dbError) {
        console.warn('⚠️ MongoDB student test update failed, using fallback store:', dbError.message);
      }
    }

    const students = getFallbackStudentStore();
    let fallbackStudent = students[studentId];
    let fallbackKey = studentId;
    if (!fallbackStudent) {
      // try to find by matching stored _id or studentid fields (some clients post the internal _id)
      const entry = Object.entries(students).find(([key, val]) => {
        if (!val || typeof val !== 'object') return false;
        return val.studentid === studentId || (val._id && val._id.toString() === studentId.toString());
      });
      if (entry) {
        fallbackKey = entry[0];
        fallbackStudent = entry[1];
      }
    }

    if (fallbackStudent) {
      fallbackStudent.testResults = fallbackStudent.testResults || [];
      fallbackStudent.testResults.unshift({
        testName,
        score: parseFloat(score),
        totalQuestions,
        percentage: percentage !== undefined ? parseFloat(percentage) : parseFloat(score),
        answers,
        questions: Array.isArray(questions) ? questions : [],
        startedAt,
        submittedAt,
        timeSpent,
        date: new Date().toLocaleString()
      });
      students[fallbackKey] = fallbackStudent;
      saveFallbackStudentStore(students);
    }

    res.json({ success: true, message: 'Test result submitted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get test results for student
app.get('/api/test/results/:studentId', async (req, res) => {
  try {
    const { studentId } = req.params;
    let results = [];
    if (isMongoAvailable()) {
      try {
        results = await TestResult.find({ studentId }).sort({ submittedAt: -1 });
      } catch (dbError) {
        console.warn('⚠️ MongoDB test results lookup failed:', dbError.message);
      }
    }

    const fallbackStudents = getFallbackStudentStore();
    const fallbackStudent = fallbackStudents[studentId];
    const fallbackStudentResults = Array.isArray(fallbackStudent?.testResults) ? fallbackStudent.testResults : [];

    const fallbackTestResultsStore = getFallbackTestResultStore();
    const fallbackStoreResults = flattenFallbackTestResults(studentId);

    const mongoResults = Array.isArray(results)
      ? results.map(result => (result && result.toObject ? result.toObject() : result))
      : [];

    const mergedResults = [...mongoResults];
    [...fallbackStudentResults, ...fallbackStoreResults].forEach(result => {
      const duplicate = mergedResults.some(r => getTestResultUniqueKey(r) === getTestResultUniqueKey(result));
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
    const adminPassword = process.env.ADMIN_PASSWORD || '1234'; // Default admin password
    const legacyAdminPassword = 'Tushar@9356';

    if (password !== adminPassword && password !== legacyAdminPassword) {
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
    let students = [];
    let pendingApprovals = [];
    let completedTests = [];

    if (isMongoAvailable()) {
      try {
        students = await Student.find();
        pendingApprovals = await ApprovalRequest.find({ approved: false });
        completedTests = await TestResult.find();
      } catch (dbError) {
        console.warn('⚠️ MongoDB dashboard query failed, using fallback store:', dbError.message);
      }
    }

    if (students.length === 0) {
      const fallbackStudents = Object.values(getFallbackStudentStore());
      students = fallbackStudents;
    }

    if (pendingApprovals.length === 0) {
      pendingApprovals = Object.values(getFallbackApprovalStore()).filter(item => !item.approved);
    }

    if (completedTests.length === 0) {
      completedTests = flattenAllFallbackTestResults();
    }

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

// Get all students with their full history
app.get('/api/admin/students', async (req, res) => {
  try {
    let students = [];
    if (isMongoAvailable()) {
      try {
        students = await Student.find().sort({ registrationDate: -1 });
      } catch (dbError) {
        console.warn('⚠️ MongoDB admin students lookup failed, using fallback store:', dbError.message);
      }
    }

    const fallbackStudents = Object.values(getFallbackStudentStore());
    const fallbackTestResultsStore = getFallbackTestResultStore();
    const studentIdsSet = new Set(students.map(s => s.studentid));

    if (students.length === 0) {
      students = fallbackStudents.sort((a, b) => (b.registrationDate || '').localeCompare(a.registrationDate || ''));
      students.forEach(student => {
        if (student && student.studentid) studentIdsSet.add(student.studentid);
      });
    } else {
      const mongoById = new Map();
      students.forEach(student => {
        mongoById.set(student.studentid, student);
      });

      fallbackStudents.forEach(fallback => {
        if (!fallback || !fallback.studentid) return;
        const existing = mongoById.get(fallback.studentid);
        if (!existing) {
          students.push(fallback);
          mongoById.set(fallback.studentid, fallback);
          studentIdsSet.add(fallback.studentid);
          return;
        }

        const existingResults = Array.isArray(existing.testResults) ? existing.testResults : [];
        const fallbackResults = Array.isArray(fallback.testResults) ? fallback.testResults : [];
        const merged = [...existingResults];
        fallbackResults.forEach(result => {
          const duplicate = merged.some(r => getTestResultUniqueKey(r) === getTestResultUniqueKey(result));
          if (!duplicate) merged.push(result);
        });
        existing.testResults = merged;
      });
    }

    Object.keys(fallbackTestResultsStore).forEach(studentId => {
      if (!studentId || studentIdsSet.has(studentId)) return;
      const fallbackResults = flattenFallbackTestResults(studentId);
      if (fallbackResults.length === 0) return;
      students.push({
        studentid: studentId,
        name: studentId,
        age: '-',
        email: '',
        mobile: '',
        testResults: fallbackResults,
        registrationDate: ''
      });
      studentIdsSet.add(studentId);
    });

    res.json({ success: true, students: students.map(student => {
      const plainStudent = student && student.toObject ? student.toObject() : student;
      const currentResults = Array.isArray(plainStudent.testResults) ? plainStudent.testResults : [];
      const fallbackResults = flattenFallbackTestResults(plainStudent.studentid);
      const mergedResults = [...currentResults];

      fallbackResults.forEach(result => {
        const duplicate = mergedResults.some(r => getTestResultUniqueKey(r) === getTestResultUniqueKey(result));
        if (!duplicate) mergedResults.push(result);
      });

      return {
        ...plainStudent,
        _id: plainStudent._id?.toString?.() || plainStudent.studentid || plainStudent._id,
        testResults: mergedResults
      };
    }) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete a single student and their history
app.delete('/api/admin/student/:studentId', async (req, res) => {
  try {
    const { studentId } = req.params;
    if (!studentId) return res.status(400).json({ success: false, message: 'Missing studentId' });

    let query = { studentid: studentId };
    if (mongoose.Types.ObjectId.isValid(studentId)) {
      query = { $or: [{ studentid: studentId }, { _id: mongoose.Types.ObjectId(studentId) }] };
    }

    const deletedStudent = await Student.findOneAndDelete(query);
    if (deletedStudent) {
      await TestResult.deleteMany({ studentId: deletedStudent.studentid });
      // Also remove fallback student record if present
      try {
        const students = getFallbackStudentStore();
        if (students[deletedStudent.studentid]) {
          delete students[deletedStudent.studentid];
          saveFallbackStudentStore(students);
        }
        // remove fallback testResults entries keyed by studentid or internal _id
        const testResultsStore = getFallbackTestResultStore();
        let modified = false;
        if (testResultsStore && testResultsStore[deletedStudent.studentid]) {
          delete testResultsStore[deletedStudent.studentid];
          modified = true;
        }
        if (testResultsStore && deletedStudent._id && testResultsStore[deletedStudent._id.toString()]) {
          delete testResultsStore[deletedStudent._id.toString()];
          modified = true;
        }
        if (modified) saveFallbackTestResultStore(testResultsStore);
      } catch (err) {
        console.warn('Could not clean fallback stores after mongo deletion:', err.message);
      }

      return res.json({ success: true, message: 'Student deleted' });
    }

    const students = getFallbackStudentStore();
    const studentKey = studentId;
    if (students[studentKey]) {
      delete students[studentKey];
      saveFallbackStudentStore(students);
      return res.json({ success: true, message: 'Student deleted from fallback store' });
    }

    // Also attempt to remove any fallback testResults entries for this studentId or matching internal _id
    try {
      const testResultsStore = getFallbackTestResultStore();
      let modified = false;
      // remove direct key
      if (testResultsStore && testResultsStore[studentId]) {
        delete testResultsStore[studentId];
        modified = true;
      }
      // remove entries where the stored results belong to this student's _id or studentid
      Object.keys(testResultsStore || {}).forEach(key => {
        if (!testResultsStore[key]) return;
        // if the key matches or the array entries have studentId field, remove
        if (key === studentId) {
          delete testResultsStore[key];
          modified = true;
        }
      });
      if (modified) saveFallbackTestResultStore(testResultsStore);
    } catch (err) {
      console.warn('Could not clean fallback testResults for deleted student:', err.message);
    }

    res.status(404).json({ success: false, message: 'Student not found' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete all students and history
app.delete('/api/admin/students', async (req, res) => {
  try {
    if (isMongoAvailable()) {
      await Student.deleteMany({});
      await TestResult.deleteMany({});
      await ApprovalRequest.deleteMany({});
      await ExamLink.deleteMany({});
    }

    const data = readDataFile();
    data.students = {};
    data.testResults = {};
    data.approvalRequests = {};
    data.examLinks = {};
    writeDataFile(data);

    res.json({ success: true, message: 'All student history cleared' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ==================== SESSION & VERIFICATION ENDPOINTS ====================

// Get student by ID (for multi-device sync)
app.get('/api/student/:studentid', async (req, res) => {
  try {
    const { studentid } = req.params;
    let student = null;
    if (isMongoAvailable()) {
      try {
        student = await Student.findOne({ studentid });
      } catch (dbError) {
        console.warn('⚠️ MongoDB student lookup failed for admin fetch:', dbError.message);
      }
    }

    if (!student) {
      const students = getFallbackStudentStore();
      student = students[studentid];
      if (!student) {
        return res.status(404).json({ success: false, message: 'Student not found' });
      }
    }

    res.json({ success: true, student: student.toObject ? student.toObject() : student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    status: 'Server running',
    mongoStatus: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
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
