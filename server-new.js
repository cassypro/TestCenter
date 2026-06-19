const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname)));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database file path
const dbPath = path.join(__dirname, 'data.json');

// Initialize database
function initDatabase() {
    if (!fs.existsSync(dbPath)) {
        const initialData = {
            approvalRequests: {},
            students: {}
        };
        fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
    }
}

// Read database
function readDatabase() {
    try {
        const data = fs.readFileSync(dbPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        initDatabase();
        return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    }
}

// Write database
function writeDatabase(data) {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

// Routes for serving HTML files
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

// ============= API ENDPOINTS FOR APPROVAL SYSTEM =============

// Create/Update approval request
app.post('/api/approval/create', (req, res) => {
    try {
        const db = readDatabase();
        const { requestId, studentId, studentName, testName, examCode } = req.body;
        
        const now = new Date().toLocaleString();
        db.approvalRequests[requestId] = {
            id: requestId,
            studentId,
            studentName,
            testName,
            examCode: examCode || null,
            status: 'pending',
            createdAt: db.approvalRequests[requestId]?.createdAt || now,
            updatedAt: now
        };
        
        writeDatabase(db);
        res.json({ success: true, request: db.approvalRequests[requestId] });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Check approval status
app.get('/api/approval/:requestId', (req, res) => {
    try {
        const db = readDatabase();
        const request = db.approvalRequests[req.params.requestId];
        
        if (!request) {
            return res.json({ success: false, error: 'Request not found', approved: false });
        }
        
        res.json({ success: true, request, approved: request.status === 'approved' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, approved: false });
    }
});

// Get all pending approvals
app.get('/api/approval/list/pending', (req, res) => {
    try {
        const db = readDatabase();
        const pending = Object.values(db.approvalRequests).filter(r => r.status === 'pending');
        res.json({ success: true, approvals: pending });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, approvals: [] });
    }
});

// Get all approvals
app.get('/api/approval/list/all', (req, res) => {
    try {
        const db = readDatabase();
        const approvals = Object.values(db.approvalRequests);
        res.json({ success: true, approvals });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, approvals: [] });
    }
});

// Approve a request
app.post('/api/approval/:requestId/approve', (req, res) => {
    try {
        const db = readDatabase();
        const request = db.approvalRequests[req.params.requestId];
        
        if (!request) {
            return res.status(404).json({ success: false, error: 'Request not found' });
        }
        
        request.status = 'approved';
        request.approvedAt = new Date().toLocaleString();
        request.updatedAt = request.approvedAt;
        
        writeDatabase(db);
        res.json({ success: true, request });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Reject a request
app.post('/api/approval/:requestId/reject', (req, res) => {
    try {
        const db = readDatabase();
        const request = db.approvalRequests[req.params.requestId];
        
        if (!request) {
            return res.status(404).json({ success: false, error: 'Request not found' });
        }
        
        request.status = 'rejected';
        request.rejectedAt = new Date().toLocaleString();
        request.updatedAt = request.rejectedAt;
        
        writeDatabase(db);
        res.json({ success: true, request });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Save test result
app.post('/api/result/save', (req, res) => {
    try {
        const db = readDatabase();
        const { studentId, result } = req.body;
        
        if (!db.students[studentId]) {
            db.students[studentId] = { results: [] };
        }
        
        db.students[studentId].results.push({
            ...result,
            savedAt: new Date().toLocaleString()
        });
        
        writeDatabase(db);
        res.json({ success: true, message: 'Result saved' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Initialize database on startup
initDatabase();

// Start server
app.listen(PORT, () => {
    console.log(`Test Center Server running on port ${PORT}`);
    console.log(`Open http://localhost:${PORT} in your browser`);
});
