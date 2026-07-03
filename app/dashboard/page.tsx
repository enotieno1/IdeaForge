import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SignOutButton } from "@/components/dashboard/sign-out-button";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  return (
    <main className="min-h-screen p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">
            Welcome back, {session?.user?.name?.split(" ")[0] ?? "there"} 👋
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {session?.user?.email} · Plan: {session?.user?.plan}
          </p>
        </div>
        <SignOutButton />
      </div>

      <div className="card p-8 text-center text-gray-500 dark:text-gray-400">
        <p className="font-medium mb-1">Phase 1 complete: authentication is fully wired up.</p>
        <p className="text-sm">
          Dashboard widgets (today's inspiration, daily challenge, recent ideas,
          stats) land in Phase 2.
        </p>
      </div>
    </main>
  );
}
