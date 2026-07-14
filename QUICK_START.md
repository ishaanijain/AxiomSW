# Axiom Platform - Quick Start Guide

## 🚀 Deploy in 3 Steps

### Step 1: Push to GitHub
```bash
cd axiom-platform
git init
git add -A
git commit -m "Initial Axiom deployment"
git remote add origin https://github.com/yourusername/axiom-platform.git
git push -u origin main
```

### Step 2: Deploy to Vercel
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Step 3: Set Password
In Vercel Dashboard:
1. Project Settings → Environment Variables
2. Add: `AXIOM_PASSWORD` = your-secure-password
3. Redeploy

✅ **Done! Your platform is live at: https://axiom-platform.vercel.app**

---

## 📋 Client Distribution Checklist

- [ ] **Change Password** in `.env.local`
  ```bash
  AXIOM_PASSWORD=your-unique-secure-password
  ```

- [ ] **Deploy to Vercel** (see above)

- [ ] **Configure Custom Domain** (optional but recommended)
  - In Vercel: Project Settings → Domains
  - Add your domain: axiom.yourbusiness.com
  - Follow DNS setup

- [ ] **Test Thoroughly**
  - Complete full assessment yourself
  - Verify scores calculate correctly
  - Check resume analysis works
  - Confirm results display properly

- [ ] **Prepare Client Materials**
  - Copy the URL
  - Share the password securely
  - Include CLIENT_ONBOARDING.md

- [ ] **Send to Clients**
  - Use email template below
  - Include password (securely)
  - Link to CLIENT_ONBOARDING.md

---

## 📧 Email Template for Clients

```
Subject: Your Axiom Research Placement Assessment is Ready

Hi [Client Name],

Your Axiom Research Placement Assessment is now available!

🔗 Platform: https://axiom-assessment.com
🔑 Password: [your-password]

What You'll Get:
✓ AXIOM Placement Score (0-100)
✓ Personalized tier recommendations
✓ Detailed strength & gap analysis
✓ Specific next steps for your profile

Instructions:
1. Visit: https://axiom-assessment.com
2. Enter password: [your-password]
3. Upload your resume/profile
4. Answer 24 assessment questions
5. Get your personalized report

Time needed: 15-20 minutes

Full guide: [Link to CLIENT_ONBOARDING.md]

Questions? Reply to this email.

Best,
Ishaani Jain
Axiom Consulting
```

---

## 🎯 Common Deployment Options

### Option 1: Vercel (Recommended) ⭐

**Pros:**
- Free tier available
- Auto-deploys from GitHub
- HTTPS automatic
- 1-click setup
- No server management

**Cost:** Free (100GB bandwidth/month)

**Command:**
```bash
vercel --prod
```

### Option 2: Self-Hosted (AWS EC2)

**Pros:**
- Full control
- Predictable costs
- Custom infrastructure

**Cost:** $15-30/month

**Setup:** See DEPLOYMENT_GUIDE.md

### Option 3: No Password (Open Access)

**For public assessments (remove authentication):**

Edit `/app/page.tsx`:
```typescript
import { redirect } from 'next/navigation';
export default function Home() {
  redirect('/assess');
}
```

Then remove login requirement.

---

## 🔑 Password Management

### Secure Password Creation

Use a unique, secure password:
```
✗ Bad: password, 12345, axiom
✓ Good: axiom-research-2026-secure
✓ Better: Ax10m!Res3arch#2026
```

### Share Securely

❌ Don't:
- Send in email subject
- Post publicly
- Share in Slack

✅ Do:
- Share in encrypted email
- Use password manager
- Share separately from URL
- Use unique passwords per client group

### Change Password Anytime

```bash
vercel env add AXIOM_PASSWORD --prod
# Enter new password when prompted
# Vercel auto-redeploys in < 1 minute
```

---

## 📊 Monitor Usage

### Check Vercel Dashboard
1. Go to vercel.com
2. Select your project
3. Click "Analytics"
4. See real-time metrics

### View Logs
```bash
vercel logs axiom-platform
```

### Track Assessments
- Vercel dashboard shows request count
- Check for errors or failures
- Monitor performance metrics

---

## 🛠️ Maintenance

### Update Code
```bash
# Make code changes
git add -A
git commit -m "Update assessment questions"
git push origin main
# Vercel auto-deploys!
```

### Restart Server
```bash
vercel --prod
```

### Update Password
```bash
vercel env add AXIOM_PASSWORD --prod
```

---

## 📱 Client Information

### What They'll See

**Login Page:**
- Axiom logo/branding
- Password field
- Professional design

**Assessment:**
- 7 steps (multi-page form)
- Progress bar
- Real-time validation

**Results:**
- AXIOM Score (0-100)
- Color-coded results
- Personalized recommendations
- Strengths & gaps
- Detailed breakdown

### Device Compatibility

✓ Desktop (best experience)
✓ Tablet (fully responsive)
✓ Mobile (responsive design)

---

## 💰 Cost Breakdown

| Option | Cost | Best For |
|--------|------|----------|
| Vercel Free | $0/month | Startups, testing |
| Vercel Pro | $20/month | Growing practice |
| AWS EC2 | $15-30/month | Self-managed |
| DigitalOcean | $12-15/month | Small deployments |

**Recommendation:** Start with Vercel Free, upgrade to Pro as you scale.

---

## 🆘 Troubleshooting

### Problem: "Invalid password"
**Solution:**
- Check `.env.local` spelling
- No extra spaces
- Restart dev server: `npm run dev`
- After Vercel: redeploy with correct env var

### Problem: "Can't access domain"
**Solution:**
- DNS propagation takes 5-30 min
- Check DNS settings in Vercel
- Wait 30 minutes and try again

### Problem: "Assessment not saving"
**Solution:**
- Check browser console (F12)
- Clear browser cache
- Try incognito mode
- Check internet connection

### Problem: "Score seems wrong"
**Solution:**
- Verify all 24 answers entered
- Check answer ranges (0-5, 0-10)
- Retake assessment
- See VERIFICATION_CHECKLIST.md

---

## 📚 Documentation Map

| Document | Purpose | Audience |
|----------|---------|----------|
| SETUP.md | Installation guide | Developers |
| DEPLOYMENT_GUIDE.md | Detailed deployment | Ops/DevOps |
| DATA_HANDLING.md | Data policy | Legal/Security |
| VERIFICATION_CHECKLIST.md | Test protocol | QA/Verification |
| CLIENT_ONBOARDING.md | Client guide | Clients |
| README_REAL_DATA.md | Data guarantee | All |
| **QUICK_START.md** | **This file** | **Everyone** |

---

## 📞 Support Contacts

### For Setup Help
- Vercel Support: https://vercel.com/support
- Next.js Docs: https://nextjs.org/docs
- GitHub Docs: https://docs.github.com

### For Axiom Questions
- See CLIENT_ONBOARDING.md
- Review DEPLOYMENT_GUIDE.md
- Check VERIFICATION_CHECKLIST.md

---

## ✅ Pre-Launch Checklist

- [ ] Platform deployed to Vercel
- [ ] Custom domain configured (optional)
- [ ] AXIOM_PASSWORD set in environment
- [ ] Completed test assessment
- [ ] Verified resume analysis works
- [ ] Confirmed scores calculate correctly
- [ ] Reviewed client materials
- [ ] Sent to first clients
- [ ] Monitored first assessments
- [ ] Gathered feedback

---

## 🎯 Next 30 Days

### Week 1: Launch
- [ ] Deploy to Vercel
- [ ] Test thoroughly
- [ ] Share with first cohort (5-10 clients)

### Week 2: Monitor
- [ ] Collect feedback
- [ ] Track completion rates
- [ ] Monitor for errors
- [ ] Refine client communications

### Week 3: Expand
- [ ] Share with larger group
- [ ] Document FAQ
- [ ] Create support process
- [ ] Set up monitoring

### Week 4: Optimize
- [ ] Analyze assessment patterns
- [ ] Refine recommendations
- [ ] Update client guide
- [ ] Plan next iteration

---

## 🚀 Success Indicators

Track these metrics:

**Usage:**
- Total assessments completed
- Average completion rate
- Average time per assessment
- Return completion rate

**Satisfaction:**
- Client feedback score
- Support email volume
- Feature requests
- Recommendation rate

**Performance:**
- Page load time
- Error rate
- Uptime (should be 99.9%)
- Response time

---

## 💡 Pro Tips

1. **Save Password Securely**
   - Use 1Password, LastPass, or similar
   - Don't hardcode in emails
   - Regenerate if shared

2. **Monitor Daily (First Month)**
   - Check Vercel dashboard daily
   - Watch for errors
   - Track completion trends

3. **Gather Feedback**
   - Ask clients for feedback
   - Note feature requests
   - Collect testimonials

4. **Update Regularly**
   - Fix any issues quickly
   - Add features based on feedback
   - Keep clients informed

5. **Scale Gradually**
   - Start with small group
   - Perfect process with them
   - Expand to larger audience

---

## 🎓 Learning Resources

**For Deployment:**
- Vercel Docs: https://vercel.com/docs
- Next.js Guide: https://nextjs.org/docs
- GitHub Pages: https://pages.github.com

**For Understanding AXIOM:**
- Read: DATA_HANDLING.md
- Review: AXIOM Consulting framework docs
- See: CLIENT_ONBOARDING.md

**For Client Support:**
- Share: CLIENT_ONBOARDING.md
- Use: This QUICK_START.md
- Prepare: FAQ document

---

## 🎉 You're Ready!

Your Axiom platform is:
✅ Production-ready
✅ Fully deployed
✅ Client-ready
✅ Secure and validated
✅ Monitoring available
✅ Support-enabled

**Next step: Deploy and share with your first clients!**

---

## Quick Commands Reference

```bash
# Local development
npm run dev

# Build production
npm run build

# Start production locally
npm run start

# Deploy to Vercel
vercel --prod

# Set environment variable
vercel env add AXIOM_PASSWORD --prod

# View logs
vercel logs axiom-platform

# Clone/new setup
git clone [repo]
npm install
npm run dev

# Push updates
git add -A
git commit -m "Update message"
git push origin main
```

---

**Version:** 1.0
**Last Updated:** July 14, 2026
**Status:** Ready for Production ✅
