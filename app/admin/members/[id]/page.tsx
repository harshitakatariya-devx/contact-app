import {
  getUserById,
  adminUpdateUser,
  adminDeleteUser,
  getUsersContact,
  adminUpdateContact,
  adminDeleteContact,
} from "@/app/actions/admin.actions";
import { revalidatePath } from "next/cache";

export const revalidate = 60;

export default async function MemberDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const user = await getUserById(id);
  if (!user) return <p>User not found</p>;

  const contacts = await getUsersContact(id);

  /* ================= UPDATE USER ================= */
  async function updateUser(formData: FormData) {
    "use server";

    await adminUpdateUser(id, {
      name: formData.get("name") as string,
      role: formData.get("role") as "admin" | "member",
      isActive: formData.get("isActive") === "on",
    });

    revalidatePath(`/admin/members/${id}`);
  }

  /* ================= DELETE USER ================= */
  async function deleteUser() {
    "use server";
    await adminDeleteUser(id);
  }

  return (
    <div className="min-h-screen bg-[var(--background-secondary)] p-6">
      <div className="mx-auto max-w-5xl space-y-10">

        {/* ================= PAGE TITLE ================= */}
        <h1 className="text-2xl font-bold text-[var(--foreground)]">
          Edit Member
        </h1>

        {/* ================= USER DETAILS ================= */}
        <div className="
          rounded-xl
          border
          border-[var(--border)]
          bg-[var(--background)]
          p-6
          shadow-sm
          space-y-5
        ">
          <h2 className="text-lg font-semibold">
            Member Details
          </h2>

          <form action={updateUser} className="space-y-4">
            <input
              name="name"
              defaultValue={user.name}
              placeholder="Name"
              className="
                w-full
                rounded-md
                border
                border-[var(--border)]
                bg-white
                px-3
                py-2
                text-sm
                focus:border-[var(--primary)]
                focus:outline-none
                focus:ring-2
                focus:ring-[var(--primary-light)]
              "
            />

            <select
              name="role"
              defaultValue={user.role}
              className="
                w-full
                rounded-md
                border
                border-[var(--border)]
                bg-white
                px-3
                py-2
                text-sm
                focus:border-[var(--primary)]
                focus:outline-none
                focus:ring-2
                focus:ring-[var(--primary-light)]
              "
            >
              <option value="member">Member</option>
              <option value="admin">Admin</option>
            </select>

            <label className="flex items-center gap-2 text-sm text-[var(--foreground-secondary)]">
              <input type="checkbox" name="isActive" defaultChecked={user.isActive} />
              Active
            </label>

            <button
              className="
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
              Save Changes
            </button>
          </form>
        </div>

        {/* ================= DANGER ZONE ================= */}
        <div className="
          rounded-xl
          border
          border-red-200
          bg-[var(--background)]
          p-6
          shadow-sm
          space-y-4
        ">
          <h2 className="text-lg font-semibold text-red-600">
            Danger Zone
          </h2>

          <form action={deleteUser}>
            <button
              className="
                rounded-md
                bg-red-600
                px-4
                py-2
                text-sm
                font-semibold
                text-white
                transition
                hover:bg-red-700
              "
            >
              Delete User Permanently
            </button>
          </form>
        </div>

        {/* ================= CONTACTS ================= */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">
            Member Contacts
          </h2>

          {contacts.length === 0 && (
            <p className="text-sm text-[var(--foreground-secondary)]">
              No contacts found.
            </p>
          )}

          {contacts.map((contact) => (
            <form
              key={contact._id}
              action={async (formData: FormData) => {
                "use server";

                await adminUpdateContact(contact._id, {
                  name: formData.get("name") as string,
                  phone_no: formData.get("phone_no") as string,
                  email: formData.get("email") as string,
                  address: formData.get("address") as string,
                });

                revalidatePath(`/admin/members/${id}`);
              }}
              className="
                rounded-xl
                border
                border-[var(--border)]
                bg-[var(--background)]
                p-6
                shadow-sm
                space-y-4
              "
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="name"
                  defaultValue={contact.name}
                  placeholder="Name"
                  className="
                    w-full
                    rounded-md
                    border
                    border-[var(--border)]
                    bg-white
                    px-3
                    py-2
                    text-sm
                    focus:border-[var(--primary)]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[var(--primary-light)]
                  "
                />
                <input
                  name="phone_no"
                  defaultValue={contact.phone_no}
                  placeholder="Phone number"
                  className="
                    w-full
                    rounded-md
                    border
                    border-[var(--border)]
                    bg-white
                    px-3
                    py-2
                    text-sm
                    focus:border-[var(--primary)]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[var(--primary-light)]
                  "
                />
                <input
                  name="email"
                  defaultValue={contact.email}
                  placeholder="Email"
                  className="
                    w-full
                    rounded-md
                    border
                    border-[var(--border)]
                    bg-white
                    px-3
                    py-2
                    text-sm
                    focus:border-[var(--primary)]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[var(--primary-light)]
                  "
                />
                <input
                  name="address"
                  defaultValue={contact.address}
                  placeholder="Address"
                  className="
                    w-full
                    rounded-md
                    border
                    border-[var(--border)]
                    bg-white
                    px-3
                    py-2
                    text-sm
                    focus:border-[var(--primary)]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[var(--primary-light)]
                  "
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  className="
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
                  Update Contact
                </button>

                <button
                  formAction={async () => {
                    "use server";
                    await adminDeleteContact(contact._id);
                    revalidatePath(`/admin/members/${id}`);
                  }}
                  className="
                    rounded-md
                    bg-red-600
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    text-white
                    transition
                    hover:bg-red-700
                  "
                >
                  Delete Contact
                </button>
              </div>
            </form>
          ))}
        </div>

      </div>
    </div>
  );
}
