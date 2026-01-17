import { getAuthUser } from "@/app/lib/auth";
import { redirect } from "next/navigation";
import { User } from "@/app/models/User";
import { connectDB } from "@/app/lib/db";
import Logout from "@/app/components/logout";
import Link from "next/link";

export default async function ProfilePage() {
  const authUser = await getAuthUser();
  if (!authUser) {
    redirect("/login");
  }

  await connectDB();
  const user = await User.findById(authUser.id).select("-password");

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[var(--background-secondary)] p-6">
      <div className="mx-auto max-w-xl rounded-xl border border-[var(--border)] bg-[var(--background)] p-8 shadow-sm">
        
        {/* Title */}
        <h1 className="mb-6 text-2xl font-bold text-[var(--foreground)]">
          My Profile
        </h1>

        {/* Info */}
        <div className="space-y-2 text-sm">
          <p>
            <span className="font-medium text-[var(--foreground)]">Name:</span>{" "}
            <span className="text-[var(--foreground-secondary)]">{user.name}</span>
          </p>

          <p>
            <span className="font-medium text-[var(--foreground)]">Email:</span>{" "}
            <span className="text-[var(--foreground-secondary)]">{user.email}</span>
          </p>

          <p>
            <span className="font-medium text-[var(--foreground)]">Phone:</span>{" "}
            <span className="text-[var(--foreground-secondary)]">{user.phone_no}</span>
          </p>

          <p>
            <span className="font-medium text-[var(--foreground)]">Age:</span>{" "}
            <span className="text-[var(--foreground-secondary)]">
              {user.age ?? "N/A"}
            </span>
          </p>

          <p>
            <span className="font-medium text-[var(--foreground)]">
              Photo URL:
            </span>{" "}
            <span className="break-all text-[var(--foreground-secondary)]">
              {user.photo_url ?? "N/A"}
            </span>
          </p>
        </div>

        {/* Actions */}
        <div className="mt-8 flex items-center justify-between">
          <Link
            href="/member/contacts"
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
            My Contacts
          </Link>

          <Logout />
        </div>
      </div>
    </div>
  );
}
