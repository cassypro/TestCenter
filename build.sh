#!/bin/bash

# Install dependencies
npm install

# Run migrations if needed (for MongoDB setup)
echo "✅ Setup complete! To deploy to Render:"
echo "1. Push to GitHub: git push origin main"
echo "2. Connect your GitHub repo to Render"
echo "3. Set environment variables in Render dashboard"
echo "4. Deploy will happen automatically on push"
