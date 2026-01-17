import { getMyContacts } from "@/app/actions/contact.actions";
import { getAuthUser } from "@/app/lib/auth";
import { redirect } from "next/navigation";
import CreateContactForm from "./createContact";
import ScrollButton from "./ScrollButton";
import { IContact } from "@/app/models/Contact";
import Link from "next/link";

export default async function ContactsPage() {
  const auth = await getAuthUser();
  if (!auth) redirect("/login");

  const contacts = await getMyContacts();

  return (
    <div className="min-h-screen bg-[var(--background-secondary)] px-4 py-8">
      <div className="mx-auto max-w-5xl animate-fadeIn">
        
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[var(--foreground)]">
            My Contacts
          </h1>
          <ScrollButton />
        </div>

        {/* Empty State */}
        {contacts.length === 0 ? (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-10 text-center shadow-sm">
            <p className="text-lg text-[var(--foreground-secondary)]">
              No contacts found. Create your first contact!
            </p>
          </div>
        ) : (
          <div className="mb-16 grid gap-6 sm:grid-cols-2">
            {contacts.map((contact: IContact) => (
              <div
                key={contact._id?.toString()}
                className="
                  rounded-xl
                  border
                  border-[var(--border)]
                  bg-[var(--background)]
                  p-5
                  shadow-sm
                  transition
                  hover:-translate-y-0.5
                  hover:shadow-lg
                "
              >
                {/* Top Row */}
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-[var(--foreground)]">
                      {contact.name}
                    </h2>
                    <p className="text-sm text-[var(--foreground-secondary)]">
                      {contact.phone_no}
                    </p>
                  </div>

                  {contact.photo_url && (
                    <img
                      src={contact.photo_url}
                      alt={contact.name}
                      className="h-12 w-12 rounded-full object-cover border"
                    />
                  )}
                </div>

                {/* Details */}
                {contact.email && (
                  <p className="text-sm text-[var(--foreground-secondary)]">
                    {contact.email}
                  </p>
                )}

                {contact.address && (
                  <p className="text-sm text-[var(--foreground-secondary)]">
                    {contact.address}
                  </p>
                )}

                {contact.age && (
                  <p className="text-sm text-[var(--foreground-secondary)]">
                    Age: {contact.age}
                  </p>
                )}

                {/* Action */}
                <Link
                  href={`/member/contacts/${contact._id}`}
                  className="
                    mt-4
                    inline-block
                    rounded-md
                    bg-[var(--primary)]
                    px-4
                    py-1.5
                    text-sm
                    font-semibold
                    text-white

                    transition
                    hover:bg-[var(--primary-dark)]
                  "
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* Create Contact */}
        <div id="create-form" className="mt-20">
          <CreateContactForm />
        </div>
      </div>
    </div>
  );
}
