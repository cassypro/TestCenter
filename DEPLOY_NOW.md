# QUICK START - Test Center Deployment

## ✅ COMPLETED

### 1. Test Names Updated ✅
- ✅ "Iq Test" (First Letter Capital)
- ✅ "Neuro Care Test" (Proper Case)
- ✅ "Phase Test" (Already Correct)
- ✅ Removed: "Satyavijayte Test"

### 2. Files Modified ✅
- ✅ index.html - Updated test dropdown
- ✅ questions.js - Updated function names
- ✅ test.html - Updated conditional checks
- ✅ dashboard.html - Updated test retrieval logic
- ✅ package.json - Created for deployment
- ✅ server.js - Created Express server
- ✅ .gitignore - Created for version control

### 3. GitHub Repository ✅
- ✅ Git initialized locally
- ✅ First commit created
- ✅ Ready to push to GitHub

---

## 🚀 NEXT STEPS - DEPLOY TO GITHUB & RENDER

### Step 1: Create GitHub Repository (2 minutes)

Go to: https://github.com/new

```
Repository name: testwithti
Description: Online Examination Platform with Admin Approval System
Visibility: Public
Click "Create repository"
```

### Step 2: Push Your Code to GitHub (1 minute)

Open PowerShell and run:

```powershell
cd "c:\Users\tusha\OneDrive\Desktop\TestCenter"

# Set your GitHub username (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/testwithti.git

# Push to GitHub
git branch -M main
git push -u origin main
```

✅ Your code is now on GitHub!

### Step 3: Deploy on Render.com (5 minutes)

1. Go to: https://render.com
2. Sign up / Login
3. Click **New +** → **Web Service**
4. **Connect repository** → Select `testwithti`
5. **Configuration:**
   - Name: `testwithti`
   - Build Command: `npm install`
   - Start Command: `npm start`
6. Click **Create Web Service**
7. Wait for deployment (2-3 minutes)

✅ Your site is LIVE! URL: `https://testwithti.onrender.com`

---

## 📋 ADMIN CREDENTIALS

**Use for admin login:**

- **Admin ID:** `Tushar`
- **Password:** `Tushar@9356`

⚠️ **IMPORTANT:** Change these in production!

---

## 🧪 TEST YOUR DEPLOYMENT

After Render deployment completes:

1. Open: `https://testwithti.onrender.com`
2. Click "Admin Dashboard"
3. Login with credentials above
4. Verify you see the "Test Accept" button
5. Try student registration and approval workflow

---

## 📂 PROJECT STRUCTURE

```
testwithti/
├── index.html              ✅ Student registration
├── login.html              ✅ Student login  
├── admin-login.html        ✅ Admin login (Tushar / Tushar@9356)
├── dashboard.html          ✅ Admin dashboard with Test Accept
├── test.html              ✅ Exam taking with approval
├── exam-join.html         ✅ Group exam joining
├── exam-links.html        ✅ Manage exam links
├── home.html              ✅ Home page
├── questions.js           ✅ 3 tests (Iq, Neuro, Phase)
├── server.js              ✅ Express server
├── package.json           ✅ Dependencies
├── .gitignore             ✅ Git ignore
├── README.md              ✅ Documentation
└── DEPLOYMENT_GUIDE.md    ✅ Detailed deploy steps
```

---

## 🔒 SECURITY NOTES

GitHub Repository:
- Public repository (free)
- Password visible in code (for demo)
- For production:
  - Use environment variables
  - Add .env to .gitignore
  - Use GitHub Secrets for credentials

---

## 💾 GIT COMMANDS REFERENCE

```powershell
# Make changes
git add .
git commit -m "Your message"
git push

# View status
git status

# View log
git log --oneline

# Create new branch
git checkout -b feature-name
```

---

## 🆘 TROUBLESHOOTING

### Render shows error page
1. Check runtime logs: Settings → Logs
2. Verify `npm install` completed
3. Check `server.js` exists

### Tests showing old names
1. Hard refresh browser: `Ctrl+Shift+R`
2. Clear browser cache
3. Check files are saved

### GitHub push fails
1. Verify remote: `git remote -v`
2. Check credentials
3. Use: `git push --force-with-lease`

---

## ✨ FEATURES WORKING

✅ **Student Features:**
- Registration with 3 tests (Iq Test, Neuro Care Test, Phase Test)
- Secure login
- Exam approval workflow
- "Wait for admin response" message
- Real-time approval polling (5 sec)

✅ **Admin Features:**
- Dashboard with statistics
- Red "Test Accept" button
- View pending approval requests
- Approve tests with one click
- View student responses

✅ **Deployment:**
- ✅ GitHub integration
- ✅ Render auto-deploy
- ✅ Free hosting & domain
- ✅ SSL/HTTPS included

---

## 📞 SUPPORT

- **Repository:** https://github.com/YOUR_USERNAME/testwithti
- **Live URL:** https://testwithti.onrender.com
- **Developer:** Tushar Ingale
- **Contact:** 9356519902

---

## 🎯 READY TO DEPLOY!

1. Create GitHub repo ← **START HERE**
2. Push your code
3. Deploy to Render
4. Share URL with students!

**Estimated time: 10 minutes ⏱️**

---

**Last Updated:** June 17, 2026
**Version:** 1.0.0
