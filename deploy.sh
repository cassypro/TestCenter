#!/usr/bin/env bash

# 🚀 QUICK DEPLOYMENT SCRIPT
# Execute this to deploy Neuro Care Test Platform

echo "================================"
echo "Neuro Care Test Platform"
echo "Deployment Helper Script"
echo "================================"
echo ""

# Step 1: Verify Node.js and npm
echo "✓ Checking Node.js..."
node --version
echo ""

# Step 2: Install dependencies
echo "✓ Installing dependencies..."
npm install
echo ""

# Step 3: Setup instructions
echo "📝 DEPLOYMENT STEPS:"
echo ""
echo "1. CREATE MONGODB ATLAS CLUSTER:"
echo "   - Visit: https://mongodb.com/cloud/atlas"
echo "   - Create free cluster"
echo "   - Get connection string"
echo ""
echo "2. UPDATE .env FILE:"
cat > .env << 'EOF'
PORT=3000
NODE_ENV=production
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING_HERE
ADMIN_PASSWORD=Tushar@9356
EOF
echo "   - Edit .env and add your MongoDB URI"
echo "   - Current .env created ✓"
echo ""
echo "3. PUSH TO GITHUB:"
echo "   git add ."
echo "   git commit -m 'Neuro Care Test Platform Ready'"
echo "   git push origin main"
echo ""
echo "4. DEPLOY ON RENDER.COM:"
echo "   - Visit: https://render.com"
echo "   - Connect GitHub repository"
echo "   - Add environment variables"
echo "   - Deploy!"
echo ""
echo "5. TEST LOCALLY (Optional):"
echo "   npm start"
echo "   # Visit http://localhost:3000"
echo ""
echo "================================"
echo "✅ All set! Follow steps above."
echo "================================"
