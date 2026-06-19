
# 🚀 DEPLOYMENT GUIDE - Neuro Care Test Platform

## Quick Start - 5 Steps to Live

### Step 1: Setup MongoDB Atlas (Free)
1. Go to [mongodb.com](https://mongodb.com)
2. Sign up for free account
3. Create free cluster
4. Add database user with password
5. Get connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/database`)

### Step 2: Update Environment Variables
Edit `.env` file:
```env
PORT=3000
NODE_ENV=production
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
ADMIN_PASSWORD=Tushar@9356
```

### Step 3: Push to GitHub
```bash
cd "c:\Users\tusha\OneDrive\Desktop\TestCenter"
git init
git add .
git commit -m "Neuro Care Test Platform - Production Ready"
git remote add origin https://github.com/testwithmin/neuro-care-test.git
git push -u origin main
```

### Step 4: Deploy to Render.com
1. Visit [render.com](https://render.com)
2. Sign up with GitHub account
3. Create new "Web Service"
4. Connect your GitHub repo
5. Render auto-detects settings
6. Click "Create Web Service"

### Step 5: Add Environment Variables in Render
In Render Dashboard:
- Go to Dashboard → Your Service → Environment
- Add variable: `MONGODB_URI` = Your MongoDB Atlas connection string
- Add variable: `ADMIN_PASSWORD` = Tushar@9356
- Save and auto-deploy

## ✅ Your Site is LIVE!

Your site will be available at: `https://neuro-care-test.onrender.com`

---

## Testing Checklist

### Local Testing
```bash
npm install
npm start
# Visit http://localhost:3000
```

Test these scenarios:
- [ ] Student registration
- [ ] Student login
- [ ] Test approval workflow (2 browsers)
- [ ] Test timer functionality
- [ ] Test multi-device sync
- [ ] Admin dashboard
- [ ] Test submission and redirect to home page
- [ ] Home page video and carousel working
- [ ] Responsive on mobile, tablet, desktop

### Production Testing (After Deployment)
- [ ] Student can register via live URL
- [ ] Student can login
- [ ] Test approval works in real-time
- [ ] Admin can accept/reject requests
- [ ] 20-30 concurrent students can take test
- [ ] All forms work correctly
- [ ] Video and carousel load on home page
- [ ] Timer and notifications work
- [ ] Test results save to MongoDB

## Database Setup

### Create Collections (Automatic via Mongoose)

Collections are auto-created when code runs:
- `students` - Student profiles
- `approvalrequests` - Test approval requests  
- `testresults` - Student test answers
- `examlinks` - Exam access links

### MongoDB Atlas IP Whitelist
1. In MongoDB Atlas Dashboard
2. Go to Network Access
3. Click "Add IP Address"
4. Choose "Allow access from anywhere" (for development)
5. Note: For production, whitelist Render's IP range

## File Structure for Reference

```
neuro-care-test/
├── server.js                 # Express + MongoDB server
├── package.json              # Dependencies (npm install)
├── .env                      # Environment config (KEEP SECRET!)
├── Procfile                  # Render deployment config
├── render.yaml              # Render settings
│
├── index.html               # Homepage
├── home.html                # After-test home (with video + carousel)
├── test.html                # Main test interface
├── exam-join.html           # Join exam via link
├── admin-login.html         # Admin login
├── dashboard.html           # Admin dashboard
├── login.html               # Student login
│
├── README.md                # Full documentation
├── DEPLOYMENT_GUIDE.md      # This file
├── .gitignore               # Git ignore rules
└── build.sh                 # Build script
```

## API Endpoints for Testing

### Test Student Registration
```bash
curl -X POST http://localhost:3000/api/student/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Student",
    "age": "20",
    "email": "test@example.com",
    "mobile": "9876543210",
    "studentid": "STU001",
    "password": "password123",
    "test": "Neuro Care Test"
  }'
```

### Test Admin Login
```bash
curl -X POST http://localhost:3000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{
    "password": "Tushar@9356"
  }'
```

### Get Approval Status
```bash
curl http://localhost:3000/api/approval/student:STU001:requestid
```

## Troubleshooting

### Problem: MongoDB Connection Fails
**Error**: `MongoNetworkError: connect ECONNREFUSED`
**Solution**:
1. Check MONGODB_URI is correct
2. Ensure IP is whitelisted in MongoDB Atlas
3. Check password doesn't have special characters (URL encode if needed)
4. Verify cluster is active in MongoDB Atlas

### Problem: Render Deployment Fails
**Error**: `Build failed`
**Solution**:
1. Check build logs: Settings → Build Logs
2. Run `npm install` locally to verify
3. Check package.json for syntax errors
4. Verify Node.js version compatibility

### Problem: Tests Not Syncing Between Devices
**Error**: One device doesn't see approval from other device
**Solution**:
1. Check API is accessible (open browser console)
2. Verify approval polling is running
3. Check MongoDB connection is active
4. Clear browser cache and refresh

### Problem: Admin Can't Approve Tests
**Error**: API returns 401 or 404
**Solution**:
1. Verify admin password in .env matches what you're entering
2. Check approval request exists in database
3. Verify requestId format is correct
4. Check MongoDB has data (may need to create request first)

### Problem: Video/Carousel Not Loading on Home Page
**Error**: Blank boxes on home page
**Solution**:
1. Check YouTube link is valid
2. Verify carousel div IDs match JavaScript
3. Check browser console for errors
4. Clear cache and hard refresh (Ctrl+Shift+R)

## Scaling for 20-30 Students

MongoDB Atlas Free Tier Limits:
- Storage: 512MB (plenty for this project)
- Connections: 500 (more than enough)
- Operations: Unlimited
- Bandwidth: Unlimited

For 20-30 concurrent students:
- Each student ≈ 5-10KB of data
- Each test session ≈ 50KB
- Total ≈ 2-3MB (well within 512MB limit)

Render Free Tier Limits:
- RAM: 512MB (sufficient)
- CPU: Limited (but acceptable for this load)
- Idle timeout: Services auto-spin down after 15 min inactivity (spins up within seconds)

Performance Optimization Tips:
1. Enable CORS caching
2. Index frequently queried fields
3. Use MongoDB connection pooling
4. Implement request caching for results

## Security Notes

### Never Commit .env File
Ensure .env is in .gitignore (it is)
Don't share MONGODB_URI in code

### For Production:
1. Implement bcrypt for password hashing
2. Add rate limiting on API endpoints
3. Use HTTPS (Render provides auto SSL)
4. Add CORS whitelisting
5. Implement request validation
6. Add logging and monitoring

## Monitoring & Support

### View Live Logs
Render Dashboard → Your Service → Logs
Shows real-time server activity

### Debug Production Issues
1. Check Render logs
2. Monitor MongoDB Atlas performance
3. Check browser console (F12)
4. Check network tab in DevTools

### Get Support
- Render Support: [render.com/docs](https://render.com/docs)
- MongoDB Support: [mongodb.com/support](https://mongodb.com/support)
- Node.js Docs: [nodejs.org/docs](https://nodejs.org/docs)

## Performance Metrics to Monitor

After deployment, check:
- **Response Time**: Should be < 200ms
- **Test Load Time**: Should be < 2 seconds
- **Database Queries**: Should be < 100ms
- **API Polling**: 2-second intervals
- **Concurrent Users**: Test with 20-30 simultaneous users

## Next Steps After Deployment

1. **Monitor**: Check logs for errors
2. **Test**: Run full test cycle with multiple users
3. **Optimize**: Adjust based on performance
4. **Backup**: Setup MongoDB backups
5. **Maintenance**: Plan regular updates
6. **Marketing**: Share links with students

## Helpful Links

- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- Render.com: https://render.com
- GitHub: https://github.com
- Node.js: https://nodejs.org
- Express.js: https://expressjs.com
- YouTube Video Tutorial: https://youtu.be/nhMWn6x8b28

## Contact Support

- Developer: Tushar Ingale
- Phone: 9356519902
- GitHub: https://github.com/tushar-ingale
- YouTube: https://youtube.com/@tusharingale

---

**Version**: 2.0.0  
**Last Updated**: June 18, 2026  
**Status**: Production Ready ✅

🎉 Your Neuro Care Test Platform is ready to go LIVE!
- Render will build and deploy (2-3 minutes)
- You'll get a FREE URL like: `testwithti.onrender.com`

## Step 4: Get Free Domain (Optional)

Render provides subdomain automatically. To use custom domain:

1. Go to Service Settings
2. Click **Custom Domain**
3. Add your domain (if you have one)
4. Update DNS settings
5. Wait for SSL certificate

## Step 5: Important Notes

### GitHub Repository
✅ Repository link: `https://github.com/YOUR_USERNAME/testwithti`
✅ Password protected with: `Tushar@9356`

### Render.com Deployment
✅ Live URL: `https://testwithti.onrender.com`
✅ Free tier includes:
- Automatic deploys from GitHub
- Free SSL/TLS
- 750 hours/month runtime
- Auto-sleep if inactive 15+ minutes

### First Time Users
1. Visit your Render URL
2. Go to **Admin Dashboard**
3. Login with:
   - Admin ID: `Tushar`
   - Password: `Tushar@9356`

## Step 6: Make Changes

Whenever you make changes:

```powershell
cd "c:\Users\tusha\OneDrive\Desktop\TestCenter"

git add .
git commit -m "Your commit message"
git push

# Render automatically deploys from GitHub!
```

## Troubleshooting

### Issue: Render shows error
- Check Build logs: Service Settings → Logs → Build
- Ensure package.json exists
- Check server.js is correct

### Issue: Website not loading
- Check Runtime logs: Service Settings → Logs → Runtime
- Ensure PORT=3000 or process.env.PORT is used
- Check 404 errors in browser console

### Issue: GitHub push fails
- Ensure you have write access to repo
- Check SSH keys setup: https://github.com/settings/keys
- Or use HTTPS with personal access token

## Security Checklist

Before going live:

- [ ] Change admin password in admin-login.html
- [ ] Change database password (if using database)
- [ ] Enable HTTPS (done by Render)
- [ ] Review student data privacy
- [ ] Add rate limiting (production)
- [ ] Implement proper authentication
- [ ] Use environment variables for secrets

## Monitoring

### Render Dashboard
- View active deployments
- Check resource usage
- Monitor uptime
- View logs and errors

### Test Your Site
1. Open https://testwithti.onrender.com
2. Try student registration
3. Test admin login
4. Verify test taking
5. Check admin approvals

## Support

- **Render Docs:** https://render.com/docs
- **GitHub Help:** https://docs.github.com
- **Common Issues:** See GitHub wiki

## Quick Summary

```
Local Development:
❯ npm run dev  (http://localhost:3000)

GitHub Commands:
❯ git add .
❯ git commit -m "message"
❯ git push

Auto-deployed on:
❯ https://testwithti.onrender.com (once configured)
```

---

**Ready to deploy? Follow all steps above!**

Questions? Check the README.md file.
