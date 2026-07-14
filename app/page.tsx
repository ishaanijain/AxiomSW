import LoginForm from './components/LoginForm';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center justify-center min-h-screen w-full px-4 py-20">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Axiom
            </h1>
            <h2 className="text-lg font-semibold text-zinc-600 dark:text-zinc-400">
              Research Placement Assessment
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-4">
              The Proprietary AXIOM Placement Formula evaluates your research profile across seven dimensions: identity, targeting precision, contribution artifacts, warm signals, outreach quality, interview conversion, and momentum.
            </p>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-8 dark:border-zinc-700 dark:bg-zinc-800">
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
              Enter your access password to begin the assessment.
            </p>
            <LoginForm />
          </div>

          <div className="text-xs text-zinc-500 dark:text-zinc-500 text-center space-y-1">
            <p>
              Developed by Ishaani Jain
            </p>
            <p>
              MIT CSAIL · CMU HSL · CALIT2 · SPAR AI Safety · UC Irvine
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
