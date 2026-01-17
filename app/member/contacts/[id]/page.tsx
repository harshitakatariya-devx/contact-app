import { getContactById } from "@/app/actions/contact.actions";
import { getAuthUser } from "@/app/lib/auth";
import { redirect, notFound } from "next/navigation";
import EditContactForm from "./EditContact";
import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ContactDetailPage({ params }: Props) {
  const { id } = await params;

  const auth = await getAuthUser();
  if (!auth) redirect("/login");

  const contact = await getContactById(id);
  if (!contact) notFound();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Back Button */}
        <Link
          href="/member/contacts"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold"
        >
          ← Back to Contacts
        </Link>

        {/* Contact Details Card */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
            <div className="flex items-center gap-4">
              {contact.photo_url && (
                <img
                  src={contact.photo_url}
                  alt={contact.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white"
                />
              )}
              <div>
                <h1 className="text-4xl font-bold">{contact.name}</h1>
                {contact.age && <p className="text-blue-100 text-lg">Age: {contact.age} years</p>}
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="p-6 space-y-4">
            {contact.email && (
              <div className="border-b pb-3">
                <label className="text-gray-600 text-sm font-semibold uppercase tracking-wide">Email</label>
                <p className="text-gray-900 text-lg mt-1">{contact.email}</p>
              </div>
            )}

            {contact.phone_no && (
              <div className="border-b pb-3">
                <label className="text-gray-600 text-sm font-semibold uppercase tracking-wide">Phone</label>
                <p className="text-gray-900 text-lg mt-1">
                  <a href={`tel:${contact.phone_no}`} className="text-blue-600 hover:underline">
                    {contact.phone_no}
                  </a>
                </p>
              </div>
            )}

            {contact.address && (
              <div className="border-b pb-3">
                <label className="text-gray-600 text-sm font-semibold uppercase tracking-wide">Address</label>
                <p className="text-gray-900 text-lg mt-1">{contact.address}</p>
              </div>
            )}

            {/* Edit and Delete Section */}
            <div className="mt-6 pt-4">
              <EditContactForm contact={contact} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
