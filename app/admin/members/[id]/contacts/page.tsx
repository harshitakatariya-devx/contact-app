import {
  getUsersContact,
  adminUpdateContact,
  adminDeleteContact,
} from "@/app/actions/admin.actions";
import { revalidatePath } from "next/cache";

export const revalidate = 60;

export default async function MemberContacts({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const contacts = await getUsersContact(id);

  return (
    <div className="min-h-screen bg-[var(--background-secondary)] p-6">
      <div className="mx-auto max-w-4xl space-y-8">

        {/* ================= TITLE ================= */}
        <h1 className="text-2xl font-bold text-[var(--foreground)]">
          User Contacts
        </h1>

        {/* ================= EMPTY STATE ================= */}
        {contacts.length === 0 && (
          <p className="text-sm text-[var(--foreground-secondary)]">
            No contacts found.
          </p>
        )}

        {/* ================= CONTACTS ================= */}
        {contacts.map((c) => (
          <form
            key={c._id}
            action={async (formData: FormData) => {
              "use server";

              await adminUpdateContact(c._id, {
                name: formData.get("name") as string,
                phone_no: formData.get("phone_no") as string,
                email: formData.get("email") as string,
                address: formData.get("address") as string,
              });

              revalidatePath(`/admin/members/${id}/contacts`);
            }}
            className="
              rounded-xl
              border
              border-[var(--border)]
              bg-[var(--background)]
              p-6
              shadow-sm
              space-y-5
            "
          >
            {/* ================= INPUT GRID ================= */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                name="name"
                defaultValue={c.name}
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
                defaultValue={c.phone_no}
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
                defaultValue={c.email}
                placeholder="Email address"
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
                defaultValue={c.address}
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

            {/* ================= ACTIONS ================= */}
            <div className="flex flex-wrap gap-3 pt-3">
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
                  await adminDeleteContact(c._id);
                  revalidatePath(`/admin/members/${id}/contacts`);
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
  );
}
