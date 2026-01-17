"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteContact, updateContact } from "@/app/actions/contact.actions";
import { IContact } from "@/app/models/Contact";

interface EditContactFormProps {
  contact: Partial<IContact>;
}

export default function EditContactForm({ contact }: EditContactFormProps) {
  const router = useRouter();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState("");
  const [editSuccess, setEditSuccess] = useState("");

  const [editData, setEditData] = useState({
    name: contact.name || "",
    phone_no: contact.phone_no || "",
    email: contact.email || "",
    address: contact.address || "",
    age: contact.age?.toString() || "",
    photo_url: contact.photo_url || "",
  });

  const contactId = contact._id?.toString();

  async function handleDelete() {
    if (!contactId) return;
    setDeleteError("");
    setDeleting(true);

    try {
      const res = await deleteContact(contactId);

      if (res?.error) {
        setDeleteError(res.error);
        setDeleting(false);
        return;
      }

      router.push("/member/contacts");
    } catch (err) {
      setDeleteError("Failed to delete contact");
      setDeleting(false);
    }
  }

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!contactId) return;
    setEditError("");
    setEditSuccess("");
    setEditLoading(true);

    try {
      const res = await updateContact(contactId, {
        name: editData.name.trim(),
        phone_no: editData.phone_no.trim(),
        email: editData.email.trim() || undefined,
        address: editData.address.trim() || undefined,
        age: editData.age ? Number(editData.age) : undefined,
        photo_url: editData.photo_url.trim() || undefined,
      });

      if (res?.error) {
        setEditError(res.error);
        setEditLoading(false);
        return;
      }

      setEditSuccess("Contact updated successfully!");
      setEditLoading(false);
      setTimeout(() => {
        setShowEditModal(false);
        router.refresh();
      }, 1000);
    } catch (err) {
      setEditError("Failed to update contact");
      setEditLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <button
        onClick={() => setShowEditModal(true)}
        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition"
      >
        ✏️ Edit Contact
      </button>

      <button
        onClick={() => setShowDeleteModal(true)}
        className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition ml-2"
      >
        🗑️ Delete Contact
      </button>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full">
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Delete Contact</h2>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete <strong>{contact.name}</strong>? This action cannot be undone.
              </p>

              {deleteError && <div className="mb-4 p-3 bg-red-50 text-red-700 rounded">{deleteError}</div>}

              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  disabled={deleting}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 text-gray-900 font-semibold py-2 px-4 rounded transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded transition"
                >
                  {deleting ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full my-8">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Edit Contact</h2>

              <form onSubmit={handleUpdate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    value={editData.phone_no}
                    onChange={(e) => setEditData({ ...editData, phone_no: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input
                    type="text"
                    value={editData.address}
                    onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                  <input
                    type="number"
                    value={editData.age}
                    onChange={(e) => setEditData({ ...editData, age: e.target.value })}
                    min="0"
                    max="150"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Photo URL</label>
                  <input
                    type="url"
                    value={editData.photo_url}
                    onChange={(e) => setEditData({ ...editData, photo_url: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                {editError && <div className="p-3 bg-red-50 text-red-700 rounded">{editError}</div>}
                {editSuccess && <div className="p-3 bg-green-50 text-green-700 rounded">{editSuccess}</div>}

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    disabled={editLoading}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 text-gray-900 font-semibold py-2 px-4 rounded transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={editLoading}
                    className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded transition"
                  >
                    {editLoading ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
