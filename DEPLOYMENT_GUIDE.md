# Axiom Consulting - Deployment & Client Access Guide

## Quick Deployment Summary

The Axiom platform can be deployed in **3 minutes to Vercel** and shared with clients immediately.

## Option 1: Deploy to Vercel (Recommended) ⭐

### Why Vercel?
- ✅ Easiest setup (1-click deploy)
- ✅ Free tier available
- ✅ Custom domain included
- ✅ HTTPS automatic
- ✅ Automatic scaling
- ✅ Built for Next.js
- ✅ No server management
- ✅ Pay-as-you-go pricing

### Step 1: Push to GitHub

```bash
cd /Users/ishaanijain/Documents/swAxiom/axiom-platform

# Initialize git (if not already)
git init

# Create .gitignore for sensitive files
cat > .gitignore << 'EOF'
node_modules/
.next/
.env.local
.env.*.local
*.log
.DS_Store
EOF

# Add all files except ignored ones
git add -A

# Commit
git commit -m "Initial Axiom platform deployment"

# Create GitHub repository (or use existing)
# Then add remote:
git remote add origin https://github.com/yourusername/axiom-platform.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Vercel

**Option A: Via GitHub**
1. Go to [vercel.com](https://vercel.com)
2. Sign in (or create account)
3. Click "Add New" → "Project"
4. Select your GitHub repository
5. Click "Import"
6. Vercel auto-detects Next.js settings
7. Click "Deploy"

**Option B: Via Vercel CLI**
```bash
npm install -g vercel
vercel login
vercel
# Follows prompts, deploys in seconds
```

### Step 3: Set Environment Variable

**In Vercel Dashboard:**
1. Go to Project Settings → Environment Variables
2. Add new variable:
   ```
   Name: AXIOM_PASSWORD
   Value: your-secure-password
   Environment: Production, Preview
   ```
3. Redeploy (automatic after env var added)

**Via CLI:**
```bash
vercel env add AXIOM_PASSWORD
# Enter your password when prompted
vercel --prod
```

### Step 4: Get Your Public URL

After deployment, you'll have:
```
https://axiom-platform.vercel.app (auto-generated)
OR
https://your-custom-domain.com (if custom domain)
```

**That's it! Your platform is live.**

---

## Option 2: Custom Domain Setup

### Add a Custom Domain (Recommended for Clients)

In **Vercel Dashboard** → Project Settings → Domains:

**Option A: Domain You Already Own**
1. Click "Add"
2. Enter your domain: `axiom.yourbusiness.com`
3. Follow DNS configuration steps
4. DNS updates in 5-30 minutes
5. HTTPS automatic

**Option B: Buy Domain Through Vercel**
1. Click "Add"
2. Enter desired domain
3. Purchase directly
4. Auto-configured

**Example Domains for Clients:**
- `assessments.axiomconsulting.com`
- `axiom-placement.com`
- `research-placement-assessment.com`

---

## Option 3: Self-Hosted Deployment

### If You Want Full Control

#### Option 3A: AWS EC2

```bash
# Launch Ubuntu server
# Connect via SSH

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repository
git clone https://github.com/yourusername/axiom-platform.git
cd axiom-platform

# Install dependencies
npm install

# Create .env.local
echo "AXIOM_PASSWORD=your-secure-password" > .env.local
echo "NODE_ENV=production" >> .env.local

# Build
npm run build

# Run with PM2 (process manager)
npm install -g pm2
pm2 start "npm start" --name axiom
pm2 save
pm2 startup

# Setup Nginx reverse proxy (optional, for SSL)
# Configure Nginx to port 3000
# Use Let's Encrypt for free HTTPS

# Domain pointing:
# Update DNS A record to EC2 elastic IP
```

#### Option 3B: DigitalOcean App Platform

```bash
# Similar to Vercel, but self-managed
1. Create DigitalOcean account
2. Upload your GitHub repo
3. Connect repository
4. Set environment variables
5. Deploy

# Cost: ~$12/month (more than Vercel free tier)
```

#### Option 3C: Heroku (Deprecated but still works)

```bash
# Heroku is shutting down free tier, not recommended
# But can still deploy:

npm install -g heroku
heroku login
heroku create axiom-platform
heroku config:set AXIOM_PASSWORD=your-secure-password
git push heroku main
```

---

## Client Access & Distribution

### Method 1: Direct URL (Easiest)

Simply give clients the URL:
```
https://axiom-assessment.com

Password: [provide via secure channel]
```

**Security Note:** 
- Share password via encrypted email or secure message
- Use different passwords for different client groups if needed
- Password can be changed anytime in environment variables

### Method 2: Email Invitation

**Template Email to Clients:**

```
Subject: Your Axiom Research Placement Assessment is Ready

Dear [Client Name],

Your personalized AXIOM Research Placement Assessment is now ready.

🔗 Access Here: https://axiom-assessment.com
🔑 Password: [password]

What You'll Get:
✓ Comprehensive research profile evaluation
✓ Placement score (0-100) based on proprietary AXIOM formula
✓ Personalized recommendations
✓ Tier-based placement guidance
✓ Detailed strength and gap analysis

Instructions:
1. Visit the link above
2. Enter the password
3. Upload your resume/profile
4. Answer 24 assessment questions
5. Get your personalized AXIOM score & recommendations

Time Required: 15-20 minutes

Questions? Reply to this email.

Best regards,
Axiom Consulting Team
```

### Method 3: Branded Client Portal

Create a simple landing page that directs to your assessment:

**Option A: Simple HTML Landing Page**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Axiom Research Assessment</title>
    <style>
        body { font-family: Arial; max-width: 800px; margin: 50px auto; }
        .button { background: #2563eb; color: white; padding: 15px 30px; 
                  text-decoration: none; border-radius: 8px; display: inline-block; }
    </style>
</head>
<body>
    <h1>Axiom Research Placement Assessment</h1>
    <p>Get your personalized placement score and recommendations.</p>
    <a href="https://axiom-assessment.com" class="button">Start Assessment</a>
</body>
</html>
```

**Option B: Create a landing.axiomconsulting.com subdomain**

### Method 4: API Integration

If you want to embed the assessment on your own site:

```javascript
// You can iframe the assessment
<iframe src="https://axiom-assessment.com" 
        width="100%" 
        height="800px"
        style="border: none; border-radius: 8px;">
</iframe>
```

---

## Sharing Passwords with Clients

### Secure Password Distribution

#### Option 1: Individual Passwords
```bash
# Create different passwords for different clients
AXIOM_PASSWORD_GROUP_A=axiom-consulting-2026
AXIOM_PASSWORD_GROUP_B=axiom-research-2026
AXIOM_PASSWORD_GROUP_C=axiom-placement-2026
```

**Implementation:** Modify auth route to accept multiple passwords
```typescript
const validPasswords = [
  'axiom-consulting-2026',
  'axiom-research-2026',
  'axiom-placement-2026',
];

if (validPasswords.includes(password)) {
  // Allow access
}
```

#### Option 2: Single Shared Password
```bash
# Use one password for all clients
AXIOM_PASSWORD=your-unique-secure-password

# Share via email, client portal, or print materials
# Password can be shown on your website if desired
```

#### Option 3: No Password (Open Access)

Modify `/app/api/auth/route.ts`:
```typescript
export async function POST(request: NextRequest) {
  // Skip password check
  const response = NextResponse.json({ success: true });
  response.cookies.set('axiom_authenticated', 'true', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60,
    path: '/',
  });
  return response;
}
```

Then modify `/app/page.tsx` to remove login form:
```typescript
// Redirect to /assess directly
import { redirect } from 'next/navigation';
export default function Home() {
  redirect('/assess');
}
```

---

## Multi-Client Setup

### If You Want Multiple Instances

Deploy separate instances for different client groups:

```
axiom-tech-industry.vercel.app     → For tech companies
axiom-biotech.vercel.app           → For biotech firms
axiom-consulting.vercel.app        → For consulting firms
```

Each with different:
- Passwords
- Branding (if you modify)
- Environment configurations

---

## Monitoring & Maintenance

### Monitor Usage

**Vercel Dashboard:**
- Real-time request logs
- Performance metrics
- Error tracking
- Deployment history

**View Logs:**
```bash
vercel logs axiom-platform
# See all requests, errors, and assessments
```

### Update Passwords

**Change password without redeploying:**
```bash
vercel env add AXIOM_PASSWORD --prod
# Enter new password
# Vercel auto-redeploys (< 1 minute downtime)
```

### Deploy Updates

When you make code changes:
```bash
git add -A
git commit -m "Update assessment questions"
git push origin main
# Vercel auto-deploys from GitHub
```

---

## Cost Analysis

### Vercel (Recommended for Most)
- **Free Tier:** 
  - 100GB bandwidth/month
  - Unlimited projects
  - Perfect for small-to-medium clients
  - Cost: **$0/month**

- **Pro Tier:**
  - Unlimited bandwidth
  - Priority support
  - Cost: **$20/month**

- **Enterprise:**
  - Custom scaling
  - Dedicated support
  - Cost: **Contact Vercel**

### AWS EC2
- t3.micro: **$10-15/month**
- t3.small: **$20-30/month**
- Plus RDS if using database

### DigitalOcean App Platform
- Basic: **$12-15/month**
- More reliable than free options
- Good for serious deployments

### Recommendation for Your Clients
- **Small group (< 100 assessments/month):** Vercel Free ($0)
- **Medium group (100-1000/month):** Vercel Pro ($20)
- **Large group (1000+/month):** AWS or DigitalOcean ($100+)

---

## Pre-Launch Checklist

Before sharing with clients:

- [ ] **Environment Variables Set**
  ```bash
  AXIOM_PASSWORD=your-secure-password
  NODE_ENV=production
  ```

- [ ] **Custom Domain Configured**
  - Axiom branded domain (if desired)
  - HTTPS verified
  - DNS propagated

- [ ] **Test Assessment**
  - Complete full assessment yourself
  - Verify resume analysis works
  - Confirm scores calculate correctly
  - Check results display properly

- [ ] **Security Verified**
  - Passwords not in code
  - HTTPS working
  - No example data shown
  - Server-side validation active

- [ ] **Client Documentation**
  - Create user guide
  - Prepare FAQ
  - Set expectations (15-20 min completion time)

- [ ] **Support Plan**
  - Email for support
  - FAQ page
  - Password reset procedure
  - Data privacy policy visible

- [ ] **Analytics**
  - Set up Google Analytics (optional)
  - Monitor Vercel dashboard
  - Track completion rates

---

## Sample Client Communication

### Email to Clients

```
Subject: Axiom Assessment Portal Now Available

Dear [Client Name/Team],

Your Axiom Research Placement Assessment portal is now active!

📊 Assessment Portal
URL: https://axiom-assessment.com
Password: axiom-2026

What This Does:
Evaluate your research profile against the proprietary AXIOM 
Placement Formula to receive:

✓ Research Placement Score (0-100)
✓ Personalized Tier Recommendations (Tier 1-4 targets)
✓ Strength Analysis (detected from your profile)
✓ Gap Identification (areas for development)
✓ Specific Next Steps (based on your profile)

How It Works:
1. Upload your resume/profile summary
2. Answer 24 assessment questions
3. Get instant results and recommendations
4. Review your personalized placement strategy

Time Required: ~15-20 minutes

The assessment analyzes:
• Your research identity and problem specificity
• Lab targeting and hierarchy understanding
• Contribution artifacts and pre-work
• Warm signal and engagement strategy
• Outreach email quality
• Interview conversion readiness
• Momentum and affiliation stack

Your Data:
• Your resume is analyzed in real-time
• No data is stored after assessment
• Secure HTTP connection throughout
• 24-hour session timeout for privacy

Questions?
Email: support@axiomconsulting.com

Get Started:
https://axiom-assessment.com

Best regards,
Ishaani Jain
Axiom Consulting
```

### FAQ Document to Share

```markdown
# Axiom Assessment - Frequently Asked Questions

**Q: How long does the assessment take?**
A: 15-20 minutes. You can save progress and return later.

**Q: What resume information is needed?**
A: Your current CV/resume in any format. Paste the text into the form.

**Q: Is my data secure?**
A: Yes. Your data is analyzed in real-time and not stored permanently.

**Q: Can I retake the assessment?**
A: Yes. Multiple attempts show your progress over time.

**Q: How are scores calculated?**
A: Using the proprietary AXIOM Placement Formula based on 24 dimensions.

**Q: What do the scores mean?**
A: 80+: Excellent (Tier 1 ready)
   60-79: Strong (Tier 2-3 ready)
   40-59: Developing (profile work needed)
   20-39: Early stage (foundations to build)
   0-19: Foundation (identity building phase)

**Q: Can I share my results?**
A: Results are for your personal use. You may share the insights.

**Q: What if I forget the password?**
A: Email support@axiomconsulting.com to reset.

**Q: Is this AI-generated feedback?**
A: No. All analysis is based on real patterns in your resume.
   All scores calculated from your answers using the AXIOM formula.

**Q: How do I follow up on recommendations?**
A: Review your tier assignments and next steps.
   Contact us for consulting support.

**Q: Is there a mobile version?**
A: Yes, the platform is fully responsive on mobile/tablet.
```

---

## Deployment Commands Cheatsheet

```bash
# Vercel Deployment
vercel login
vercel
vercel --prod

# Change Password
vercel env add AXIOM_PASSWORD --prod

# View Logs
vercel logs axiom-platform

# Local Testing Before Deployment
npm run dev

# Build for Production
npm run build
npm run start

# Git Push (auto-deploys from Vercel)
git add -A
git commit -m "Update"
git push origin main
```

---

## Next Steps

1. **Choose Deployment:** Vercel (recommended) or self-hosted
2. **Set Password:** Unique, secure, shared securely with clients
3. **Configure Domain:** Custom domain (branded for your consulting)
4. **Test Everything:** Run through complete assessment yourself
5. **Prepare Docs:** Client guide, FAQ, support contacts
6. **Launch:** Share URL and password with clients
7. **Monitor:** Track usage and engagement
8. **Iterate:** Gather feedback and improve

---

## Support Resources

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **GitHub Setup:** https://github.com/new

---

## Summary

✅ **Deployment:** 3 minutes to Vercel
✅ **Client Access:** Single URL + password
✅ **Cost:** Free or ~$20/month
✅ **Maintenance:** Auto-updates via GitHub
✅ **Security:** HTTPS + environment variables
✅ **Monitoring:** Real-time Vercel dashboard
✅ **Scalability:** Handles unlimited clients

**Your platform is production-ready today.**
