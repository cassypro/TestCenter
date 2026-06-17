
# DEPLOYMENT GUIDE - Test Center to GitHub & Render

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Create repository name: `testwithti`
3. Add description: "Online Examination Platform with Admin Approval System"
4. Choose **Public** (for free hosting)
5. Do NOT initialize with README (we already have one)
6. Click "Create repository"

## Step 2: Push to GitHub

Copy and paste these commands in PowerShell:

```powershell
cd "c:\Users\tusha\OneDrive\Desktop\TestCenter"

# Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/testwithti.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 3: Deploy on Render.com (FREE)

### Create Render Account
1. Go to https://render.com
2. Sign up with GitHub account (easier)
3. Authorize Render to access your GitHub

### Deploy Web Service
1. Click **New +** button
2. Select **Web Service**
3. Connect to your GitHub repo: `testwithti`
4. Configure:
   - **Name:** testwithti
   - **Region:** (Select nearest)
   - **Branch:** main
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Click **Create Web Service**

### Wait for Deployment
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
