# Axiom Consulting Platform - Setup & Usage Guide

## Quick Start

### Prerequisites
- Node.js 18+ (preferably 24 LTS)
- npm or pnpm
- Git (for version control)

### Installation

```bash
cd /Users/ishaanijain/Documents/swAxiom/axiom-platform
npm install
```

### Configure Environment

Edit `.env.local`:
```env
AXIOM_PASSWORD=axiom-consulting-2026
NODE_ENV=development
```

Change the password to your desired shared access password.

### Run Development Server

```bash
npm run dev
```

Access at: `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run start
```

## Data Flow - How Real Data Works

### Step 1: User Authentication
```
User enters password → Validated against AXIOM_PASSWORD → Creates HTTP-only cookie
```

**Example:**
- Password in `.env.local`: `axiom-consulting-2026`
- User enters: `axiom-consulting-2026` → ✅ Access granted
- User enters: `wrong-password` → ❌ Access denied

### Step 2: Resume Upload
```
User pastes resume → Minimum 20 characters validated → Stored in form state
```

**Example Valid Resume:**
```
Senior researcher at MIT CSAIL working on transformer architectures 
for protein structure prediction. Published papers on attention 
mechanisms in ICLR and NeurIPS. GitHub contributions to PyTorch ecosystem.
```

**Example Invalid Resume:**
```
abc  ← Only 3 characters, rejected
```

### Step 3: Answer 7 Question Sets (24 Total Answers)

**Step 1:** Problem Specificity (0-5)
- 0 = "I like computer science"
- 5 = Full research framing with methods and open questions

**Step 2:** Evidence Strength (0-5)
- 0 = No projects or code
- 5 = Public work credible at PhD-student level

**Step 3:** Direction Clarity (0-5)
- User self-assesses clarity of research direction

**Step 4-6:** Lab Targeting
- Hierarchy Accuracy (0-5)
- Lab Health Score (0-5)
- Specificity of Alignment (0-5)

**Step 7:** Contribution & Warm Signal
- Field Appropriateness (0-5)
- Depth Calibration (0-5)
- Accessibility (0-5)
- Engagement Recency (0-5)
- Recognition Probability (0-5)
- Technical Credibility (0-5)

**Step 8:** Outreach Quality
- Subject Line Specificity (0-4)
- Opening Hook Specificity (0-5)
- Mutual Value Paragraph (0-5)
- Volume (0-5)

**Step 9:** Interview & Momentum
- Opening Validation (0-5)
- Project Walk Quality (0-5)
- Contribution Pitch (0-5)
- Question Quality (0-5)
- Thank You Email Value (0-5)
- Affiliation Stack (0-5)
- Network Depth (0-5)
- Public Signal Strength (0-5)
- Completed Cycles (0-10)

**All 24+ questions must be answered before submission.**

### Step 4: Server-Side Processing
```
Resume + 24 Answers → Sent to /api/assess
    ↓
Validation:
  - Resume length > 20 chars
  - All 24 answers present
  - All answers in valid ranges (0-5 or 0-10)
    ↓
Resume Analysis:
  - Extract institutional affiliations (MIT, Stanford, etc.)
  - Identify publications (ICLR, NeurIPS, etc.)
  - Detect technical expertise (transformers, NLP, etc.)
  - Find gaps (no GitHub, no papers, etc.)
    ↓
Score Calculation:
  - Identity Score (I = P + E + D)
  - Targeting Score (T = H × L × S)
  - Contribution Score (C = F × D × A)
  - Warm Signal Score (W = E + R + T)
  - Outreach Quality (Q = S + H + MV + V)
  - Interview Conversion (IC = O + PW + CP + Q + TY)
  - Momentum (M = A × N × PS × Cycles/10)
    ↓
Main Formula: R = (I × T) + (C × W) + (V × Q) × M
    ↓
Result: AXIOM Score (0-100)
```

### Step 5: Personalized Results

**Results Include:**
1. **AXIOM Score** (0-100)
   - 80+: Excellent, ready for top-tier placements
   - 60-79: Strong, target Tier 2-3
   - 40-59: Developing, profile work needed
   - 20-39: Early stage, focus on foundations
   - <20: Foundation stage, build identity

2. **Your Profile Summary**
   - The exact resume you provided (displayed)
   - Resume analysis metadata (length in chars)

3. **Detected Strengths** (from YOUR resume)
   - Example: "MIT affiliation" (only if you mentioned MIT)
   - Example: "Published research" (only if you mentioned papers)
   - Example: "GitHub contributions" (only if you mentioned code)

4. **Identified Gaps** (missing from YOUR resume)
   - Example: "No public code repositories mentioned"
   - Example: "No publications or conference presentations"
   - Example: "Limited evidence of teaching/mentoring"

5. **Score Breakdown**
   - Component scores with visual bars
   - Multiplicative vs additive breakdown
   - Momentum multiplier effect

6. **Personalized Recommendations**
   - Based on YOUR scores
   - Based on YOUR detected strengths
   - Based on YOUR identified gaps
   - Tier-specific advice

## Real Data Examples

### Example 1: Strong PhD Profile

**Input:**
```
Resume: "PhD student at MIT CSAIL. Published 3 papers on 
transformer attention mechanisms in ICLR. GitHub repo with 
10k stars. Working on neural network robustness. 
Mentoring 2 undergrads."

Answers: 
- problemSpecificity: 4 (specific problem named)
- evidenceStrength: 5 (public work credible)
- directionClarity: 4 (clear research direction)
- [... all 24 answers at 4-5 level ...]
```

**Output:**
```
AXIOM Score: 82
Detected Strengths:
  ✓ MIT affiliation
  ✓ Published research (3 mentions)
  ✓ Open source contributions
  ✓ Teaching/mentoring evidence
  ✓ Expertise in Deep Learning

Recommendation:
"Excellent profile. Your affiliations (MIT) are strong 
assets. You are ready for immediate outreach to top-tier 
targets (Tier 1: PhD students Year 2-4) with high 
conversion probability."
```

### Example 2: Early-Stage Profile

**Input:**
```
Resume: "Master's student interested in machine learning. 
Completed ML coursework. Built personal project for 
image classification. Looking to get into research."

Answers:
- problemSpecificity: 1 (general interest)
- evidenceStrength: 2 (personal project, not public)
- directionClarity: 2 (vague direction)
- [... answers at 1-2 level ...]
```

**Output:**
```
AXIOM Score: 18
Detected Strengths:
  ✓ Machine learning interest
  ✓ Project building
  ✓ Educational engagement

Gaps Identified:
  - No public code repositories mentioned
  - No publication or presentation record
  - Limited evidence of research direction

Recommendation:
"Foundation stage. Your profile shows 'General interest 
mentioned'. Use this assessment as a roadmap: 
1) Build public GitHub projects
2) Define specific research problem
3) Then begin strategic outreach"
```

### Example 3: Research-Focused Profile

**Input:**
```
Resume: "Postdoc at Stanford studying protein folding. 
4 papers in Nature Methods and Bioinformatics. 
Open-source molecular simulation package on GitHub 
(5k stars). Previously at UC Berkeley. Strong in 
computational biology and deep learning."

Answers:
- problemSpecificity: 5 (full framing with methods)
- evidenceStrength: 5 (public work at PhD+ level)
- directionClarity: 5 (clear research direction)
- [... answers at 4-5 level ...]
```

**Output:**
```
AXIOM Score: 88
Detected Strengths:
  ✓ Stanford affiliation
  ✓ Published research (4 mentions)
  ✓ Open source package with significant reach
  ✓ Expertise in Computational Biology & Deep Learning
  ✓ Multi-institutional background

Recommendation:
"Excellent profile. Your research demonstrates high-level 
expertise across computational biology and deep learning. 
Your publicly visible work (5k-star GitHub package, 
4+ publications) provides strong credibility signal. Ready 
for leadership roles at top tier."
```

## Validation Rules

### Resume Validation
- ✅ Minimum 20 characters
- ✅ Must be a string
- ❌ Empty → Rejected
- ❌ Only whitespace → Rejected
- ❌ Too short → Rejected

### Answer Validation
- ✅ All 24+ questions must have answers
- ✅ Answers must be numbers
- ✅ Answers must be in range (0-5 or 0-10)
- ❌ Missing any question → Rejected
- ❌ Non-numeric answer → Rejected
- ❌ Out of range → Rejected

### Server-Side Validation
All data is re-validated on the server:
```
POST /api/assess receives:
{
  resume: "...",           // Must be > 20 chars
  answers: {
    problemSpecificity: 4,  // Must be 0-5
    evidenceStrength: 5,    // Must be 0-5
    ...all 24 fields...
  }
}

If any validation fails → Return error with details
If all valid → Calculate and return real results
```

## Deployment to Vercel

### Prerequisites
- Vercel account
- Connected GitHub repo (or push to Vercel)

### Deploy
```bash
vercel deploy
```

### Configure Environment Variable
On Vercel dashboard:
1. Go to Project Settings → Environment Variables
2. Add: `AXIOM_PASSWORD=your-secure-password`
3. Redeploy

### Verify Production
```
https://your-axiom-project.vercel.app
```

## Security Checklist

- [ ] Change password in `.env.local` before first use
- [ ] Never commit `.env.local` to git
- [ ] Use environment variables on Vercel
- [ ] Enable HTTPS (automatic with Vercel)
- [ ] Review console logs for data exposure
- [ ] Test with real resume data
- [ ] Verify no default/example values in output
- [ ] Confirm all user data is validated
- [ ] Check that only real-derived data is shown

## Troubleshooting

### "Invalid password"
- ✅ Check spelling in `.env.local`
- ✅ Verify no extra spaces
- ✅ Restart dev server after .env change

### "Missing answers" error
- ✅ Ensure ALL 24+ questions are answered
- ✅ Check that all sliders/inputs have values
- ✅ Don't skip any steps

### Resume not analyzed
- ✅ Resume must be > 20 characters
- ✅ Resume text must match patterns (not case-sensitive)
- ✅ Results show what was actually detected

### Server errors
- ✅ Check terminal logs: `npm run dev`
- ✅ Look for validation error messages
- ✅ Verify network request in browser DevTools

## File Structure

```
axiom-platform/
├── app/
│   ├── api/
│   │   ├── auth/route.ts          # Authentication
│   │   └── assess/route.ts        # Scoring (validates all data)
│   ├── components/
│   │   ├── LoginForm.tsx          # Password entry
│   │   ├── AssessmentForm.tsx     # 7-step form with validation
│   │   └── ResultsDisplay.tsx     # Shows real results
│   ├── assess/page.tsx            # Assessment page
│   ├── results/page.tsx           # Results page
│   └── page.tsx                   # Login page
├── lib/
│   ├── types.ts                   # Type definitions
│   └── scoring.ts                 # AXIOM formula + resume analysis
├── .env.local                     # Configuration (NEVER commit)
├── package.json
└── DATA_HANDLING.md               # Data policy document
```

## Support

For issues or questions:
1. Check DATA_HANDLING.md for data policy details
2. Review console logs for specific errors
3. Verify all inputs meet validation requirements
4. Ensure environment variables are set correctly

## Summary

**This platform ensures:**
- ✅ 100% real data-based assessments
- ✅ All output derived from user input
- ✅ Strict validation at every step
- ✅ Personalized, specific recommendations
- ✅ No hardcoded or example data
- ✅ Secure password-based access
- ✅ Production-ready on Vercel
