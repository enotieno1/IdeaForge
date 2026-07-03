import Link from "next/link";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { OAuthButtons } from "@/components/auth/oauth-buttons";

export default function SignUpPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-1">Create your account</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
        Start turning ideas into reality — free.
      </p>

      <OAuthButtons callbackUrl="/dashboard" />

      <div className="flex items-center gap-3 my-6">
        <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
        <span className="text-xs text-gray-400">or continue with email</span>
        <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
      </div>

      <SignUpForm />

      <p className="text-sm text-center mt-6 text-gray-500 dark:text-gray-400">
        Already have an account?{" "}
        <Link href="/login" className="text-brand-blue-600 font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
