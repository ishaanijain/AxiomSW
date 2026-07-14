import LoginForm from './components/LoginForm';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 font-sans dark:bg-gradient-to-br dark:from-blue-950 dark:via-blue-900 dark:to-blue-950">
      <main className="flex flex-col items-center justify-center min-h-screen w-full px-4 py-20">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-3 text-center">
            <div className="inline-block rounded-full bg-gradient-to-r from-blue-300 to-blue-400 px-4 py-2 text-xs font-semibold text-white">
              Research Placement Assessment
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-blue-900 dark:text-blue-100">
              Axiom
            </h1>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-4 leading-relaxed">
              The Proprietary AXIOM Placement Formula evaluates your research profile across seven dimensions: identity, targeting precision, contribution artifacts, warm signals, outreach quality, interview conversion, and momentum.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-blue-200 bg-white/80 backdrop-blur-sm p-8 dark:border-blue-700 dark:bg-blue-900/40">
            <p className="text-sm text-blue-700 dark:text-blue-300 mb-6 font-medium">
              Enter your access password to begin.
            </p>
            <LoginForm />
          </div>

          <div className="text-xs text-blue-600 dark:text-blue-400 text-center space-y-2">
            <p className="font-medium">
              Developed by Ishaani Jain
            </p>
            <p className="text-blue-500 dark:text-blue-400">
              MIT CSAIL · CMU HSL · CALIT2 · SPAR AI Safety · UC Irvine
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
