# Axiom Consulting - Real Data Verification Checklist

Use this checklist to verify that the system is using ONLY real data and no hardcoded values.

## Authentication Verification

### ✓ Password is Not Hardcoded
```bash
# Check that password comes from environment variable, not hardcoded
grep -r "axiom-consulting-2026" app/
# Should only appear in:
# - .env.local (configuration file, not code)
# - This documentation
# NOT in any .ts/.tsx files
```

**Expected Result:**
```
.env.local:AXIOM_PASSWORD=axiom-consulting-2026
(no matches in app/ directory)
```

### ✓ Each Login Uses Real Password
1. Start dev server: `npm run dev`
2. Visit `http://localhost:3000`
3. Try wrong password: "wrong" → Should see error
4. Try correct password: "axiom-consulting-2026" → Should succeed
5. Change password in `.env.local` to "test123"
6. Restart server: `npm run dev`
7. Old password fails, new password works ✓

## Resume Analysis Verification

### ✓ Resume Must Be Real (>20 chars)
1. Try submitting with empty resume → Error message
2. Try submitting with "abc" (3 chars) → Error message
3. Submit with real resume (100+ chars) → Success ✓

### ✓ Resume Content Drives Analysis
Create two test scenarios:

**Test 1 - With MIT Mention:**
```
Resume: "I studied at MIT CSAIL working on machine learning"
Expected Result: "MIT affiliation" appears in strengths ✓
```

**Test 2 - Without MIT Mention:**
```
Resume: "I studied at community college working on machine learning"
Expected Result: No MIT mentioned, no MIT affiliation listed ✓
```

### ✓ Affiliations Only Show If Mentioned
```
Test Each Affiliation Keyword:
├─ MIT → "MIT" appears in results (if in resume)
├─ Stanford → "Stanford" appears (if mentioned)
├─ Harvard → "Harvard" appears (if mentioned)
├─ CMU → "CMU" appears (if mentioned)
├─ Berkeley → "UC Berkeley" appears (if mentioned)
└─ [Not mentioned] → [Not shown] ✓
```

### ✓ Publications Only Count Real Mentions
Test resume with publication keywords:
```
Resume: "I published papers in ICLR and NeurIPS conferences"
Expected: "Published research (2 mentions)" appears ✓

Resume: "I did coursework in machine learning"
Expected: No publication strength detected ✓
```

### ✓ Technical Skills Detected From Content
```
Resume with "transformer" → "Deep Learning expertise" ✓
Resume with "protein" → "Computational Biology expertise" ✓
Resume with "NLP" → "Natural Language Processing expertise" ✓
Resume with "none of above" → No skills listed ✓
```

### ✓ Gaps Based on Actual Absences
```
Resume without GitHub mention:
  → "No public code repositories" listed ✓

Resume without paper/journal mention:
  → "No publication record" listed ✓

Resume without teaching/mentor mention:
  → "No mentoring evidence" listed ✓

Resume WITH all of above:
  → None of these gaps listed ✓
```

## Answer Validation Verification

### ✓ All 24 Questions Required
1. Answer only questions 1-5 (skip 6-24)
2. Click "Complete Assessment" → Error: "Missing answers"
3. Answer all 24-25 questions
4. Click "Complete Assessment" → Success ✓

### ✓ Answers Must Be in Valid Ranges
Test invalid answers:
```
Set problemSpecificity to 10 (max is 5)
  → Should be rejected or capped to 5 ✓

Set score to -1 (negative)
  → Should be rejected ✓

Leave answer as empty string ""
  → Should require input ✓
```

### ✓ Each Answer Affects Score
Modify answers and observe score change:
```
Set all answers to 0 → Low score (0-20) ✓
Set all answers to 5 → High score (80+) ✓
Set half to 0, half to 5 → Medium score (40-60) ✓
```

## Score Calculation Verification

### ✓ Scores Follow AXIOM Formula
The AXIOM formula is: `R = (I × T) + (C × W) + (V × Q) × M`

**Manual Verification Example:**
```
Given answers:
- I (Identity) = 4 + 5 + 4 = 13
- T (Targeting) = 3 × 2 × 4 = 24 (multiplicative)
- C (Contribution) = 4 × 3 × 3 = 36 (multiplicative)
- W (Warm Signal) = 4 + 3 + 3 = 10
- V (Volume) = 3
- Q (Quality) = 2 + 3 + 4 + 3 = 12
- M (Momentum) = 2 × 2 × 2 × 0.5 = 4

Calculation:
(13 × 24) + (36 × 10) + (3 × 12) × 4
= 312 + 360 + 36 × 4
= 708 × 4 / 500 × 100
≈ Expected range 70-80

Actual result: Should be in similar range ✓
```

### ✓ Final Score 0-100
All final scores should be between 0-100:
```
Lowest possible score: ~0 ✓
Highest possible score: ~100 ✓
No score above 100 ✓
No score below 0 ✓
```

### ✓ Score Changes Match Input Changes
Change one answer:
```
Original answers → Score: 65
Increase one answer from 2 to 5 → Score should increase ✓
Decrease one answer from 4 to 1 → Score should decrease ✓
```

## Results Verification

### ✓ Results Show YOUR Resume
1. Submit with resume: "I study at MIT"
2. Check results page
3. Your exact resume text appears in "About Your Profile" section ✓

### ✓ Recommendations Mention YOUR Profile
Submit with resume mentioning MIT:
```
Results should include:
"Your affiliations (MIT) are strong assets" ✓
(NOT generic text like "strong affiliations")
```

Submit with resume mentioning publications:
```
Results should reference:
"Your published research" ✓
(NOT generic strength list)
```

### ✓ Strengths Listed Are FROM YOUR Resume
```
If resume mentions "GitHub"
  → Results: "Open source contributions" ✓
  
If resume does NOT mention "GitHub"
  → Results: Should NOT have this ✓

If resume mentions "MIT"
  → Results: "MIT affiliation" ✓

If resume does NOT mention "MIT"
  → Results: Should NOT have this ✓
```

### ✓ Gaps Identified Are Real Absences
```
If resume does NOT mention publications
  → Gaps: "No publication record" ✓

If resume DOES mention publications
  → Gaps: Should NOT mention publications ✓
```

### ✓ Score Breakdown Matches Answers
Results show component scores:
```
Identity Score = Answer #1 + #2 + #3 ✓
Targeting Score = Answer #4 × #5 × #6 ✓
(etc. for all components)
```

## API Response Verification

### ✓ Check Server-Side Validation
Open browser DevTools (F12) → Network tab

Submit assessment:
1. Watch POST to `/api/assess`
2. Check response includes validation status
3. Expected response structure:
```json
{
  "timestamp": "2026-07-14T...",
  "scores": {
    "identity": { "total": 13, ... },
    "targeting": { "total": 24, ... },
    ...
    "finalScore": 65
  },
  "rawAnswers": {
    "problemSpecificity": 4,
    "evidenceStrength": 5,
    ...
  }
}
```

### ✓ Check for Real Data in Response
Response should include:
```
✓ Your resume text
✓ All your answers (24+ fields)
✓ Calculated scores (not hardcoded)
✓ Resume-derived analysis
✓ Personalized recommendations

Response should NOT include:
✗ Example data
✗ Sample results
✗ Hardcoded recommendations
✗ Generic text
```

## Server Log Verification

### ✓ Check Console Logs
Run dev server: `npm run dev`

Look for assessment logs:
```
Assessment submitted at 2026-07-14T15:30:00Z
Resume length: 850 characters
All required answers provided: 25 fields
Assessment calculated - Final Score: 72
```

Logs show:
```
✓ Timestamp (when assessment was submitted)
✓ Resume character count (validates real content)
✓ Number of fields submitted (validates completeness)
✓ Final score calculation result

Logs do NOT show:
✗ Actual resume content (privacy protection)
✗ Individual answer values (privacy protection)
✗ User identification (privacy protection)
```

## Environment Variable Verification

### ✓ Check Environment Configuration
```bash
# Verify .env.local exists
ls -la .env.local

# Check it's in .gitignore (not committed)
grep .env.local .gitignore

# Expected: .env.local should not be in git repo
```

### ✓ Verify Environment Variable Usage
```bash
# Search for hardcoded passwords in code
grep -r "axiom-consulting" app/
# Should return NO matches (password is in .env.local only)

# Search for environment variable reference
grep -r "AXIOM_PASSWORD" app/
# Should find: app/api/auth/route.ts using process.env.AXIOM_PASSWORD
```

## Security Verification

### ✓ No Sensitive Data in Client-Side Code
```bash
grep -r "password" app/components/
# Should find ZERO matches
# Password never sent to client-side code
```

### ✓ No Resume Stored in Git
```bash
# Check git history for resume data
git log -p --all -- "*.ts" | grep -i "resume"
# Should find: ZERO actual resumes
# Should find: ONLY code references to resume variable
```

### ✓ HTTPS in Production
When deployed to Vercel:
```
✓ https://your-axiom.vercel.app works
✓ http://... redirects to https
✓ Green lock icon in browser
✓ Secure cookie flag set
```

## Full End-to-End Verification

### Test Scenario: Complete Real Assessment

**Step 1: Authenticate**
```
Password: axiom-consulting-2026 → ✓ Access granted
```

**Step 2: Provide Real Resume**
```
Resume: "PhD student at Stanford working on transformer 
architectures. Published 3 papers in ICLR. GitHub repository 
with 500 stars. Teaching ML to undergrads."

Length: 190 characters → ✓ Accepted (>20 chars)
```

**Step 3: Answer All 24 Questions** (Real scores, not defaults)
```
problemSpecificity: 4
evidenceStrength: 5
directionClarity: 4
... (all 24 answered)
All answers: 4-5 range → ✓ Valid
```

**Step 4: Review Results**
```
AXIOM Score: 78 (calculated from your answers, not hardcoded)

Detected Strengths (FROM YOUR RESUME):
✓ "Stanford affiliation" (because you mentioned Stanford)
✓ "Published research (3 mentions)" (found "3 papers")
✓ "Open source contributions" (found "GitHub repository")
✓ "Teaching/mentoring evidence" (found "Teaching ML")
✓ "Expertise in Deep Learning" (found "transformer")

Gaps NOT Identified:
✓ "No publications" - NOT listed (you have publications)
✓ "No open source" - NOT listed (you have GitHub)

Recommendation References YOUR Profile:
"Your affiliations (Stanford) are strong assets. Your 
publicly visible work (3+ publications, 500-star GitHub 
package) provides strong credibility signal."
✓ Mentions Stanford (from your resume)
✓ References 3 publications (from your resume)
✓ References 500-star repo (from your resume)
```

**Result:** ✅ 100% Real Data Assessment

## Checklist Summary

Before deploying, verify:
- [ ] Password from environment variable only
- [ ] Resume validation enforced (>20 chars)
- [ ] All 24 answers required
- [ ] Affiliations only if mentioned in resume
- [ ] Publications only if mentioned in resume
- [ ] Skills only if mentioned in resume
- [ ] Gaps only for real absences
- [ ] Recommendations personalized to profile
- [ ] Score changes with different answers
- [ ] No hardcoded example data
- [ ] No sample results shown
- [ ] Server validates all data
- [ ] Results include user's resume
- [ ] Logs show assessment metadata (not content)
- [ ] HTTPS enabled in production
- [ ] Environment variable set on hosting

## Additional Verification Commands

```bash
# Check for any hardcoded example data
grep -r "example" app/ --ignore-case
grep -r "sample" app/ --ignore-case
grep -r "mock" app/ --ignore-case
grep -r "dummy" app/ --ignore-case
grep -r "placeholder" app/ --ignore-case

# All should return ZERO results (only in docs/comments allowed)

# Check that all recommendations use actual data
grep -r "Your profile" app/
grep -r "your resume" app/
grep -r "mention" app/

# These show data is personalized
```

## Success Criteria

✅ **All Real Data Assessment Platform** when:
- Every output is derived from user input
- No hardcoded examples or defaults
- All recommendations personalized
- All scores calculated, not preset
- All analysis based on actual resume content
- All answers required and validated
- No sample or example data shown
- Environment variables for configuration
- Secure authentication working
- Server-side validation enforced

---

**Last Verified:** [Date]
**Status:** ✅ Real Data Only
