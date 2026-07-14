import type { AssessmentInput, AxiomScoreBreakdown } from './types';

interface ResumeAnalysis {
  keyStrengths: string[];
  gaps: string[];
  publicSignals: string[];
  affiliations: string[];
  researchSpecificity: string;
}

// Extract name from resume text
export function extractNameFromResume(resume: string): string {
  if (!resume || resume.length === 0) return 'Researcher';

  const lines = resume.split('\n');

  // Check first few lines for name patterns
  for (let i = 0; i < Math.min(3, lines.length); i++) {
    const line = lines[i].trim();

    // Look for lines with 2-4 capitalized words (likely a name)
    const nameMatch = line.match(/^([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})/);
    if (nameMatch) {
      const potentialName = nameMatch[1];
      // Skip if it looks like an institution or common keyword
      if (!/^(Research|PhD|Professor|Dr|Ms|Mr|Mrs|Study|Program|Institute|University)/i.test(potentialName)) {
        return potentialName;
      }
    }
  }

  return 'Researcher';
}

// Generate a clean profile summary from resume
export function generateProfileSummary(resume: string, keyStrengths: string[]): string {
  if (!resume || resume.length === 0) return 'No profile provided.';

  // Truncate and clean the resume text
  let summary = resume.trim();

  // If it's more than 500 characters, take first sentence or truncate
  if (summary.length > 500) {
    const firstSentence = summary.match(/^[^.!?]*[.!?]/);
    if (firstSentence) {
      summary = firstSentence[0];
    } else {
      summary = summary.substring(0, 500) + '...';
    }
  }

  // Clean up common artifacts from text extraction
  summary = summary
    .replace(/%PDF[^%]*/g, '') // Remove PDF headers
    .replace(/\/[A-Z][a-z]+\s*/g, '') // Remove PDF object markers
    .replace(/\[.*?\]/g, '') // Remove brackets
    .replace(/\(.*?FlateDecode.*?\)/g, '') // Remove encoding info
    .trim();

  return summary.length > 50 ? summary : resume.substring(0, 200);
}

function analyzeResume(resume: string): ResumeAnalysis {
  const lowerResume = resume.toLowerCase();

  const keyStrengths: string[] = [];
  const gaps: string[] = [];
  const publicSignals: string[] = [];
  const affiliations: string[] = [];

  // Check for institutional affiliations
  const affiliationPatterns = [
    { pattern: /mit|massachusetts institute/i, name: 'MIT' },
    { pattern: /stanford/i, name: 'Stanford' },
    { pattern: /harvard/i, name: 'Harvard' },
    { pattern: /berkeley|uc berkeley/i, name: 'UC Berkeley' },
    { pattern: /caltech/i, name: 'Caltech' },
    { pattern: /cmu|carnegie mellon/i, name: 'CMU' },
    { pattern: /oxford|cambridge/i, name: 'Oxbridge' },
    { pattern: /uc irvine|uci|irvine/i, name: 'UC Irvine' },
  ];

  affiliationPatterns.forEach(aff => {
    if (aff.pattern.test(resume)) {
      affiliations.push(aff.name);
    }
  });

  // Check for publications
  const pubMatches = resume.match(/published?|paper|journal|conference|iclr|neurips|icml|nips|cvpr|iccv|eccv/gi);
  if (pubMatches && pubMatches.length > 0) {
    keyStrengths.push(`Published research (${pubMatches.length} mentions)`);
    publicSignals.push('Published academic papers');
  }

  // Check for open source
  if (/github|open.source|repository|contrib/i.test(resume)) {
    keyStrengths.push('Open source contributions');
    publicSignals.push('Public GitHub or code repository');
  }

  // Check for specific technical areas
  const technicalAreas: { [key: string]: string } = {
    'transformer|attention|neural': 'Deep Learning / Neural Networks',
    'protein|biology|bioinformatics': 'Computational Biology',
    'nlp|language model|gpt': 'Natural Language Processing',
    'computer vision|image|cnn': 'Computer Vision',
    'reinforcement learning|rl': 'Reinforcement Learning',
    'graph|gnn': 'Graph Neural Networks',
    'safety|alignment|robustness': 'AI Safety / Robustness',
    'optimization|inference': 'Systems / Efficiency',
  };

  Object.entries(technicalAreas).forEach(([pattern, area]) => {
    if (new RegExp(pattern, 'i').test(resume)) {
      keyStrengths.push(`Expertise in ${area}`);
    }
  });

  // Check for missing elements
  if (!/github|code|repository|public|open/i.test(resume)) {
    gaps.push('No mention of public code repositories or open-source work');
  }

  if (!/published?|paper|journal|conference/i.test(resume)) {
    gaps.push('No publication or conference presentation record visible');
  }

  if (!/teaching|mentor|lead|manage/i.test(resume)) {
    gaps.push('Limited evidence of teaching, mentoring, or leadership');
  }

  // Determine research specificity from resume content
  let researchSpecificity = 'General interest mentioned';
  if (/problem|address|solve|approach|method|algorithm/i.test(resume)) {
    researchSpecificity = 'Specific research problems and approaches identified';
  }
  if (/transformer|attention|neural network|graph|reinforcement/i.test(resume)) {
    researchSpecificity = 'Named technical methods and architectures';
  }
  if (/application|system|experiment|result|finding|discovery/i.test(resume)) {
    researchSpecificity = 'Application domain and concrete results demonstrated';
  }

  return {
    keyStrengths,
    gaps,
    publicSignals,
    affiliations,
    researchSpecificity,
  };
}

export function calculateAxiomScore(input: AssessmentInput): AxiomScoreBreakdown {
  const resume = input.resume || '';
  const answers = input.answers || {};

  // Analyze the actual resume
  const resumeAnalysis = analyzeResume(resume);

  // Calculate Identity Score (I = P + E + D)
  const problemSpecificity = Math.min(5, Math.max(0, Number(answers.problemSpecificity) || 0));
  const evidenceStrength = Math.min(5, Math.max(0, Number(answers.evidenceStrength) || 0));
  const directionClarity = Math.min(5, Math.max(0, Number(answers.directionClarity) || 0));

  const identityScore = {
    problemSpecificity,
    evidenceStrength,
    directionClarity,
    total: problemSpecificity + evidenceStrength + directionClarity,
  };

  // Calculate Targeting Score (T = H × L × S) - multiplicative
  const hierarchyAccuracy = Math.min(5, Math.max(0, Number(answers.hierarchyAccuracy) || 0));
  const labHealthScore = Math.min(5, Math.max(0, Number(answers.labHealthScore) || 0));
  const specificityOfAlignment = Math.min(5, Math.max(0, Number(answers.specificityOfAlignment) || 0));

  const targetingTotal = hierarchyAccuracy * labHealthScore * specificityOfAlignment;
  const targetingScore = {
    hierarchyAccuracy,
    labHealthScore,
    specificityOfAlignment,
    total: targetingTotal,
  };

  // Calculate Contribution Score (C = F × D × A) - multiplicative
  const fieldAppropriate = Math.min(5, Math.max(0, Number(answers.fieldAppropriate) || 0));
  const depthCalibration = Math.min(5, Math.max(0, Number(answers.depthCalibration) || 0));
  const accessibility = Math.min(5, Math.max(0, Number(answers.accessibility) || 0));

  const contributionTotal = fieldAppropriate * depthCalibration * accessibility;
  const contributionScore = {
    fieldAppropriate,
    depthCalibration,
    accessibility,
    total: contributionTotal,
  };

  // Calculate Warm Signal Score (W = E + R + T) - additive
  const engagementRecency = Math.min(5, Math.max(0, Number(answers.engagementRecency) || 0));
  const recognitionProbability = Math.min(5, Math.max(0, Number(answers.recognitionProbability) || 0));
  const technicalCredibility = Math.min(5, Math.max(0, Number(answers.technicalCredibility) || 0));

  const warmSignalScore = {
    engagementRecency,
    recognitionProbability,
    technicalCredibility,
    total: engagementRecency + recognitionProbability + technicalCredibility,
  };

  // Calculate Outreach Score (Q = S + H + MV + CTA)
  const subjectLineSpecificity = Math.min(4, Math.max(0, Number(answers.subjectLineSpecificity) || 0));
  const openingHookSpecificity = Math.min(5, Math.max(0, Number(answers.openingHookSpecificity) || 0));
  const mutualValueParagraph = Math.min(5, Math.max(0, Number(answers.mutualValueParagraph) || 0));
  const volume = Math.min(5, Math.max(0, Number(answers.volume) || 0));

  const outreachScore = {
    volume,
    subjectLineSpecificity,
    openingHookSpecificity,
    mutualValueParagraph,
    total: subjectLineSpecificity + openingHookSpecificity + mutualValueParagraph + volume,
  };

  // Calculate Interview Conversion Score
  const openingValidation = Math.min(5, Math.max(0, Number(answers.openingValidation) || 0));
  const projectWalkQuality = Math.min(5, Math.max(0, Number(answers.projectWalkQuality) || 0));
  const contributionPitch = Math.min(5, Math.max(0, Number(answers.contributionPitch) || 0));
  const questionQuality = Math.min(5, Math.max(0, Number(answers.questionQuality) || 0));
  const thankYouEmailValue = Math.min(5, Math.max(0, Number(answers.thankYouEmailValue) || 0));

  const interviewConversionScore = {
    openingValidation,
    projectWalkQuality,
    contributionPitch,
    questionQuality,
    thankYouEmailValue,
    total: openingValidation + projectWalkQuality + contributionPitch + questionQuality + thankYouEmailValue,
  };

  // Calculate Momentum Score (Mn = An × Nn × PSn)
  const affiliationStack = Math.min(5, Math.max(0, Number(answers.affiliationStack) || 0));
  const networkDepth = Math.min(5, Math.max(0, Number(answers.networkDepth) || 0));
  const publicSignalStrength = Math.min(5, Math.max(0, Number(answers.publicSignalStrength) || 0));
  const completedCycles = Math.min(10, Math.max(0, Number(answers.completedCycles) || 0));

  const momentumMultiplier = affiliationStack * networkDepth * publicSignalStrength * Math.max(1, completedCycles / 10);
  const momentumScore = {
    affiliationStack,
    networkDepth,
    publicSignalStrength,
    completedCycles,
    multiplier: momentumMultiplier,
  };

  // Main Formula: R = ( I × T ) + ( C × W ) + ( V × Q ) × Mn
  // Check for identity threshold: must be >= 9
  if (identityScore.total < 9) {
    return createLowIdentityResult(identityScore, targetingScore, contributionScore, warmSignalScore, outreachScore, interviewConversionScore, momentumScore, resumeAnalysis);
  }

  // First term: I × T (must both be non-zero)
  const firstTerm = identityScore.total * targetingTotal;

  // Second term: C × W (contribution and warm signal)
  const secondTerm = contributionTotal * warmSignalScore.total;

  // Third term: V × Q (volume and quality)
  const thirdTerm = volume * outreachScore.total;

  // Apply momentum multiplier
  const baseScore = (firstTerm + secondTerm + thirdTerm) * Math.max(1, momentumMultiplier);

  // Normalize to 0-95 scale (increased denominator to prevent 100, realistic scoring)
  // Using 1000 as denominator instead of 500 makes it much harder to achieve high scores
  // Cap at 95 to always leave room for improvement
  const normalizedScore = Math.round((baseScore / 1000) * 100);
  const finalScore = Math.min(95, Math.max(0, normalizedScore));

  // Generate recommendations
  const { strengths, improvements } = generateInsights(
    identityScore,
    targetingScore,
    contributionScore,
    warmSignalScore,
    outreachScore,
    interviewConversionScore,
    momentumScore,
    resumeAnalysis
  );

  const recommendation = generateRecommendation(finalScore, identityScore.total, resumeAnalysis);
  const userName = extractNameFromResume(resume);
  const profileSummary = generateProfileSummary(resume, strengths);

  return {
    identity: identityScore,
    targeting: targetingScore,
    contribution: contributionScore,
    warmSignal: warmSignalScore,
    outreach: outreachScore,
    interviewConversion: interviewConversionScore,
    momentum: momentumScore,
    finalScore,
    recommendation,
    strengths,
    improvements,
    userName,
    profileSummary,
  };
}

function createLowIdentityResult(
  identity: any,
  targeting: any,
  contribution: any,
  warmSignal: any,
  outreach: any,
  interviewConversion: any,
  momentum: any,
  resumeAnalysis: ResumeAnalysis
) {
  const improvements = [
    'Increase Problem Specificity - move from general interests to named problems',
    'Build Evidence Strength - create publicly accessible projects or contributions',
    'Clarify Direction - develop a clear research direction and methodology',
  ];

  if (resumeAnalysis.gaps.length > 0) {
    improvements.push(...resumeAnalysis.gaps.slice(0, 2));
  }

  return {
    identity,
    targeting,
    contribution,
    warmSignal,
    outreach,
    interviewConversion,
    momentum,
    finalScore: 0,
    recommendation:
      `Based on your profile: Identity score is below threshold (${identity.total}/15). ${resumeAnalysis.researchSpecificity}. Focus on building a specific research narrative before beginning outreach.`,
    strengths: resumeAnalysis.keyStrengths.slice(0, 3),
    improvements,
  };
}

function generateInsights(identity: any, targeting: any, contribution: any, warmSignal: any, outreach: any, interviewConversion: any, momentum: any, resumeAnalysis: ResumeAnalysis) {
  const strengths: string[] = [];
  const improvements: string[] = [];

  // Resume-based strengths
  if (resumeAnalysis.affiliations.length > 0) {
    strengths.push(`Strong institutional affiliation(s): ${resumeAnalysis.affiliations.join(', ')}`);
  }

  if (resumeAnalysis.publicSignals.length > 0) {
    strengths.push(`Public signals: ${resumeAnalysis.publicSignals.join(', ')}`);
  }

  strengths.push(...resumeAnalysis.keyStrengths.slice(0, 2));

  // Score-based strengths
  if (identity.total >= 12) strengths.push('Strong research identity and narrative in profile');
  if (targeting.total >= 50) strengths.push('Excellent lab targeting and hierarchy understanding');
  if (contribution.total >= 50) strengths.push('Strong pre-contribution artifacts');
  if (warmSignal.total >= 12) strengths.push('Excellent warm signal strategy');
  if (outreach.total >= 15) strengths.push('High-quality outreach email framework');
  if (interviewConversion.total >= 15) strengths.push('Strong interview preparation and execution');
  if (momentum.multiplier > 1) strengths.push('Building momentum from past placements');

  // Resume-based improvements
  improvements.push(...resumeAnalysis.gaps);

  // Score-based improvements
  if (identity.total < 12) improvements.push('Strengthen research identity - be more specific about research problems and methods');
  if (targeting.total < 50) improvements.push('Better research target identification and lab health assessment');
  if (contribution.total < 50) improvements.push('Build more substantial and field-appropriate contribution artifacts');
  if (warmSignal.total < 12) improvements.push('Develop warmer introductions through earlier engagement with targets');
  if (outreach.total < 15) improvements.push('Improve email specificity, subject lines, and follow-up value');
  if (interviewConversion.total < 15) improvements.push('Enhance interview preparation and question quality');

  return {
    strengths: strengths.slice(0, 5),
    improvements: improvements.slice(0, 5)
  };
}

function generateRecommendation(score: number, identityScore: number, resumeAnalysis: ResumeAnalysis): string {
  if (identityScore < 9) {
    return `Based on your uploaded profile (${resumeAnalysis.researchSpecificity}): Your identity score is below the AXIOM threshold. Build specificity in your research problem, evidence, and direction before starting outreach. Current profile mentions ${resumeAnalysis.keyStrengths.length} key strengths but lacks the narrative clarity required for Tier 1 placements.`;
  }

  if (score >= 80) {
    const affiliations = resumeAnalysis.affiliations.length > 0 ? ` Your affiliations (${resumeAnalysis.affiliations.join(', ')}) are strong assets.` : '';
    return `Excellent profile. Your resume demonstrates ${resumeAnalysis.keyStrengths.join(', ')}.${affiliations} You are ready for immediate outreach to top-tier targets (Tier 1: PhD students Year 2-4) with high conversion probability.`;
  }

  if (score >= 60) {
    return `Strong profile with clear strengths: ${resumeAnalysis.keyStrengths.slice(0, 2).join(', ')}. Begin with Tier 2-3 targets (postdocs, lab managers) while addressing: ${resumeAnalysis.gaps[0] || 'remaining gaps'}. This positions you for Tier 1 conversion.`;
  }

  if (score >= 40) {
    return `Developing profile. You have ${resumeAnalysis.keyStrengths[0] || 'some technical strengths'}, but need to address: ${resumeAnalysis.gaps[0] || 'foundational profile work'}. Complete these improvements before beginning volume outreach.`;
  }

  if (score >= 20) {
    return `Early stage profile. Current strengths include ${resumeAnalysis.keyStrengths[0] || 'technical work'}. Focus on building public signals (publications, code, projects) and clarifying your research direction before outreach.`;
  }

  return `Foundation stage. Your profile shows ${resumeAnalysis.researchSpecificity}. Use this assessment as a roadmap: start with identity building, then add evidence through projects/publications, then begin strategic outreach.`;
}
