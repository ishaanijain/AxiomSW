'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface FormAnswers {
  [key: string]: string | number;
}

interface Question {
  key: string;
  label: string;
  help: string;
  options: Array<{ value: number; label: string }>;
}

export default function AssessmentForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resume, setResume] = useState('');
  const [answers, setAnswers] = useState<FormAnswers>({});
  const router = useRouter();

  const questionSets = [
    {
      title: 'Your Research Problem',
      description: 'Help us understand how clear and specific your research focus is.',
      questions: [
        {
          key: 'problemSpecificity',
          label: 'How clear is your research problem?',
          help: 'Are you focused on a specific problem, or is your interest more general?',
          options: [
            { value: 0, label: '0 - General interest (e.g., "I like computer science")' },
            { value: 1, label: '1 - General field (e.g., "computational biology")' },
            { value: 2, label: '2 - Specific area (e.g., "machine learning in biology")' },
            { value: 3, label: '3 - Named problem (e.g., "protein folding prediction")' },
            { value: 4, label: '4 - Problem with methods (e.g., "using transformers for protein folding")' },
            { value: 5, label: '5 - Complete research direction (problem + methods + next steps)' },
          ],
        },
        {
          key: 'directionClarity',
          label: 'How clear is your research direction?',
          help: 'Do you know what you want to work on next? Can you explain your goals?',
          options: [
            { value: 0, label: '0 - No clear direction' },
            { value: 1, label: '1 - Very vague (still exploring)' },
            { value: 2, label: '2 - Some ideas but not fully formed' },
            { value: 3, label: '3 - Generally clear direction' },
            { value: 4, label: '4 - Clear with specific goals' },
            { value: 5, label: '5 - Very clear with defined methods and timeline' },
          ],
        },
      ],
    },
    {
      title: 'Your Track Record',
      description: 'Tell us about the work you\'ve done that proves your capability.',
      questions: [
        {
          key: 'evidenceStrength',
          label: 'What public evidence shows your research ability?',
          help: 'Think: published papers, open-source code, public projects, conference presentations',
          options: [
            { value: 0, label: '0 - None (no public work)' },
            { value: 1, label: '1 - Coursework or classes only' },
            { value: 2, label: '2 - Private projects (not publicly visible)' },
            { value: 3, label: '3 - Public projects on GitHub or similar' },
            { value: 4, label: '4 - Published papers or major public projects' },
            { value: 5, label: '5 - Multiple publications or widely-used open source work' },
          ],
        },
      ],
    },
    {
      title: 'Your Target Labs',
      description: 'How well do you understand the research environments you want to join?',
      questions: [
        {
          key: 'hierarchyAccuracy',
          label: 'Do you know who to contact at labs?',
          help: 'When you find a lab you like, do you know whether to contact PhD students, postdocs, or the faculty directly?',
          options: [
            { value: 0, label: '0 - No idea' },
            { value: 1, label: '1 - Vague idea' },
            { value: 2, label: '2 - Some understanding' },
            { value: 3, label: '3 - Good understanding' },
            { value: 4, label: '4 - Clear understanding' },
            { value: 5, label: '5 - Expert knowledge of lab structures' },
          ],
        },
        {
          key: 'labHealthScore',
          label: 'Are your target labs active and well-funded?',
          help: 'Do they publish papers? Are they hiring? Are professors getting grants?',
          options: [
            { value: 0, label: '0 - Unknown or not active' },
            { value: 1, label: '1 - Minimal activity' },
            { value: 2, label: '2 - Some activity' },
            { value: 3, label: '3 - Good activity' },
            { value: 4, label: '4 - Very active' },
            { value: 5, label: '5 - Excellent activity and funding' },
          ],
        },
        {
          key: 'specificityOfAlignment',
          label: 'How well do your interests match the lab\'s work?',
          help: 'Is the lab working on the exact things you want to research?',
          options: [
            { value: 0, label: '0 - No alignment' },
            { value: 1, label: '1 - Slight overlap' },
            { value: 2, label: '2 - Some alignment' },
            { value: 3, label: '3 - Good alignment' },
            { value: 4, label: '4 - Strong alignment' },
            { value: 5, label: '5 - Perfect alignment' },
          ],
        },
      ],
    },
    {
      title: 'Your Pre-Work & Outreach',
      description: 'Have you prepared before reaching out? How strong is your outreach?',
      questions: [
        {
          key: 'fieldAppropriate',
          label: 'Have you created any work showing you\'ve already started?',
          help: 'Example: If interested in protein folding, did you build a project using their methods?',
          options: [
            { value: 0, label: '0 - No preparation' },
            { value: 1, label: '1 - Some ideas but not executed' },
            { value: 2, label: '2 - Personal project (not shared)' },
            { value: 3, label: '3 - Public work but basic' },
            { value: 4, label: '4 - Solid public work showing genuine effort' },
            { value: 5, label: '5 - Impressive work using their specific methods' },
          ],
        },
        {
          key: 'depthCalibration',
          label: 'How technically deep is your pre-work?',
          help: 'Is it amateur-level or could it impress a PhD student?',
          options: [
            { value: 0, label: '0 - Very basic' },
            { value: 1, label: '1 - Beginner level' },
            { value: 2, label: '2 - Intermediate' },
            { value: 3, label: '3 - Solid intermediate' },
            { value: 4, label: '4 - Advanced' },
            { value: 5, label: '5 - PhD-candidate level' },
          ],
        },
        {
          key: 'accessibility',
          label: 'Can people easily find and understand your work?',
          help: 'Is it on GitHub with good documentation? Can someone quickly see what you did?',
          options: [
            { value: 0, label: '0 - Hidden or hard to find' },
            { value: 1, label: '1 - Exists but no documentation' },
            { value: 2, label: '2 - Findable but poorly explained' },
            { value: 3, label: '3 - Decent documentation' },
            { value: 4, label: '4 - Well-documented' },
            { value: 5, label: '5 - Excellent documentation and examples' },
          ],
        },
        {
          key: 'subjectLineSpecificity',
          label: 'How specific are your email subject lines?',
          help: 'Example: "Question about your transformer attention mechanism" vs "Research opportunity"',
          options: [
            { value: 0, label: '0 - Generic (e.g., "Research Interest")' },
            { value: 1, label: '1 - Names the field' },
            { value: 2, label: '2 - References their work generally' },
            { value: 3, label: '3 - References a specific paper or project' },
            { value: 4, label: '4 - References specific technical detail from their work' },
          ],
        },
        {
          key: 'openingHookSpecificity',
          label: 'How specific is your email opening paragraph?',
          help: 'Do you mention specific things you read in their paper? Or is it generic?',
          options: [
            { value: 0, label: '0 - Generic ("I\'m interested in your research")' },
            { value: 1, label: '1 - Mentions their field' },
            { value: 2, label: '2 - References a specific paper' },
            { value: 3, label: '3 - Mentions a specific finding from their work' },
            { value: 4, label: '4 - Shows you deeply understand their research' },
            { value: 5, label: '5 - Connects your work to their specific research gap' },
          ],
        },
        {
          key: 'mutualValueParagraph',
          label: 'In your emails, do you show what you\'ll CONTRIBUTE?',
          help: 'Or do you only talk about what you want to learn?',
          options: [
            { value: 0, label: '0 - Only talk about what you want' },
            { value: 1, label: '1 - Mention interest in learning' },
            { value: 2, label: '2 - Briefly mention a skill you have' },
            { value: 3, label: '3 - Explain how you can help their projects' },
            { value: 4, label: '4 - Show specific contribution to current projects' },
            { value: 5, label: '5 - Frame collaboration as mutual benefit' },
          ],
        },
        {
          key: 'volume',
          label: 'How many researchers are you contacting?',
          help: 'Are you sending 5 emails or 50? Consistency beats perfection.',
          options: [
            { value: 0, label: '0 - None yet' },
            { value: 1, label: '1 - Fewer than 5' },
            { value: 2, label: '2 - 5-10' },
            { value: 3, label: '3 - 10-20' },
            { value: 4, label: '4 - 20-50' },
            { value: 5, label: '5 - 50+ per week, sustained' },
          ],
        },
      ],
    },
    {
      title: 'Your Engagement',
      description: 'How are you building relationships before asking for opportunities?',
      questions: [
        {
          key: 'engagementRecency',
          label: 'Are you engaging with researchers before emailing?',
          help: 'Example: Commenting thoughtfully on their papers, asking questions at seminars',
          options: [
            { value: 0, label: '0 - No prior engagement' },
            { value: 1, label: '1 - Minimal' },
            { value: 2, label: '2 - Some engagement' },
            { value: 3, label: '3 - Regular engagement' },
            { value: 4, label: '4 - Consistent engagement' },
            { value: 5, label: '5 - Deeply engaged (comments, questions, discussions)' },
          ],
        },
        {
          key: 'recognitionProbability',
          label: 'Will researchers recognize your name when you email?',
          help: 'Have you commented on their posts? Attended their talks? Or are you a cold contact?',
          options: [
            { value: 0, label: '0 - Completely unknown' },
            { value: 1, label: '1 - Unlikely they\'ve heard of me' },
            { value: 2, label: '2 - Possible but unlikely' },
            { value: 3, label: '3 - Possible' },
            { value: 4, label: '4 - Likely (prior contact)' },
            { value: 5, label: '5 - Very likely (known contact)' },
          ],
        },
      ],
    },
    {
      title: 'Your Interview Readiness',
      description: 'If you got an interview, how ready are you?',
      questions: [
        {
          key: 'openingValidation',
          label: 'Can you clearly explain your research in an interview?',
          help: 'Can you describe your work and interests in a way that impresses someone?',
          options: [
            { value: 0, label: '0 - Not prepared' },
            { value: 1, label: '1 - Very nervous, unclear' },
            { value: 2, label: '2 - Basic explanation' },
            { value: 3, label: '3 - Decent explanation' },
            { value: 4, label: '4 - Clear and compelling' },
            { value: 5, label: '5 - Excellent, shows deep knowledge' },
          ],
        },
        {
          key: 'projectWalkQuality',
          label: 'Can you walk someone through your projects in detail?',
          help: 'Can you explain WHY you made certain choices and what you learned?',
          options: [
            { value: 0, label: '0 - Cannot explain' },
            { value: 1, label: '1 - Very basic explanation' },
            { value: 2, label: '2 - Can describe what was done' },
            { value: 3, label: '3 - Can explain decisions' },
            { value: 4, label: '4 - Can explain deeply with lessons learned' },
            { value: 5, label: '5 - Can field tough technical questions' },
          ],
        },
        {
          key: 'contributionPitch',
          label: 'Can you explain what YOU will contribute to THEIR lab?',
          help: 'Not just what you want to learn, but what skills you\'ll bring',
          options: [
            { value: 0, label: '0 - Never thought about it' },
            { value: 1, label: '1 - Vague ideas' },
            { value: 2, label: '2 - Can name some skills' },
            { value: 3, label: '3 - Clear on specific contributions' },
            { value: 4, label: '4 - Can connect contributions to their current projects' },
            { value: 5, label: '5 - Can articulate concrete value-add' },
          ],
        },
        {
          key: 'questionQuality',
          label: 'Do you have good questions to ask in interviews?',
          help: 'Questions that show you\'ve done your homework and are genuinely interested',
          options: [
            { value: 0, label: '0 - No questions prepared' },
            { value: 1, label: '1 - Generic questions' },
            { value: 2, label: '2 - Basic research questions' },
            { value: 3, label: '3 - Thoughtful questions' },
            { value: 4, label: '4 - Very specific, research-focused questions' },
            { value: 5, label: '5 - Questions that impress and further conversation' },
          ],
        },
        {
          key: 'thankYouEmailValue',
          label: 'After interviews, can you follow up meaningfully?',
          help: 'Can you send a thoughtful email that keeps the conversation going?',
          options: [
            { value: 0, label: '0 - Never send follow-ups' },
            { value: 1, label: '1 - Generic thank you' },
            { value: 2, label: '2 - Thank you with brief reference' },
            { value: 3, label: '3 - Thoughtful follow-up' },
            { value: 4, label: '4 - Follow-up with new insight or question' },
            { value: 5, label: '5 - Follow-up that re-engages and adds value' },
          ],
        },
      ],
    },
    {
      title: 'Your Momentum',
      description: 'What\'s your network and past success?',
      questions: [
        {
          key: 'affiliationStack',
          label: 'What\'s the prestige level of your current/past affiliations?',
          help: 'Where have you studied or worked? University name, lab name, company name',
          options: [
            { value: 0, label: '0 - No major affiliations' },
            { value: 1, label: '1 - Regional institutions' },
            { value: 2, label: '2 - Good regional reputation' },
            { value: 3, label: '3 - National-level institutions' },
            { value: 4, label: '4 - Top-tier institutions' },
            { value: 5, label: '5 - Multiple top-tier affiliations' },
          ],
        },
        {
          key: 'networkDepth',
          label: 'Do you have connections in your target field?',
          help: 'People who know your work and would vouch for you?',
          options: [
            { value: 0, label: '0 - No professional network' },
            { value: 1, label: '1 - Minimal connections' },
            { value: 2, label: '2 - Few connections' },
            { value: 3, label: '3 - Several meaningful connections' },
            { value: 4, label: '4 - Strong network in your field' },
            { value: 5, label: '5 - Extensive network with warm introductions available' },
          ],
        },
        {
          key: 'publicSignalStrength',
          label: 'What public signals of success do you have?',
          help: 'Publications, awards, conference talks, popular blog posts, GitHub stars?',
          options: [
            { value: 0, label: '0 - None' },
            { value: 1, label: '1 - One small signal' },
            { value: 2, label: '2 - A few signals' },
            { value: 3, label: '3 - Several good signals' },
            { value: 4, label: '4 - Strong public presence' },
            { value: 5, label: '5 - Excellent public profile' },
          ],
        },
        {
          key: 'completedCycles',
          label: 'How many successful placements have you made?',
          help: 'Times you\'ve successfully connected someone with an opportunity',
          options: [
            { value: 0, label: '0 - None' },
            { value: 1, label: '1 - One' },
            { value: 2, label: '2 - Two' },
            { value: 3, label: '3 - Three' },
            { value: 4, label: '4 - Four' },
            { value: 5, label: '5 - Five' },
            { value: 6, label: '6 - Six' },
            { value: 7, label: '7 - Seven' },
            { value: 8, label: '8 - Eight' },
            { value: 9, label: '9 - Nine' },
            { value: 10, label: '10+ - Ten or more' },
          ],
        },
      ],
    },
  ];

  const totalSteps = questionSets.length + 1;
  const currentQuestionSet = step > 1 ? questionSets[step - 2] : null;

  const handleResumeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setResume(e.target.value);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    try {
      // Always send to server for proper binary-safe extraction
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/extract-pdf', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Could not extract text from file. Please paste resume text directly instead.');
        return;
      }

      if (!data.text || data.text.trim().length < 20) {
        setError('Extracted text is too short. Please ensure your file has at least 20 characters of text.');
        return;
      }

      setResume(data.text.trim());
      setError('');
    } catch (err) {
      console.error('File upload error:', err);
      setError('Error reading file. Please paste your resume as plain text instead.');
    }
  };

  const handleAnswerChange = (key: string, value: number) => {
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
    } else if (currentQuestionSet) {
      const unanswered = currentQuestionSet.questions.find((q) => answers[q.key] === undefined);
      if (unanswered) {
        setError(`Please answer: ${unanswered.label}`);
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

    const allRequired = questionSets.flatMap((set) => set.questions.map((q) => q.key));
    const missing = allRequired.filter((key) => answers[key] === undefined);

    if (missing.length > 0) {
      setError(`Please answer all questions. Missing: ${missing.join(', ')}`);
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
            resume,
          },
        }),
      });

      if (response.ok) {
        const result = await response.json();
        sessionStorage.setItem('assessmentResult', JSON.stringify(result));
        router.push('/results');
      } else {
        const data = await response.json();
        setError(data.error || 'Assessment failed');
      }
    } catch (err) {
      setError('Assessment submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl space-y-6">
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

      <div className="space-y-4">
        {step === 1 && (
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
              Your Resume / Profile
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              Upload a file or paste your resume, LinkedIn profile summary, or professional information.
            </p>

            <div className="mb-4">
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                📁 Upload Resume File
              </label>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileUpload}
                disabled={loading}
                className="block w-full px-4 py-2 rounded-lg border border-zinc-300 bg-white text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white disabled:opacity-50 cursor-pointer"
              />
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
                Supported: PDF, DOCX, DOC, TXT (Max 5MB)
              </p>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 border-t border-zinc-300 dark:border-zinc-600"></div>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">OR</span>
              <div className="flex-1 border-t border-zinc-300 dark:border-zinc-600"></div>
            </div>

            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              ✏️ Paste Resume Text
            </label>
            <textarea
              value={resume}
              onChange={handleResumeChange}
              placeholder="Or paste your resume text directly here..."
              className="w-full h-48 px-4 py-3 rounded-lg border border-zinc-300 bg-white text-zinc-900 placeholder-zinc-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-400"
            />
          </div>
        )}

        {step > 1 && currentQuestionSet && (
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">
              {currentQuestionSet.title}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
              {currentQuestionSet.description}
            </p>

            <div className="space-y-6">
              {currentQuestionSet.questions.map((question: Question) => (
                <div key={question.key}>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    {question.label}
                  </label>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                    {question.help}
                  </p>
                  <div className="space-y-2">
                    {question.options.map((option) => (
                      <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name={question.key}
                          value={option.value}
                          checked={answers[question.key] === option.value}
                          onChange={(e) => handleAnswerChange(question.key, Number(e.target.value))}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-zinc-700 dark:text-zinc-300">
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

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
