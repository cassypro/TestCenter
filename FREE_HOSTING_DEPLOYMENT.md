# FREE HOSTING DEPLOYMENT GUIDE

## 🚀 Option 1: Deploy on Render.com (Recommended)

### Step 1: Prepare Your Project
1. Make sure all changes are committed to git
2. Verify `.env` has correct MongoDB URI
3. Remove `.env` from git tracking:
   ```bash
   echo ".env" >> .gitignore
   ```

### Step 2: Create Render Account
1. Go to [Render.com](https://render.com)
2. Sign up with GitHub account (or email)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository

### Step 3: Configure Render Service
1. **Name:** `testcenter` or any name
2. **Runtime:** `Node`
3. **Build Command:** `npm install`
4. **Start Command:** `node server.js`
5. **Region:** Choose closest to your location

### Step 4: Add Environment Variables
1. In Render dashboard, go to "Environment"
2. Add these variables:
   ```
   MONGODB_URI = mongodb+srv://username:password@cluster.mongodb.net/examdb?retryWrites=true&w=majority&appName=Cluster0
   PORT = 5000
   ADMIN_PASSWORD = your_secure_password
   NODE_ENV = production
   ```

3. Click "Deploy Web Service"

### Step 5: Configure Custom Domain (Optional)
1. In Render, go to "Settings"
2. Look for "Custom Domain"
3. Add your domain
4. Follow DNS instructions

### Expected Deploy Time: 5-10 minutes

---

## 🚀 Option 2: Deploy on Railway.app

### Step 1: Prepare Project
Same as Render - commit to git

### Step 2: Create Railway Account
1. Go to [Railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project"
4. Select "GitHub Repo"
5. Select your repository

### Step 3: Configure Environment
1. Railway auto-detects Node.js
2. Go to "Variables"
3. Add environment variables:
   ```
   MONGODB_URI = your_connection_string
   PORT = 5000
   ADMIN_PASSWORD = secure_password
   ```

4. Railway will auto-generate URL

### Step 4: Deploy
- Click "Deploy"
- Railway automatically deploys on git push

---

## 🌐 Option 3: Free Domain + Free Hosting

### Get Free Domain
1. Go to [Freenom.com](https://www.freenom.com/)
2. Search for domain (e.g., yourname.tk)
3. Register for free (1 year)
4. Copy nameservers

### Connect to Render/Railway
1. In Render/Railway, add custom domain
2. Get DNS records
3. Update nameservers on Freenom
4. Wait 24-48 hours for propagation

---

## ✅ Verify Deployment

After deployment, test these:

1. **Check Server Status:**
   ```
   https://your-domain.com/api/health
   ```
   Should return:
   ```json
   {
     "success": true,
     "status": "Server running",
     "mongoStatus": "Connected"
   }
   ```

2. **Test Registration:**
   ```
   https://your-domain.com/index.html
   ```

3. **Test Admin Dashboard:**
   ```
   https://your-domain.com/dashboard.html
   ```

4. **Test Exam Join:**
   ```
   https://your-domain.com/exam-join.html?code=EXAMCODE
   ```

---

## 📝 Important Notes

### Render Free Tier Limitations
- App goes to sleep after 15 minutes of inactivity
- Wakes up when accessed (first request takes 10-30 seconds)
- 0.5 GB RAM
- 10 GB storage
- Limited bandwidth

### Railway Free Tier Limitations
- $5 free credits per month
- $0.50 per GB RAM
- $0.10 per GB storage
- Good for low-traffic projects

### MongoDB Free Tier (Atlas)
- 512 MB storage per database
- Shared clusters
- Good for testing
- **Important:** Whitelist IP from hosting provider

---

## 🔒 Security Setup

### Update MongoDB IP Whitelist
1. Go to MongoDB Atlas → Network Access
2. Add IP ranges:
   - **Render:** 0.0.0.0/0 (Allow all for simplicity, or add Render's IPs)
   - **Railway:** 0.0.0.0/0 (Same)

3. Or use "Allow access from anywhere" (less secure but works)

### Change Admin Password
1. Update in `.env`:
   ```env
   ADMIN_PASSWORD=very_secure_password_here
   ```
2. Deploy changes

---

## 🔄 Update & Redeploy

### When you make changes:
1. Edit files locally
2. Commit to git:
   ```bash
   git add .
   git commit -m "Your message"
   git push
   ```
3. Both Render and Railway auto-deploy

---

## 📊 Monitor Deployment

### Render Logs
- Dashboard → "Logs"
- Check for errors

### Railway Logs
- Dashboard → "Logs"
- Real-time monitoring

### Test from Different Devices
1. Open on phone
2. Register and login
3. Both should work seamlessly

---

## 💡 Troubleshooting

### "Cannot reach server"
- Check if MongoDB is connected
- Verify environment variables
- Check firewall/IP whitelist

### "MongoDB connection failed"
- Verify connection string in `.env`
- Add hosting provider IP to MongoDB whitelist
- Check credentials

### "App won't start"
- Check logs for errors
- Verify `node server.js` works locally
- Check `package.json` for correct start script

### "Exam approval not working"
- Ensure MongoDB is connected
- Check approval request in database
- Verify admin approval endpoint works

---

## 🎉 Success!

Once deployed:
1. Share the link with students
2. Students can register from any device
3. All data syncs across devices
4. Admin can approve exams
5. Students can take tests

**Live URL Format:**
```
Registration: https://your-domain.com/index.html
Login: https://your-domain.com/login.html
Dashboard: https://your-domain.com/dashboard.html
Exam Join: https://your-domain.com/exam-join.html?code=EXAMCODE
```

---

## 📞 Quick Support

| Issue | Solution |
|-------|----------|
| Server not starting | Check `node server.js` locally first |
| MongoDB error | Verify connection string and IP whitelist |
| Domain not working | Wait 24-48 hours for DNS propagation |
| App goes to sleep | This is normal - first access is slower |
| Exam link expired | Generate new link from admin dashboard |

---

## Next Steps

1. ✅ Push code to GitHub
2. ✅ Sign up for Render/Railway
3. ✅ Connect your repository
4. ✅ Set environment variables
5. ✅ Deploy
6. ✅ Test on different devices
7. ✅ Share live link with students

**Your app is live! 🎉**
