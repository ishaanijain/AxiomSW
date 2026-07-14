'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface FormAnswers {
  [key: string]: string | number;
}

export default function AssessmentForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resume, setResume] = useState('');
  const [answers, setAnswers] = useState<FormAnswers>({});
  const router = useRouter();

  const totalSteps = 7;

  const handleResumeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setResume(e.target.value);
  };

  const handleAnswerChange = (key: string, value: string | number) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (step === 1) {
      if (!resume.trim()) {
        setError('Please provide your resume or profile information');
        return;
      }
      if (resume.trim().length < 20) {
        setError('Please provide at least 20 characters of real resume/profile content');
        return;
      }
    }
    setError('');
    setStep(step + 1);
  };

  const handlePrev = () => {
    setError('');
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    setError('');

    // Validate all required fields are answered
    const requiredFields = [
      'problemSpecificity',
      'evidenceStrength',
      'directionClarity',
      'hierarchyAccuracy',
      'labHealthScore',
      'specificityOfAlignment',
      'fieldAppropriate',
      'depthCalibration',
      'accessibility',
      'engagementRecency',
      'recognitionProbability',
      'technicalCredibility',
      'subjectLineSpecificity',
      'openingHookSpecificity',
      'mutualValueParagraph',
      'volume',
      'openingValidation',
      'projectWalkQuality',
      'contributionPitch',
      'questionQuality',
      'thankYouEmailValue',
      'affiliationStack',
      'networkDepth',
      'publicSignalStrength',
      'completedCycles',
    ];

    const missingFields = requiredFields.filter(
      field => answers[field] === undefined || answers[field] === null || answers[field] === ''
    );

    if (missingFields.length > 0) {
      setError(`Please answer all assessment questions. Missing: ${missingFields.slice(0, 3).join(', ')}${missingFields.length > 3 ? '...' : ''}`);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/assess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resume,
          answers: {
            ...answers,
            resume
          }
        }),
      });

      if (response.ok) {
        const result = await response.json();
        // Store result in session storage for display on results page
        sessionStorage.setItem('assessmentResult', JSON.stringify(result));
        router.push('/results');
      } else {
        const data = await response.json();
        setError(data.error || 'Assessment failed');
      }
    } catch (err) {
      setError('Assessment submission failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl space-y-6">
      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <span>Step {step} of {totalSteps}</span>
          <span>{Math.round((step / totalSteps) * 100)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Form content */}
      <div className="space-y-4">
        {step === 1 && (
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
              Your Resume / Profile
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
              Paste your resume, LinkedIn profile summary, or relevant professional information.
            </p>
            <textarea
              value={resume}
              onChange={handleResumeChange}
              placeholder="Paste your resume or profile information here..."
              className="w-full h-64 px-4 py-3 rounded-lg border border-zinc-300 bg-white text-zinc-900 placeholder-zinc-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-400"
            />
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
              Identity Score: Problem Specificity
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              How specific is your research problem?
            </p>
            <div className="space-y-3">
              {[
                { value: 0, label: '0 - General interest ("I like computer science")' },
                { value: 1, label: '1 - Named subfield ("computational biology")' },
                { value: 2, label: '2 - Named application ("ML in biology")' },
                { value: 3, label: '3 - Named problem ("neural networks for protein folding")' },
                { value: 4, label: '4 - Problem with context and methods' },
                { value: 5, label: '5 - Problem + gap + proposed direction with methods' },
              ].map((option) => (
                <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="problemSpecificity"
                    value={option.value}
                    checked={answers.problemSpecificity === option.value}
                    onChange={(e) => handleAnswerChange('problemSpecificity', Number(e.target.value))}
                    className="w-4 h-4"
                  />
                  <span className="text-zinc-700 dark:text-zinc-300">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
              Identity Score: Evidence Strength
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              What public evidence demonstrates your research capability?
            </p>
            <div className="space-y-3">
              {[
                { value: 0, label: '0 - No projects, code, or contributions' },
                { value: 1, label: '1 - Coursework or classes cited' },
                { value: 2, label: '2 - Personal project (not public)' },
                { value: 3, label: '3 - Public project connected to research theme' },
                { value: 4, label: '4 - Public project using field methods with clean docs' },
                { value: 5, label: '5 - Public project credible at PhD-student level' },
              ].map((option) => (
                <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="evidenceStrength"
                    value={option.value}
                    checked={answers.evidenceStrength === option.value}
                    onChange={(e) => handleAnswerChange('evidenceStrength', Number(e.target.value))}
                    className="w-4 h-4"
                  />
                  <span className="text-zinc-700 dark:text-zinc-300">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
              Targeting & Contribution
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Hierarchy Accuracy (0-5)
                </label>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                  Do you understand the right people to contact in labs?
                </p>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.hierarchyAccuracy || 0}
                  onChange={(e) => handleAnswerChange('hierarchyAccuracy', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.hierarchyAccuracy || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Lab Health Score (0-5)
                </label>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                  How well-funded and active is your target lab?
                </p>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.labHealthScore || 0}
                  onChange={(e) => handleAnswerChange('labHealthScore', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.labHealthScore || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Specificity of Alignment (0-5)
                </label>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                  How closely does the lab match your research interests?
                </p>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.specificityOfAlignment || 0}
                  onChange={(e) => handleAnswerChange('specificityOfAlignment', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.specificityOfAlignment || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Field Appropriateness (0-5)
                </label>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                  How appropriate is your artifact for this field?
                </p>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.fieldAppropriate || 0}
                  onChange={(e) => handleAnswerChange('fieldAppropriate', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.fieldAppropriate || 0}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
              Contribution & Warm Signal
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Depth Calibration (0-5)
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.depthCalibration || 0}
                  onChange={(e) => handleAnswerChange('depthCalibration', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.depthCalibration || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Accessibility (0-5)
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.accessibility || 0}
                  onChange={(e) => handleAnswerChange('accessibility', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.accessibility || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Engagement Recency (0-5)
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.engagementRecency || 0}
                  onChange={(e) => handleAnswerChange('engagementRecency', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.engagementRecency || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Recognition Probability (0-5)
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.recognitionProbability || 0}
                  onChange={(e) => handleAnswerChange('recognitionProbability', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.recognitionProbability || 0}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 6 && (
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
              Outreach & Interview
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Technical Credibility (0-5)
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.technicalCredibility || 0}
                  onChange={(e) => handleAnswerChange('technicalCredibility', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.technicalCredibility || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Subject Line Specificity (0-4)
                </label>
                <input
                  type="range"
                  min="0"
                  max="4"
                  value={answers.subjectLineSpecificity || 0}
                  onChange={(e) => handleAnswerChange('subjectLineSpecificity', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.subjectLineSpecificity || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Opening Hook Specificity (0-5)
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.openingHookSpecificity || 0}
                  onChange={(e) => handleAnswerChange('openingHookSpecificity', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.openingHookSpecificity || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Mutual Value Paragraph (0-5)
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.mutualValueParagraph || 0}
                  onChange={(e) => handleAnswerChange('mutualValueParagraph', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.mutualValueParagraph || 0}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 7 && (
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
              Momentum & Interview
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Volume (emails/day) (0-5)
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.volume || 0}
                  onChange={(e) => handleAnswerChange('volume', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.volume || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Affiliation Stack (0-5)
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.affiliationStack || 0}
                  onChange={(e) => handleAnswerChange('affiliationStack', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.affiliationStack || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Network Depth (0-5)
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.networkDepth || 0}
                  onChange={(e) => handleAnswerChange('networkDepth', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.networkDepth || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Public Signal Strength (0-5)
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={answers.publicSignalStrength || 0}
                  onChange={(e) => handleAnswerChange('publicSignalStrength', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.publicSignalStrength || 0}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Interview Conversion (0-25 total across all categories)
                </label>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                  Sum of: Opening, Project Walk, Pitch, Questions, Thank You (0-5 each)
                </p>
                <input
                  type="number"
                  min="0"
                  max="25"
                  value={answers.interviewConversion || 0}
                  onChange={(e) => handleAnswerChange('interviewConversion', Number(e.target.value))}
                  className="w-full px-3 py-2 border border-zinc-300 rounded-lg dark:border-zinc-600 dark:bg-zinc-800"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Completed Cycles (0-10)
                </label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={answers.completedCycles || 0}
                  onChange={(e) => handleAnswerChange('completedCycles', Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Selected: {answers.completedCycles || 0}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Navigation buttons */}
      <div className="flex justify-between gap-4 pt-4">
        <button
          onClick={handlePrev}
          disabled={step === 1}
          className="rounded-lg border border-zinc-300 px-6 py-2 font-medium text-zinc-700 hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:opacity-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Previous
        </button>

        {step === totalSteps ? (
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="rounded-lg bg-green-600 px-6 py-2 font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500/50 disabled:opacity-50"
          >
            {loading ? 'Calculating...' : 'Complete Assessment'}
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}
