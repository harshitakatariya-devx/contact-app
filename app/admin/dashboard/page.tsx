import { getSystemStats } from "@/app/actions/admin.actions";
import Link from "next/link";

export default async function AdminDashboard() {
  const stats = await getSystemStats();

  return (
    <div className="min-h-screen bg-[var(--background-secondary)] p-6">
      <div className="mx-auto max-w-6xl space-y-8">
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-[var(--foreground)]">
          Admin Dashboard
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
          <StatCard title="Total Users" value={stats.totalUsers} />
          <StatCard title="Total Contacts" value={stats.totalContacts} />
          <StatCard title="Admins" value={stats.admins} />
          <StatCard title="Members" value={stats.members} />
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Quick Actions
          </h2>

          <Link
            href="/admin/members"
            className="
              inline-block
              rounded-md
              bg-[var(--primary)]
              px-4
              py-2
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-[var(--primary-dark)]
            "
          >
            Manage Members
          </Link>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="
      rounded-xl
      border
      border-[var(--border)]
      bg-[var(--background)]
      p-5
      shadow-sm
    ">
      <p className="text-sm text-[var(--foreground-secondary)]">
        {title}
      </p>
      <p className="mt-1 text-2xl font-bold text-[var(--foreground)]">
        {value}
      </p>
    </div>
  );
}
