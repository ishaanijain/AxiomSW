import { NextRequest, NextResponse } from 'next/server';
import { calculateAxiomScore } from '@/lib/scoring';
import type { AssessmentInput, AssessmentResult } from '@/lib/types';

function validateAssessmentInput(input: AssessmentInput): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Validate resume exists and has real content
  if (!input.resume || typeof input.resume !== 'string') {
    errors.push('Resume is required');
  } else if (input.resume.trim().length < 20) {
    errors.push('Resume must contain at least 20 characters of real content');
  }

  // Validate answers exist
  if (!input.answers || typeof input.answers !== 'object') {
    errors.push('Assessment answers are required');
  } else {
    const answers = input.answers as Record<string, unknown>;

    // Check that all required scoring questions have been answered
    const requiredFields = [
      // Your Research Problem
      'problemSpecificity',
      'directionClarity',
      // Your Track Record
      'evidenceStrength',
      // Your Target Labs
      'hierarchyAccuracy',
      'labHealthScore',
      'specificityOfAlignment',
      // Your Pre-Work & Outreach
      'fieldAppropriate',
      'depthCalibration',
      'accessibility',
      'subjectLineSpecificity',
      'openingHookSpecificity',
      'mutualValueParagraph',
      'volume',
      // Your Engagement
      'engagementRecency',
      'recognitionProbability',
      // Your Interview Readiness
      'openingValidation',
      'projectWalkQuality',
      'contributionPitch',
      'questionQuality',
      'thankYouEmailValue',
      // Your Momentum
      'affiliationStack',
      'networkDepth',
      'publicSignalStrength',
      'completedCycles',
    ];

    requiredFields.forEach(field => {
      const value = answers[field];
      if (value === undefined || value === null) {
        errors.push(`Missing answer for: ${field}`);
      } else if (typeof value !== 'number' || value < 0) {
        errors.push(`Invalid value for ${field}: must be a non-negative number`);
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const authCookie = request.cookies.get('axiom_authenticated')?.value;
    if (!authCookie) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const input = (await request.json()) as AssessmentInput;

    // Validate input data is real and complete
    const validation = validateAssessmentInput(input);
    if (!validation.valid) {
      console.warn('Assessment validation failed:', validation.errors);
      return NextResponse.json(
        {
          error: 'Invalid assessment input',
          details: validation.errors
        },
        { status: 400 }
      );
    }

    // Log assessment submission (for audit trail)
    console.log('Assessment submitted at', new Date().toISOString());
    console.log('Resume length:', (input.resume || '').length, 'characters');
    console.log('All required answers provided:', Object.keys(input.answers || {}).length, 'fields');

    // Calculate the score based on REAL user data
    const scores = calculateAxiomScore(input);

    // Create result object with real data only
    const result: AssessmentResult = {
      timestamp: new Date().toISOString(),
      scores,
      rawAnswers: input.answers,
    };

    // Log successful assessment
    console.log('Assessment calculated - Final Score:', scores.finalScore);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error('Assessment error:', error);
    return NextResponse.json(
      { error: 'Assessment calculation failed', details: String(error) },
      { status: 500 }
    );
  }
}
