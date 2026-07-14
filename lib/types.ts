export interface IdentityScore {
  problemSpecificity: number; // 0-5
  evidenceStrength: number; // 0-5
  directionClarity: number; // 0-5
  total: number; // 0-15
}

export interface TargetingScore {
  hierarchyAccuracy: number; // 0-5
  labHealthScore: number; // 0-5
  specificityOfAlignment: number; // 0-5
  total: number; // 0-15
}

export interface ContributionScore {
  fieldAppropriate: number; // 0-5
  depthCalibration: number; // 0-5
  accessibility: number; // 0-5
  total: number; // 0-15
}

export interface WarmSignalScore {
  engagementRecency: number; // 0-5
  recognitionProbability: number; // 0-5
  technicalCredibility: number; // 0-5
  total: number; // 0-15
}

export interface OutreachScore {
  volume: number; // 0-5
  subjectLineSpecificity: number; // 0-5
  openingHookSpecificity: number; // 0-5
  mutualValueParagraph: number; // 0-5
  total: number; // 0-20
}

export interface InterviewConversionScore {
  openingValidation: number; // 0-5
  projectWalkQuality: number; // 0-5
  contributionPitch: number; // 0-5
  questionQuality: number; // 0-5
  thankYouEmailValue: number; // 0-5
  total: number; // 0-25
}

export interface MomentumScore {
  affiliationStack: number; // 0-5
  networkDepth: number; // 0-5
  publicSignalStrength: number; // 0-5
  completedCycles: number; // 0-10
  multiplier: number;
}

export interface AxiomScoreBreakdown {
  identity: IdentityScore;
  targeting: TargetingScore;
  contribution: ContributionScore;
  warmSignal: WarmSignalScore;
  outreach: OutreachScore;
  interviewConversion: InterviewConversionScore;
  momentum: MomentumScore;
  finalScore: number;
  recommendation: string;
  strengths: string[];
  improvements: string[];
  userName?: string;
  profileSummary?: string;
}

export interface AssessmentInput {
  resume: string;
  answers: Record<string, string | number | boolean>;
}

export interface AssessmentResult {
  timestamp: string;
  scores: AxiomScoreBreakdown;
  rawAnswers: Record<string, unknown>;
}
