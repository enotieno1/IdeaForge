import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: brand panel */}
      <div className="hidden lg:flex flex-col justify-between bg-brand-gradient p-12 text-white">
        <Link href="/" className="text-xl font-bold tracking-tight">
          IdeaForge
        </Link>
        <div>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Turn Ideas Into Reality.
          </h1>
          <p className="text-white/80 max-w-md">
            From problem to launch — IdeaForge guides you through validation,
            business modeling, and building your MVP with AI at every step.
          </p>
        </div>
        <p className="text-sm text-white/60">© {new Date().getFullYear()} IdeaForge</p>
      </div>

      {/* Right: form panel */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm animate-fade-in">
          <Link href="/" className="lg:hidden block text-xl font-bold mb-8 text-brand-blue-600">
            IdeaForge
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
