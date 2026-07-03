import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";
import { OAuthButtons } from "@/components/auth/oauth-buttons";

export default function LoginPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-1">Welcome back</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
        Sign in to keep building your ideas.
      </p>

      <OAuthButtons />

      <div className="flex items-center gap-3 my-6">
        <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
        <span className="text-xs text-gray-400">or continue with email</span>
        <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
      </div>

      <LoginForm />

      <p className="text-sm text-center mt-6 text-gray-500 dark:text-gray-400">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-brand-blue-600 font-medium hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
