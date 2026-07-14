'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ResultsDisplay from '../components/ResultsDisplay';
import type { AssessmentResult } from '@/lib/types';

export default function ResultsPage() {
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const resultStr = sessionStorage.getItem('assessmentResult');
    if (resultStr) {
      try {
        const result = JSON.parse(resultStr);
        setResult(result);
      } catch (e) {
        console.error('Failed to parse result:', e);
        router.push('/');
      }
    } else {
      router.push('/');
    }
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
        <div className="text-zinc-600 dark:text-zinc-400">Loading results...</div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
        <div className="text-red-600 dark:text-red-400">No assessment results found</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
      <main className="flex flex-col items-center w-full px-4 py-16">
        <div className="w-full max-w-4xl space-y-8">
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Your Assessment Results
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-500">
              Assessment completed: {new Date(result.timestamp).toLocaleString()}
            </p>
          </div>

          <ResultsDisplay
            scores={result.scores}
            resume={result.rawAnswers?.resume as string}
            userName={result.scores.userName}
            profileSummary={result.scores.profileSummary}
          />

          <div className="flex flex-col gap-4 text-center">
            <button
              onClick={() => {
                sessionStorage.removeItem('assessmentResult');
                router.push('/');
              }}
              className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              Start New Assessment
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
