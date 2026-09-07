'use client';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[50vh] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <div data-error-digest={error.digest}>
        <h1 className="text-2xl font-semibold">Something went wrong</h1>
        <button
          className="mt-6 rounded-full bg-brand px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-brand"
          onClick={reset}
          type="button"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
