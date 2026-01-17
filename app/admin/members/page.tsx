import { getAllUsers } from "@/app/actions/admin.actions";
import Link from "next/link";

export const revalidate = 60; // ISR

export default async function MembersPage() {
  const users = await getAllUsers();

  return (
    <div className="min-h-screen bg-[var(--background-secondary)] p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        
        {/* Title */}
        <h1 className="text-2xl font-bold text-[var(--foreground)]">
          Members
        </h1>

        {/* Table */}
        <div className="
          overflow-x-auto
          rounded-xl
          border
          border-[var(--border)]
          bg-[var(--background)]
          shadow-sm
        ">
          <table className="w-full text-sm">
            <thead className="bg-[var(--background-secondary)]">
              <tr>
                <th className="p-4 text-left font-semibold text-[var(--foreground)] border-b border-[var(--border)]">
                  Name
                </th>
                <th className="p-4 text-left font-semibold text-[var(--foreground)] border-b border-[var(--border)]">
                  Email
                </th>
                <th className="p-4 text-left font-semibold text-[var(--foreground)] border-b border-[var(--border)]">
                  Role
                </th>
                <th className="p-4 text-left font-semibold text-[var(--foreground)] border-b border-[var(--border)]">
                  Status
                </th>
                <th className="p-4 text-left font-semibold text-[var(--foreground)] border-b border-[var(--border)]">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr
                  key={user._id}
                  className={`
                    ${index % 2 === 0 ? "bg-[var(--background)]" : "bg-[var(--background-secondary)]"}
                  `}
                >
                  <td className="p-4 border-b border-[var(--border)]">
                    {user.name}
                  </td>

                  <td className="p-4 border-b border-[var(--border)]">
                    {user.email}
                  </td>

                  <td className="p-4 border-b border-[var(--border)] capitalize">
                    {user.role}
                  </td>

                  <td className="p-4 border-b border-[var(--border)]">
                    <span
                      className={`
                        inline-block
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-semibold
                        ${
                          user.isActive
                            ? "bg-[var(--primary-light)] text-[var(--primary-dark)]"
                            : "bg-[var(--border)] text-[var(--foreground-secondary)]"
                        }
                      `}
                    >
                      {user.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="p-4 border-b border-[var(--border)]">
                    <Link
                      href={`/admin/members/${user._id}`}
                      className="
                        text-sm
                        font-semibold
                        text-[var(--primary)]
                        hover:underline
                      "
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
