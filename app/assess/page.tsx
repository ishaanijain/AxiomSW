import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import AssessmentForm from '../components/AssessmentForm';

export default async function AssessPage() {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get('axiom_authenticated')?.value;

  if (!isAuthenticated) {
    redirect('/');
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center w-full px-4 py-16">
        <div className="w-full max-w-2xl space-y-8">
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              AXIOM Assessment
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400">
              Complete all questions to receive your placement score and recommendations
            </p>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-8 dark:border-zinc-700 dark:bg-zinc-800">
            <AssessmentForm />
          </div>
        </div>
      </main>
    </div>
  );
}
