import { isRouteErrorResponse, useRouteError } from 'react-router';
import NotFound from './NotFound';

/**
 * Replaces the whole layout when a page throws, so it has no navigation and
 * leans on nothing that may be what broke.
 */
export default function ErrorPage() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />;

  const message = isRouteErrorResponse(error)
    ? error.statusText
    : error instanceof Error
      ? error.message
      : '';

  return (
    <main className="min-h-screen bg-wall">
      <title>Something broke, Sinan Li</title>
      <div className="container-page py-20">
        <h1 className="heading-page">Something broke</h1>
        <p className="lead mt-4">
          This page crashed. Reloading usually fixes it.
        </p>
        {message && (
          <pre className="mt-6 max-w-[65ch] overflow-x-auto bg-page p-4 font-mono text-meta whitespace-pre-wrap">
            {message}
          </pre>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn cursor-pointer"
          >
            Reload
          </button>
          <a href="/" className="link font-bold">
            Go to home
          </a>
        </div>
      </div>
    </main>
  );
}
