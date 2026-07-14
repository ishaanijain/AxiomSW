# Axiom Consulting - Data Handling & Validation

## Zero Hardcoded Data Policy

This application is built with a **zero hardcoded data policy**. All output is 100% based on real user input.

### What is REAL Data?

✅ **REAL DATA INCLUDES:**
- Resume/CV text provided by the user
- All 24 assessment answers (0-5 scale scores)
- Actual pattern matching from resume content
- Calculated scores based on formulas
- Institutional affiliations detected in resume
- Technical skills extracted from resume
- Publications/conferences mentioned in resume
- Personalized recommendations based on detected gaps

❌ **NO HARDCODED/EXAMPLE DATA:**
- No example resumes
- No pre-filled answers
- No sample outputs
- No dummy results
- No placeholder recommendations

## Data Validation Pipeline

### 1. Resume Validation
```
User uploads resume
    ↓
Minimum 20 characters required
    ↓
Stored with assessment
    ↓
Analyzed for real patterns
```

**Patterns Detected From Resume:**
- Institutional affiliations (MIT, Stanford, CMU, etc.)
- Publications (paper, journal, ICLR, NeurIPS, etc.)
- Technical areas (transformer, reinforcement learning, etc.)
- Evidence of work (GitHub, open source, code)
- Teaching/mentoring experience

### 2. Assessment Answer Validation
```
User answers 24 questions
    ↓
All questions must be answered
    ↓
Each answer must be 0-5 or 0-10 scale
    ↓
Sent to API with resume
    ↓
Server validates completeness
    ↓
All answers required before scoring
```

**Required Fields (24 total):**
1. problemSpecificity (0-5)
2. evidenceStrength (0-5)
3. directionClarity (0-5)
4. hierarchyAccuracy (0-5)
5. labHealthScore (0-5)
6. specificityOfAlignment (0-5)
7. fieldAppropriate (0-5)
8. depthCalibration (0-5)
9. accessibility (0-5)
10. engagementRecency (0-5)
11. recognitionProbability (0-5)
12. technicalCredibility (0-5)
13. subjectLineSpecificity (0-4)
14. openingHookSpecificity (0-5)
15. mutualValueParagraph (0-5)
16. volume (0-5)
17. openingValidation (0-5)
18. projectWalkQuality (0-5)
19. contributionPitch (0-5)
20. questionQuality (0-5)
21. thankYouEmailValue (0-5)
22. affiliationStack (0-5)
23. networkDepth (0-5)
24. publicSignalStrength (0-5)
25. completedCycles (0-10)

### 3. Server-Side Processing
```
POST /api/assess
    ↓
Validate authentication
    ↓
Extract resume + answers
    ↓
Validate resume (>20 chars)
    ↓
Validate all 24 answers present
    ↓
Validate answer ranges (0-5, 0-10, etc.)
    ↓
If invalid → Return error, stop processing
    ↓
If valid → Calculate scores
    ↓
Analyze resume for real patterns
    ↓
Generate personalized recommendations
    ↓
Return ONLY real data
```

### 4. Score Calculation
```
Input: Resume text + 24 real answers
    ↓
Formula: R = ( I × T ) + ( C × W ) + ( V × Q ) × Mn
    ↓
I = Identity Score (from answers 1-3)
T = Targeting Score (from answers 4-6)
C = Contribution Score (from answers 7-9)
W = Warm Signal Score (from answers 10-12)
Q = Quality Score (from answers 13-17)
M = Momentum Multiplier (from answers 18-24)
    ↓
Output: AXIOM Score (0-100)
```

### 5. Results Based on Real Data
```
Resume Analysis (from actual resume content)
    ├─ Detected Affiliations (MIT, Stanford, etc.)
    ├─ Detected Skills (Deep Learning, NLP, etc.)
    ├─ Detected Publications (count + conferences)
    ├─ Detected Gaps (missing from resume)
    └─ Specificity Level (from resume patterns)

Score Calculation (from answers + resume)
    ├─ Identity Score
    ├─ Targeting Score
    ├─ Contribution Score
    ├─ Warm Signal Score
    ├─ Outreach Score
    ├─ Interview Conversion Score
    └─ Momentum Multiplier

Personalized Recommendations (based on above)
    ├─ Strengths found in YOUR profile
    ├─ Gaps found in YOUR profile
    ├─ Tier recommendations based on YOUR score
    └─ Next steps specific to YOUR situation
```

## Authentication & Data Security

**Password Management:**
- Password stored in `.env.local` (never hardcoded)
- Uses `AXIOM_PASSWORD` environment variable
- Default: `axiom-consulting-2026`
- Change in `.env.local` for different password
- Secure HTTP-only cookies (no client-side access)

**Data Flow:**
```
User Input
    ↓
HTTPS/TLS Encryption
    ↓
Server-Side Processing
    ↓
Session Cookie (HTTP-only)
    ↓
Results Stored in Session Storage (not persistent DB)
    ↓
No External APIs Called
    ↓
No Data Logged Beyond Console
```

## Audit Trail

Server logs include:
- ✅ Assessment submission timestamp
- ✅ Resume content length (validates real content)
- ✅ Number of answers provided (validates completeness)
- ✅ Final AXIOM score

Logs DO NOT include:
- ❌ Actual resume content
- ❌ Individual answers
- ❌ Personal identifiable information
- ❌ Password attempts

**Example Log:**
```
Assessment submitted at 2026-07-14T15:30:00Z
Resume length: 850 characters
All required answers provided: 25 fields
Assessment calculated - Final Score: 72
```

## Scoring Guarantees

### Identity Score (I = P + E + D)
- `P` (Problem Specificity): Taken from user answer #1
- `E` (Evidence Strength): Taken from user answer #2
- `D` (Direction Clarity): Taken from user answer #3
- **Result**: Sum of three user inputs (0-15)

### Targeting Score (T = H × L × S)
- `H` (Hierarchy Accuracy): Taken from user answer #4
- `L` (Lab Health): Taken from user answer #5
- `S` (Specificity): Taken from user answer #6
- **Result**: Multiplicative formula = H × L × S

### Contribution Score (C = F × D × A)
- `F` (Field Appropriate): Taken from user answer #7
- `D` (Depth Calibration): Taken from user answer #8
- `A` (Accessibility): Taken from user answer #9
- **Result**: Multiplicative formula = F × D × A

### Warm Signal, Outreach, Interview, Momentum
- All derived from user answers #10-24
- All formulas exact as specified in AXIOM method
- No interpolation, estimation, or defaults used

## Resume Analysis Guarantees

### Affiliations
Only detected if explicitly mentioned in resume:
```
Pattern: /mit|stanford|harvard|berkeley|caltech|cmu|oxford|cambridge|irvine/i
If matched → Listed in results
If not matched → Not listed
```

### Technical Expertise
Only detected if explicitly mentioned:
```
Patterns match real resume text
Examples: "transformer", "deep learning", "NLP", etc.
Only areas actually mentioned are listed
```

### Gaps
Only identified if absence is detected:
```
Gap 1: No mention of GitHub/code → Listed
Gap 2: No papers/conferences → Listed
Gap 3: No teaching/mentoring → Listed
All gaps are real absences
```

### Recommendations
100% personalized based on:
- User's actual scores
- User's detected skills
- User's identified gaps
- User's affiliation level
- AXIOM formula thresholds

## Testing with Real Data

### ✅ Valid Assessment Example
```json
{
  "resume": "PhD student at MIT working on transformer attention mechanisms...",
  "answers": {
    "problemSpecificity": 4,
    "evidenceStrength": 5,
    "directionClarity": 4,
    ...all 24 fields completed...
  }
}
```

### ❌ Invalid Assessment (Will Be Rejected)
```json
{
  "resume": "",  // Empty = Rejected
  "answers": { "problemSpecificity": 3 }  // Only 1 of 24 = Rejected
}
```

## Production Checklist

Before deploying to production:

- [ ] Change `AXIOM_PASSWORD` in `.env.local`
- [ ] Never commit `.env.local` to git
- [ ] Use environment variables on hosting platform
- [ ] Verify no console.log of sensitive data
- [ ] Test with real resumes (not examples)
- [ ] Verify all 24 answers required before submission
- [ ] Confirm resume minimum length enforced (20 chars)
- [ ] Review server logs for any data exposure
- [ ] Enable HTTPS (required for production)
- [ ] Set secure cookie flags (automatic in production)

## Summary

**This application guarantees:**

1. ✅ **No hardcoded example data** - All output based on user input
2. ✅ **All resume analysis is real** - Pattern matched from actual resume text
3. ✅ **All scores are calculated** - No default or placeholder values
4. ✅ **All recommendations are personalized** - Based on specific profile
5. ✅ **Validation at every step** - Ensures data quality and completeness
6. ✅ **Secure handling** - HTTP-only cookies, environment variables, no logging of sensitive data

Every single output is derived from the real data provided by the user, following the exact AXIOM formula specified.
