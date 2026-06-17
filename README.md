# Test Center - Online Examination Platform

A comprehensive online examination platform with admin approval system, student registration, and real-time test management.

## Admin Approval System

**Key Feature:** Students cannot start exams without admin approval!

1. Student registers/logs in and selects exam
2. System shows "Wait for admin response" message
3. Admin sees request in "Test Accept" button
4. Admin approves the test
5. Student automatically sees exam and can start

---

## 🚀 Features

### For Students
✅ **Student Registration**
- Full name, age, email, contact number
- Test selection (IQ Test, Neuro Test, Phase Test)
- Passport size photo upload with preview
- Unique Student ID and password creation
- Form validation

✅ **Student Login**
- Secure login with Student ID and password
- Access to selected test

✅ **Test Interface**
- 100+ objective questions with 3-4 multiple choice options
- Real-time timer with warnings
- Progress tracking bar
- Question navigation
- Submit test functionality
- Success confirmation with score

✅ **Responsive Design**
- Mobile-friendly interface
- Professional styling and animations
- Works on all devices (phones, tablets, desktops)

### For Admin/Teachers
✅ **Admin Dashboard**
- Login with default credentials (Admin ID: `admin`, Password: `12345`)
- View all registered students
- Statistics (total students, tests completed, average score)
- Search students by name or ID
- View detailed student reports
- See all student answers with correct/incorrect marking
- Student test history

✅ **Professional Features**
- Secure admin access
- Student analytics
- Question-wise answer tracking
- Performance percentage calculation

---

## 📁 File Structure

```
TestCenter/
├── home.html              # Welcome/Home Page
├── index.html            # Student Registration Page
├── login.html            # Student Login Page
├── test.html             # Test Interface Page
├── admin-login.html      # Admin Login Page
├── dashboard.html        # Admin Dashboard Page
├── questions.js          # Question Database (100+ questions)
└── README.md            # This file
```

---

## 🎯 How to Use

### For Students

#### 1. Registration
1. Open `home.html` in your browser
2. Click "Register Now" button
3. Fill all required fields:
   - Full Name
   - Age
   - Email ID
   - Contact Number
   - Select Test Type
   - Upload Passport Photo (JPG/PNG)
   - Create Student ID (e.g., STU001)
   - Create Password (min 6 characters)
4. Click "Register Now" button
5. See success message and proceed to login

#### 2. Login
1. Go to Login page (`login.html`)
2. Enter your Student ID and Password
3. Click "Login" button
4. Test page will open automatically

#### 3. Taking Test
1. **Read Instructions** - Pay attention to test guidelines
2. **Select Answers** - Click on your choice for each question
3. **Progress Bar** - Track your progress on the left
4. **Timer** - Monitor time remaining (red warning when < 5 min)
5. **Submit** - Click "Submit Test" when finished
6. See your score and success message

---

### For Admin/Teachers

#### 1. Admin Login
1. Click "Admin Dashboard" on home page
2. Or open `admin-login.html`
3. Login with credentials:
   - **Admin ID:** `admin`
   - **Password:** `12345`

#### 2. View Dashboard
- **Statistics:** Total students, tests completed, average score
- **Student Cards:** All registered students with their test results
- **Search:** Find specific student by name or ID

#### 3. View Student Details
1. Click "View Detailed Report" on any student card
2. See student information:
   - Name, Age, Email, Contact, ID
   - Test History with all answers
   - Mark each answer as correct/incorrect
   - Performance percentage

---

## 📊 Test Types

### 1. **IQ Test**
- Tests logical reasoning and problem-solving
- Questions on mathematics, patterns, logic

### 2. **Neuro Test**
- Neuroscience and brain-related questions
- Topics: brain structure, neurotransmitters, neurons

### 3. **Phase Test**
- Cell division and phase-related questions
- Topics: Mitosis, Meiosis, Cell Cycle phases

**Each test contains 30+ questions** with multiple choice options (3-4 choices per question)

---

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Structure
- **CSS3** - Styling (responsive, modern design)
- **JavaScript (Vanilla)** - Functionality
- **LocalStorage** - Data persistence

### Browser Compatibility
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Data Storage
- All data stored in browser's LocalStorage
- No server/database required
- Data persists across sessions

---

## 🎨 Design Features

✨ **Professional Styling**
- Modern gradient backgrounds
- Smooth animations and transitions
- Professional color scheme (Blue and Purple)
- Clean, organized layout

📱 **Fully Responsive**
- Desktop version (1920px wide)
- Tablet version (768px - 1024px)
- Mobile version (below 600px)
- Optimized touch interactions

---

## 📝 Default Admin Credentials

**For Testing Admin Dashboard:**
- **Admin ID:** `admin`
- **Password:** `12345`

⚠️ **Note:** You can change these credentials by modifying the `admin-login.html` file (search for `validAdminId` and `validPassword`)

---

## 🖼️ Page Descriptions

### 1. **home.html** - Home/Welcome Page
- Beautiful welcome section
- Feature cards highlighting platform benefits
- Quick navigation buttons
- Links to register, login, and admin dashboard
- Footer with developer info and social links

### 2. **index.html** - Registration Page
- Comprehensive registration form
- Photo upload with preview
- Form validation
- Success confirmation
- Redirect to login

### 3. **login.html** - Student Login
- Simple, secure login interface
- Student ID and password fields
- Error handling
- Link to registration

### 4. **test.html** - Test Interface
- Test instructions and notes
- Progress tracking bar
- Real-time countdown timer
- Question display with options
- Submit and exit buttons
- Success popup with score

### 5. **admin-login.html** - Admin Login
- Secure admin access
- Shows default credentials for reference
- Professional design
- Error messages

### 6. **dashboard.html** - Admin Dashboard
- Statistics overview (students, tests, avg score)
- Search functionality
- Student cards showing test results
- Modal view for detailed student information
- Answer tracking with correct/incorrect marking
- Responsive grid layout

---

## 💾 Data Stored

### Student Data (localStorage)
```json
{
  "studentid": {
    "name": "John Doe",
    "age": 20,
    "email": "john@example.com",
    "mobile": "9876543210",
    "test": "IQ Test",
    "studentid": "STU001",
    "password": "password123",
    "photo": "base64_image_data",
    "registrationDate": "12/20/2024, 10:30:45 AM",
    "testResults": [
      {
        "studentId": "STU001",
        "studentName": "John Doe",
        "testName": "IQ Test",
        "date": "12/20/2024, 11:15:30 AM",
        "totalQuestions": 30,
        "answered": 25,
        "score": 22,
        "percentage": 73,
        "answers": {
          "0": "31",
          "1": "Some roses fade quickly",
          ...
        }
      }
    ]
  }
}
```

---

## 🎯 Test Taking Tips for Students

1. **Read Instructions Carefully** - Understand the test format
2. **Manage Time** - Watch the timer, allocate time per question
3. **Don't Leave Blanks** - Try to answer all questions
4. **Review Before Submit** - Check progress bar to see answered questions
5. **Submit Only When Ready** - Cannot edit after submission

---

## 🔐 Admin Features

1. **Student Management**
   - View all registered students
   - Search by name or ID
   - See student registration details

2. **Performance Analytics**
   - Total students registered
   - Total tests completed
   - Average score percentage

3. **Detailed Reports**
   - Individual student answers
   - Correct/incorrect evaluation
   - Score breakdown
   - Test history

---

## 📱 Mobile Optimization

- ✅ Touch-friendly buttons and form fields
- ✅ Responsive text sizing
- ✅ Optimized navigation
- ✅ Mobile-friendly modals
- ✅ Fast loading times
- ✅ Landscape and portrait support

---

## 🚨 Important Notes

### Security Notes
- This is a basic implementation using browser's LocalStorage
- For production, use a proper backend server
- Passwords are stored in plain text (for demo only)
- Use HTTPS for production deployment

### Data Backup
- LocalStorage data remains in the browser
- Clearing browser data will delete all records
- Recommend regular backups for important data

---

## 🐛 Troubleshooting

**Issue: Registration shows "Student ID already exists"**
- Solution: Choose a different Student ID

**Issue: Login fails**
- Solution: Check Student ID and password (case-sensitive)

**Issue: Admin login fails**
- Solution: Default credentials are `admin` / `12345`

**Issue: Photo not uploading**
- Solution: Ensure file is an image (JPG, PNG, GIF)

**Issue: Timer not working**
- Solution: Refresh the page and try again

---

## 👨‍💻 Developer Information

**Name:** Tushar Ingale  
**Contact:** 9356519902

**Social Media:**
- Instagram: [Profile](https://instagram.com)
- YouTube: [Channel](https://youtube.com)
- WhatsApp: [Chat](https://wa.me/919356519902)

---

## 📄 License
This project is created for educational purposes.

---

## 🎉 Features Summary

| Feature | Student | Admin |
|---------|---------|-------|
| Registration | ✅ | - |
| Login | ✅ | ✅ |
| Take Tests | ✅ | - |
| View Results | ✅ | ✅ |
| View All Students | - | ✅ |
| Search Students | - | ✅ |
| Analytics | - | ✅ |
| Detailed Reports | - | ✅ |
| Responsive | ✅ | ✅ |

---

## 🚀 Getting Started

1. **Download** all files to a folder
2. **Open** `home.html` in your web browser
3. **Register** as a new student
4. **Login** and **Take Test**
5. **View Results** or **Access Admin Dashboard**

---

## 📞 Support

For any issues or questions, contact the developer:
- **Email:** tushar@example.com
- **WhatsApp:** 9356519902
- **Instagram:** @tusharingale

---

**Last Updated:** December 2024  
**Version:** 1.0  
**Status:** Production Ready ✅

---

**Enjoy the Test Center Platform!** 🎓
