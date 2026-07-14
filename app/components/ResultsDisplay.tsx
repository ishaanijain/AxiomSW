'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { AxiomScoreBreakdown } from '@/lib/types';

interface ResultsDisplayProps {
  scores: AxiomScoreBreakdown;
  resume?: string;
  userName?: string;
  profileSummary?: string;
}

export default function ResultsDisplay({ scores, resume, userName, profileSummary }: ResultsDisplayProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Use provided values or fallback to scores if available
  const displayName = userName || scores.userName || 'Researcher';
  const displaySummary = profileSummary || scores.profileSummary || resume || '';

  if (!mounted) return null;

  const getScoreColor = (score: number, maxScore: number = 100) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return 'text-green-600 dark:text-green-400';
    if (percentage >= 60) return 'text-blue-600 dark:text-blue-400';
    if (percentage >= 40) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getProgressColor = (score: number, maxScore: number = 100) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return 'bg-green-600';
    if (percentage >= 60) return 'bg-blue-600';
    if (percentage >= 40) return 'bg-yellow-600';
    return 'bg-red-600';
  };

  const getBackgroundGradient = (score: number) => {
    const percentage = (score / 100) * 100;
    if (percentage >= 80) return 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20';
    if (percentage >= 60) return 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20';
    if (percentage >= 40) return 'from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20';
    return 'from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20';
  };

  const ScoreBar = ({ label, score, maxScore = 100 }: { label: string; score: number; maxScore?: number }) => (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
        <span className={`font-bold ${getScoreColor(score, maxScore)}`}>
          {score} / {maxScore}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
        <div
          className={`h-full ${getProgressColor(score, maxScore)} transition-all duration-500`}
          style={{ width: `${(score / maxScore) * 100}%` }}
        />
      </div>
    </div>
  );

  // Calculate profile strength and balance
  const getTierLabel = (score: number) => {
    if (score >= 80) return 'Tier 1: Ready for top-tier labs (MIT, Stanford, CMU)';
    if (score >= 65) return 'Tier 2: Ready for strong labs (R1 universities)';
    if (score >= 50) return 'Tier 3: Ready for research opportunities';
    if (score >= 35) return 'Tier 4: Building foundation for placements';
    return 'Foundation: Focus on core improvements first';
  };

  const getScoreBalance = () => {
    // Normalize all scores to 0-100 scale
    const scores_obj = {
      identity: Math.round((scores.identity.total / 15) * 100),
      targeting: Math.round((scores.targeting.total / 125) * 100),
      contribution: Math.round((scores.contribution.total / 125) * 100),
      warmSignal: Math.round((scores.warmSignal.total / 15) * 100),
      outreach: Math.round((scores.outreach.total / 19) * 100),
      interview: Math.round((scores.interviewConversion.total / 25) * 100),
      momentum: Math.round(Math.min(100, scores.momentum.multiplier)),
    };

    const highest = Math.max(...Object.values(scores_obj));
    const lowest = Math.min(...Object.values(scores_obj));
    const average = Math.round(Object.values(scores_obj).reduce((a, b) => a + b) / Object.keys(scores_obj).length);

    return { scores_obj, highest, lowest, average };
  };

  const balance = getScoreBalance();

  // Prepare data for charts
  const componentChartData = [
    { name: 'Identity', value: balance.scores_obj.identity },
    { name: 'Targeting', value: balance.scores_obj.targeting },
    { name: 'Contribution', value: balance.scores_obj.contribution },
    { name: 'Warm Signal', value: balance.scores_obj.warmSignal },
    { name: 'Outreach', value: balance.scores_obj.outreach },
    { name: 'Interview', value: balance.scores_obj.interview },
    { name: 'Momentum', value: balance.scores_obj.momentum },
  ];

  const radarData = componentChartData;

  // Generate summary based on scores
  const generateSummary = () => {
    const score = scores.finalScore;
    let summary = '';

    if (score >= 80) {
      summary = `Exceptional profile ready for immediate outreach to top-tier institutions. Your strong scores across all dimensions position you as a competitive candidate for prestigious research opportunities.`;
    } else if (score >= 65) {
      summary = `Strong research profile with solid fundamentals across most dimensions. Focus on strengthening your weaker areas to increase competitiveness for top-tier placements.`;
    } else if (score >= 50) {
      summary = `Solid foundation with clear areas for development. Prioritize building strength in lower-scoring components while leveraging your existing strengths.`;
    } else if (score >= 35) {
      summary = `Developing profile with significant growth potential. Focus on foundational elements and systematically improve each dimension of your research presence.`;
    } else {
      summary = `Foundation-building phase. Begin by strengthening core dimensions - establish clear research identity, build public presence, and develop targeted outreach strategy.`;
    }

    return summary;
  };

  return (
    <div className="w-full max-w-4xl space-y-8">
      {/* Personalized Greeting */}
      <div className="rounded-lg border-2 border-blue-300 bg-gradient-to-r from-blue-100 to-blue-50 p-8 dark:border-blue-700 dark:bg-gradient-to-r dark:from-blue-900/30 dark:to-blue-900/10">
        <h1 className="text-4xl font-bold text-blue-900 dark:text-blue-100 mb-2">
          Hello {displayName}! 👋
        </h1>
        <p className="text-lg text-blue-800 dark:text-blue-200">
          This is your <span className="font-bold text-xl text-blue-600 dark:text-blue-300">AXIOM Score: {scores.finalScore}</span>
        </p>
      </div>

      {/* Final Score Card */}
      <div className={`rounded-lg border-2 border-zinc-200 bg-gradient-to-br ${getBackgroundGradient(scores.finalScore)} p-8 dark:border-zinc-700`}>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">
          AXIOM Placement Score
        </h1>
        <div className={`text-6xl font-bold ${getScoreColor(scores.finalScore)}`}>
          {scores.finalScore}
        </div>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 mt-4 font-semibold">
          {getTierLabel(scores.finalScore)}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-6 leading-relaxed">
          {scores.recommendation}
        </p>
      </div>

      {/* Profile Strength Analysis */}
      <div className="rounded-lg border border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 p-6 dark:border-blue-700 dark:bg-blue-900/20">
        <h2 className="text-xl font-bold text-blue-900 dark:text-blue-200 mb-4">
          Profile Strength Analysis
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded bg-white border border-blue-200 p-4 dark:bg-blue-800 dark:border-blue-600">
            <div className="text-sm text-blue-700 dark:text-blue-200">Overall Profile Strength</div>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-300 mt-1">{balance.average}</div>
            <div className="text-xs text-blue-600 dark:text-blue-300">/100</div>
          </div>
          <div className="rounded bg-white border border-blue-200 p-4 dark:bg-blue-800 dark:border-blue-600">
            <div className="text-sm text-blue-700 dark:text-blue-200">Highest Component</div>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-300 mt-1">{balance.highest}</div>
            <div className="text-xs text-blue-600 dark:text-blue-300">/100</div>
          </div>
          <div className="rounded bg-white border border-blue-200 p-4 dark:bg-blue-800 dark:border-blue-600">
            <div className="text-sm text-blue-700 dark:text-blue-200">Lowest Component</div>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-300 mt-1">{balance.lowest}</div>
            <div className="text-xs text-blue-600 dark:text-blue-300">/100</div>
          </div>
          <div className="rounded bg-white border border-blue-200 p-4 dark:bg-blue-800 dark:border-blue-600">
            <div className="text-sm text-blue-700 dark:text-blue-200">Balance Gap</div>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-300 mt-1">{balance.highest - balance.lowest}</div>
            <div className="text-xs text-blue-600 dark:text-blue-300">points</div>
          </div>
        </div>
      </div>

      {/* Profile Summary */}
      {displaySummary && displaySummary.length > 0 && (
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
            Hello, {displayName}!
          </h2>
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <p className="text-zinc-700 dark:text-zinc-300">
              {displaySummary}
            </p>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3 italic">
            Assessment based on the resume/profile you provided
          </p>
        </div>
      )}

      {/* Main Components */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Identity Score */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            Identity (I)
          </h3>
          <div className="space-y-3">
            <ScoreBar label="Problem Specificity" score={scores.identity.problemSpecificity} maxScore={5} />
            <ScoreBar label="Evidence Strength" score={scores.identity.evidenceStrength} maxScore={5} />
            <ScoreBar label="Direction Clarity" score={scores.identity.directionClarity} maxScore={5} />
          </div>
          <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
            <ScoreBar label="Identity Total" score={scores.identity.total} maxScore={15} />
          </div>
        </div>

        {/* Targeting Score */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            Targeting (T)
          </h3>
          <div className="space-y-3">
            <ScoreBar label="Hierarchy Accuracy" score={scores.targeting.hierarchyAccuracy} maxScore={5} />
            <ScoreBar label="Lab Health Score" score={scores.targeting.labHealthScore} maxScore={5} />
            <ScoreBar label="Specificity of Alignment" score={scores.targeting.specificityOfAlignment} maxScore={5} />
          </div>
          <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
            <ScoreBar label="Targeting Total (×)" score={scores.targeting.total} maxScore={125} />
          </div>
        </div>

        {/* Contribution Score */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            Contribution (C)
          </h3>
          <div className="space-y-3">
            <ScoreBar label="Field Appropriate" score={scores.contribution.fieldAppropriate} maxScore={5} />
            <ScoreBar label="Depth Calibration" score={scores.contribution.depthCalibration} maxScore={5} />
            <ScoreBar label="Accessibility" score={scores.contribution.accessibility} maxScore={5} />
          </div>
          <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
            <ScoreBar label="Contribution Total (×)" score={scores.contribution.total} maxScore={125} />
          </div>
        </div>

        {/* Warm Signal Score */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            Warm Signal (W)
          </h3>
          <div className="space-y-3">
            <ScoreBar label="Engagement Recency" score={scores.warmSignal.engagementRecency} maxScore={5} />
            <ScoreBar label="Recognition Probability" score={scores.warmSignal.recognitionProbability} maxScore={5} />
            <ScoreBar label="Technical Credibility" score={scores.warmSignal.technicalCredibility} maxScore={5} />
          </div>
          <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
            <ScoreBar label="Warm Signal Total" score={scores.warmSignal.total} maxScore={15} />
          </div>
        </div>

        {/* Outreach Quality */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            Outreach Quality (Q)
          </h3>
          <div className="space-y-3">
            <ScoreBar label="Subject Line" score={scores.outreach.subjectLineSpecificity} maxScore={4} />
            <ScoreBar label="Opening Hook" score={scores.outreach.openingHookSpecificity} maxScore={5} />
            <ScoreBar label="Mutual Value" score={scores.outreach.mutualValueParagraph} maxScore={5} />
            <ScoreBar label="Volume" score={scores.outreach.volume} maxScore={5} />
          </div>
          <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
            <ScoreBar label="Quality Total" score={scores.outreach.total} maxScore={19} />
          </div>
        </div>

        {/* Interview Conversion */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            Interview Conversion (IC)
          </h3>
          <div className="space-y-3">
            <ScoreBar label="Opening Validation" score={scores.interviewConversion.openingValidation} maxScore={5} />
            <ScoreBar label="Project Walk Quality" score={scores.interviewConversion.projectWalkQuality} maxScore={5} />
            <ScoreBar label="Contribution Pitch" score={scores.interviewConversion.contributionPitch} maxScore={5} />
            <ScoreBar label="Question Quality" score={scores.interviewConversion.questionQuality} maxScore={5} />
            <ScoreBar label="Thank You Email" score={scores.interviewConversion.thankYouEmailValue} maxScore={5} />
          </div>
          <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
            <ScoreBar label="IC Total" score={scores.interviewConversion.total} maxScore={25} />
          </div>
        </div>

        {/* Momentum */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800 md:col-span-2">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            Momentum Machine (M)
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{scores.momentum.affiliationStack}</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">Affiliation Stack</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{scores.momentum.networkDepth}</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">Network Depth</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{scores.momentum.publicSignalStrength}</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">Public Signal</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                {scores.momentum.multiplier.toFixed(2)}x
              </div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">Momentum</div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Balance Radar Chart */}
      <div className="rounded-lg border border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 p-6 dark:border-blue-700 dark:bg-blue-900/20">
        <h2 className="text-xl font-bold text-blue-900 dark:text-blue-200 mb-6">
          📊 Profile Balance Visualization
        </h2>
        <div className="w-full h-96 flex justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="#93c5fd" />
              <PolarAngleAxis dataKey="name" stroke="#1e40af" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#60a5fa" />
              <Radar name="Score" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
              <Tooltip
                contentStyle={{ backgroundColor: '#eff6ff', border: '2px solid #93c5fd', borderRadius: '8px' }}
                formatter={(value) => [`${value}/100`, 'Score']}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-sm text-blue-700 dark:text-blue-300 text-center mt-4">
          Visual representation of all 7 assessment dimensions on a 0-100 scale
        </p>
      </div>

      {/* Component Scores Bar Chart */}
      <div className="rounded-lg border border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 p-6 dark:border-blue-700 dark:bg-blue-900/20">
        <h2 className="text-xl font-bold text-blue-900 dark:text-blue-200 mb-6">
          📈 Component Scores Breakdown
        </h2>
        <div className="w-full h-80 flex justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={componentChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#93c5fd" />
              <XAxis dataKey="name" stroke="#1e40af" />
              <YAxis domain={[0, 100]} stroke="#1e40af" />
              <Tooltip
                contentStyle={{ backgroundColor: '#eff6ff', border: '2px solid #93c5fd', borderRadius: '8px' }}
                formatter={(value) => [`${value}/100`, 'Score']}
              />
              <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-sm text-blue-700 dark:text-blue-300 text-center mt-4">
          Individual component scores helping identify strengths and areas for improvement
        </p>
      </div>

      {/* Strengths & Improvements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-lg border border-green-200 bg-green-50 p-6 dark:border-green-800 dark:bg-green-900/20">
          <h3 className="text-lg font-semibold text-green-900 dark:text-green-400 mb-4">
            Strengths
          </h3>
          <ul className="space-y-2">
            {scores.strengths.map((strength, i) => (
              <li key={i} className="flex gap-3 text-green-800 dark:text-green-300">
                <span className="text-green-600 dark:text-green-400">✓</span>
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-amber-200 bg-amber-50 p-6 dark:border-amber-800 dark:bg-amber-900/20">
          <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-400 mb-4">
            Areas to Improve
          </h3>
          <ul className="space-y-2">
            {scores.improvements.map((improvement, i) => (
              <li key={i} className="flex gap-3 text-amber-800 dark:text-amber-300">
                <span className="text-amber-600 dark:text-amber-400">→</span>
                <span>{improvement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Component Balance Breakdown */}
      <div className="rounded-lg border border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 p-6 dark:border-blue-700 dark:bg-blue-900/20">
        <h2 className="text-xl font-bold text-blue-900 dark:text-blue-200 mb-4">
          Component Balance Breakdown
        </h2>
        <div className="space-y-4">
          {Object.entries(balance.scores_obj).map(([key, score]) => {
            const label = {
              identity: 'Identity (I)',
              targeting: 'Targeting (T)',
              contribution: 'Contribution (C)',
              warmSignal: 'Warm Signal (W)',
              outreach: 'Outreach Quality (Q)',
              interview: 'Interview Conv. (IC)',
              momentum: 'Momentum (M)',
            }[key] || key;

            return <ScoreBar key={key} label={label} score={score} maxScore={100} />;
          })}
        </div>
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="rounded bg-white border border-blue-200 p-3 dark:bg-blue-800 dark:border-blue-600">
            <div className="text-xs text-blue-700 dark:text-blue-200">Balance Quality</div>
            <div className="text-sm font-semibold text-blue-900 dark:text-blue-100 mt-1">
              {balance.highest - balance.lowest <= 20 ? 'Excellent' : balance.highest - balance.lowest <= 40 ? 'Good' : 'Needs Work'}
            </div>
          </div>
          <div className="rounded bg-white border border-blue-200 p-3 dark:bg-blue-800 dark:border-blue-600">
            <div className="text-xs text-blue-700 dark:text-blue-200">Priority Areas</div>
            <div className="text-sm font-semibold text-blue-900 dark:text-blue-100 mt-1">
              {balance.lowest <= 30 ? 'Build Weak Areas' : balance.lowest <= 60 ? 'Strengthen All' : 'Optimize'}
            </div>
          </div>
          <div className="rounded bg-white border border-blue-200 p-3 dark:bg-blue-800 dark:border-blue-600">
            <div className="text-xs text-blue-700 dark:text-blue-200">Focus Phase</div>
            <div className="text-sm font-semibold text-blue-900 dark:text-blue-100 mt-1">
              {balance.lowest <= 40 ? 'Foundation' : 'Enhancement'}
            </div>
          </div>
        </div>
      </div>

      {/* Comprehensive Summary */}
      <div className="rounded-lg border-2 border-blue-300 bg-gradient-to-br from-blue-100 to-blue-50 p-8 dark:border-blue-700 dark:bg-blue-900/20">
        <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-100 mb-4">
          📋 Your Assessment Summary
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-200 mb-3">
              Overall Assessment
            </h3>
            <p className="text-blue-800 dark:text-blue-300 leading-relaxed">
              {generateSummary()}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg bg-white border border-blue-200 p-4 dark:bg-blue-900/30 dark:border-blue-600">
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Your Strongest Areas</h4>
              <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
                {componentChartData
                  .sort((a, b) => b.value - a.value)
                  .slice(0, 3)
                  .map((comp, i) => (
                    <li key={i}>
                      • {comp.name}: <span className="font-semibold text-blue-600 dark:text-blue-200">{comp.value}/100</span>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="rounded-lg bg-white border border-blue-200 p-4 dark:bg-blue-900/30 dark:border-blue-600">
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Areas to Develop</h4>
              <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
                {componentChartData
                  .sort((a, b) => a.value - b.value)
                  .slice(0, 3)
                  .map((comp, i) => (
                    <li key={i}>
                      • {comp.name}: <span className="font-semibold text-blue-600 dark:text-blue-200">{comp.value}/100</span>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <div className="rounded-lg bg-white border border-blue-200 p-4 dark:bg-blue-900/30 dark:border-blue-600">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-3">Next Steps</h4>
            <ol className="text-sm text-blue-800 dark:text-blue-300 space-y-2 list-decimal list-inside">
              {balance.lowest <= 40 ? (
                <>
                  <li>Focus on building strength in weaker dimensions</li>
                  <li>Develop a clear research identity and narrative</li>
                  <li>Create public signals of your research capability</li>
                  <li>Establish warm connections before outreach</li>
                </>
              ) : (
                <>
                  <li>Optimize your strongest areas for maximum impact</li>
                  <li>Refine your outreach strategy and messaging</li>
                  <li>Build deeper engagement with target researchers</li>
                  <li>Strengthen interview preparation and follow-up</li>
                </>
              )}
            </ol>
          </div>
        </div>
      </div>

      {/* Component Explanations Glossary */}
      <div className="rounded-lg border-2 border-blue-300 bg-gradient-to-br from-blue-100 to-blue-50 p-8 dark:border-blue-700 dark:bg-blue-900/20">
        <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-100 mb-8 text-center">
          📚 Understanding Your Assessment Components
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Identity */}
          <div className="rounded-lg bg-white border-2 border-blue-200 p-6 dark:bg-blue-900/30 dark:border-blue-600 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-3 mb-3">
              <div className="text-2xl">🎯</div>
              <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">Identity (I)</h3>
            </div>
            <p className="text-sm text-blue-800 dark:text-blue-300">
              How clearly you articulate your research problem, direction, and evidence of your research capability. A strong identity means you know what you're researching, why it matters, and can prove your expertise.
            </p>
          </div>

          {/* Targeting */}
          <div className="rounded-lg bg-white border-2 border-blue-200 p-6 dark:bg-blue-900/30 dark:border-blue-600 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-3 mb-3">
              <div className="text-2xl">🎪</div>
              <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">Targeting (T)</h3>
            </div>
            <p className="text-sm text-blue-800 dark:text-blue-300">
              How well you understand and select the right research labs and advisors for your goals. This includes knowing the lab hierarchy, funding status, and alignment with your research interests.
            </p>
          </div>

          {/* Contribution */}
          <div className="rounded-lg bg-white border-2 border-blue-200 p-6 dark:bg-blue-900/30 dark:border-blue-600 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-3 mb-3">
              <div className="text-2xl">🏗️</div>
              <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">Contribution (C)</h3>
            </div>
            <p className="text-sm text-blue-800 dark:text-blue-300">
              The strength and relevance of your research outputs and artifacts (papers, projects, code). This demonstrates what you've actually built, discovered, or created in your field.
            </p>
          </div>

          {/* Warm Signal */}
          <div className="rounded-lg bg-white border-2 border-blue-200 p-6 dark:bg-blue-900/30 dark:border-blue-600 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-3 mb-3">
              <div className="text-2xl">🔥</div>
              <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">Warm Signal (W)</h3>
            </div>
            <p className="text-sm text-blue-800 dark:text-blue-300">
              How likely a researcher is to recognize and remember you. This comes from prior engagement (comments, discussions, events) that makes you a known contact rather than a cold outreach.
            </p>
          </div>

          {/* Outreach Quality */}
          <div className="rounded-lg bg-white border-2 border-blue-200 p-6 dark:bg-blue-900/30 dark:border-blue-600 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-3 mb-3">
              <div className="text-2xl">✉️</div>
              <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">Outreach Quality (Q)</h3>
            </div>
            <p className="text-sm text-blue-800 dark:text-blue-300">
              How compelling and personalized your outreach emails and messages are. Strong outreach has specific subject lines, relevant openings, mutual value propositions, and consistent follow-up.
            </p>
          </div>

          {/* Interview Conversion */}
          <div className="rounded-lg bg-white border-2 border-blue-200 p-6 dark:bg-blue-900/30 dark:border-blue-600 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-3 mb-3">
              <div className="text-2xl">🤝</div>
              <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">Interview Conversion (IC)</h3>
            </div>
            <p className="text-sm text-blue-800 dark:text-blue-300">
              How well you perform in conversations and interviews. This includes explaining your research clearly, discussing projects in depth, articulating your contributions, and asking thoughtful follow-up questions.
            </p>
          </div>

          {/* Momentum */}
          <div className="rounded-lg bg-white border-2 border-blue-200 p-6 dark:bg-blue-900/30 dark:border-blue-600 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-3 mb-3">
              <div className="text-2xl">🚀</div>
              <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">Momentum (M)</h3>
            </div>
            <p className="text-sm text-blue-800 dark:text-blue-300">
              The multiplier effect from your reputation, network, and past successes. This includes prestigious affiliations (MIT, Stanford), strong professional network, public visibility, and a track record of successful placements.
            </p>
          </div>

          {/* Volume & Quality Note */}
          <div className="rounded-lg bg-white border-2 border-blue-200 p-6 dark:bg-blue-900/30 dark:border-blue-600 hover:shadow-lg transition-shadow md:col-span-2">
            <div className="flex items-start gap-3 mb-3">
              <div className="text-2xl">📊</div>
              <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">Volume (V) & Quality (Q) Note</h3>
            </div>
            <p className="text-sm text-blue-800 dark:text-blue-300">
              Volume refers to the quantity and consistency of your outreach efforts (how many researchers you contact, how often you engage). Quality refers to how well-crafted, personalized, and impactful your outreach is. Together, they determine your overall reach effectiveness.
            </p>
          </div>
        </div>
      </div>

      {/* Formula Reference */}
      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-2">
          AXIOM Formula
        </h3>
        <code className="text-xs text-zinc-600 dark:text-zinc-400 block">
          R = ( I × T ) + ( C × W ) + ( V × Q ) × M<sup>n</sup>
        </code>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
          where R = Research Placement Outcome, I = Identity, T = Targeting, C = Contribution,
          W = Warm Signal, V = Volume, Q = Quality, M = Momentum, n = Completed Cycles
        </p>
      </div>
    </div>
  );
}
