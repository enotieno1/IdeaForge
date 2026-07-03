"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      return;
    }
    fetch("/api/auth/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then((res) => setStatus(res.ok ? "success" : "error"))
      .catch(() => setStatus("error"));
  }, [token]);

  return (
    <div className="text-center">
      {status === "loading" && (
        <p className="text-gray-500 dark:text-gray-400">Verifying your email...</p>
      )}
      {status === "success" && (
        <>
          <h2 className="text-2xl font-bold mb-2">Email verified ✅</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            Your account is ready. You can now sign in.
          </p>
          <Link href="/login" className="btn-primary inline-flex">
            Go to sign in
          </Link>
        </>
      )}
      {status === "error" && (
        <>
          <h2 className="text-2xl font-bold mb-2">Link invalid or expired</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            Please request a new verification email.
          </p>
          <Link href="/login" className="text-brand-blue-600 font-medium hover:underline text-sm">
            Back to sign in
          </Link>
        </>
      )}
    </div>
  );
}
