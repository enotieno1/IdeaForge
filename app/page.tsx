import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <nav className="flex items-center justify-between px-6 sm:px-12 py-6">
        <span className="text-xl font-bold tracking-tight">IdeaForge</span>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium hover:text-brand-blue-600">
            Sign in
          </Link>
          <Link href="/signup" className="btn-primary text-sm">
            Get started
          </Link>
        </div>
      </nav>

      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24">
        <span className="inline-block text-xs font-semibold tracking-wide uppercase text-brand-purple-600 bg-brand-purple-50 dark:bg-brand-purple-900/20 px-3 py-1 rounded-full mb-6">
          AI-Powered Innovation Platform
        </span>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight max-w-3xl bg-brand-gradient bg-clip-text text-transparent">
          Turn Ideas Into Reality.
        </h1>
        <p className="mt-6 max-w-xl text-gray-600 dark:text-gray-400 text-lg">
          Go from problem to idea, validation, business model, MVP, and launch —
          guided by AI at every step.
        </p>
        <div className="mt-10 flex items-center gap-4">
          <Link href="/signup" className="btn-primary">
            Start building for free
          </Link>
          <Link href="/login" className="btn-secondary">
            I already have an account
          </Link>
        </div>
      </section>
    </main>
  );
}
