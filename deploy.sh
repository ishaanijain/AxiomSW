#!/bin/bash

# Axiom Platform - Quick Deployment Script
# Usage: bash deploy.sh

echo "🚀 Axiom Platform Deployment Script"
echo "===================================="
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found"
    echo "Please run this script from the axiom-platform directory"
    exit 1
fi

# Step 1: Check Node.js
echo "📦 Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install from nodejs.org"
    exit 1
fi
echo "✓ Node.js $(node --version) found"
echo ""

# Step 2: Check .env.local
echo "🔐 Checking environment configuration..."
if [ ! -f ".env.local" ]; then
    echo "⚠️  .env.local not found"
    echo "Creating .env.local with default password..."
    echo "AXIOM_PASSWORD=axiom-consulting-2026" > .env.local
    echo "NODE_ENV=development" >> .env.local
    echo "✓ Created .env.local"
    echo ""
    echo "⚠️  IMPORTANT: Change the password in .env.local before production deployment"
    echo ""
else
    echo "✓ .env.local found"
fi
echo ""

# Step 3: Install dependencies
echo "📚 Installing dependencies..."
npm install
echo "✓ Dependencies installed"
echo ""

# Step 4: Build
echo "🔨 Building for production..."
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi
echo "✓ Build successful"
echo ""

# Step 5: Check Git
echo "📝 Checking Git configuration..."
if [ ! -d ".git" ]; then
    echo "ℹ️  Git repository not found, initializing..."
    git init
    git add -A
    git commit -m "Initial Axiom platform commit"
    echo "✓ Git initialized"
else
    echo "✓ Git repository found"
fi
echo ""

# Step 6: Vercel Check
echo "☁️  Checking Vercel CLI..."
if ! command -v vercel &> /dev/null; then
    echo "ℹ️  Vercel CLI not installed"
    echo "Installing Vercel CLI..."
    npm install -g vercel
    echo "✓ Vercel CLI installed"
else
    echo "✓ Vercel CLI found"
fi
echo ""

# Step 7: Summary
echo "✅ Pre-deployment checks complete!"
echo ""
echo "Next steps:"
echo "1. Update .env.local with your secure password:"
echo "   AXIOM_PASSWORD=your-secure-password"
echo ""
echo "2. Push to GitHub:"
echo "   git remote add origin https://github.com/yourusername/axiom-platform.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Deploy to Vercel:"
echo "   vercel login"
echo "   vercel --prod"
echo ""
echo "4. Set environment variable on Vercel:"
echo "   vercel env add AXIOM_PASSWORD"
echo ""
echo "5. Share the deployment URL with your clients"
echo ""
echo "For detailed deployment instructions, see DEPLOYMENT_GUIDE.md"
echo ""
