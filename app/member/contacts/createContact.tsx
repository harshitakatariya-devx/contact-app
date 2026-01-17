"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createContact } from "@/app/actions/contact.actions";

interface FormData {
  name: string;
  phone_no: string;
  email: string;
  address: string;
  age: string;
  photo_url: string;
}

export default function CreateContactForm() {
  const router = useRouter();
  const [data, setData] = useState<FormData>({
    name: "",
    phone_no: "",
    email: "",
    address: "",
    age: "",
    photo_url: "",
  });

  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (!data.name.trim() || !data.phone_no.trim()) {
        setError("Name and phone number are required");
        setLoading(false);
        return;
      }

      if (data.email && !data.email.includes("@")) {
        setError("Please enter a valid email");
        setLoading(false);
        return;
      }

      const res = await createContact({
        name: data.name.trim(),
        phone_no: data.phone_no.trim(),
        email: data.email.trim() || undefined,
        address: data.address.trim() || undefined,
        age: data.age ? Number(data.age) : undefined,
        photo_url: data.photo_url.trim() || undefined,
      });

      if (res?.error) {
        setError(res.error);
        setLoading(false);
        return;
      }

      setSuccess("Contact created successfully!");
      setData({
        name: "",
        phone_no: "",
        email: "",
        address: "",
        age: "",
        photo_url: "",
      });

      setTimeout(() => {
        router.push("/member/contacts");
      }, 1000);
    } catch {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="
        mx-auto
        max-w-lg
        rounded-xl
        border
        border-[var(--border)]
        bg-[var(--background)]
        p-8
        shadow-sm
        animate-slideInUp
      "
    >
      <h2 className="mb-6 text-2xl font-bold text-[var(--foreground)]">
        Create New Contact
      </h2>

      <div className="space-y-5">
        {/* Name */}
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Name *
          </label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
            placeholder="Enter contact name"
            required
            className="
              w-full
              rounded-md
              border
              border-[var(--border)]
              bg-[var(--background)]
              px-3
              py-2
              text-[var(--foreground)]
              placeholder:text-[var(--foreground-secondary)]
              focus:border-[var(--primary)]
              focus:outline-none
              focus:ring-2
              focus:ring-[var(--primary-light)]
            "
          />
        </div>

        {/* Phone */}
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Phone Number *
          </label>
          <input
            type="tel"
            value={data.phone_no}
            onChange={(e) => setData({ ...data, phone_no: e.target.value })}
            placeholder="Enter phone number"
            required
            className="
              w-full
              rounded-md
              border
              border-[var(--border)]
              bg-[var(--background)]
              px-3
              py-2
              text-[var(--foreground)]
              placeholder:text-[var(--foreground-secondary)]
              focus:border-[var(--primary)]
              focus:outline-none
              focus:ring-2
              focus:ring-[var(--primary-light)]
            "
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Email
          </label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
            placeholder="Enter email address"
            className="
              w-full
              rounded-md
              border
              border-[var(--border)]
              bg-[var(--background)]
              px-3
              py-2
              text-[var(--foreground)]
              placeholder:text-[var(--foreground-secondary)]
              focus:border-[var(--primary)]
              focus:outline-none
              focus:ring-2
              focus:ring-[var(--primary-light)]
            "
          />
        </div>

        {/* Address */}
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Address
          </label>
          <input
            type="text"
            value={data.address}
            onChange={(e) => setData({ ...data, address: e.target.value })}
            placeholder="Enter address"
            className="
              w-full
              rounded-md
              border
              border-[var(--border)]
              bg-[var(--background)]
              px-3
              py-2
              text-[var(--foreground)]
              placeholder:text-[var(--foreground-secondary)]
              focus:border-[var(--primary)]
              focus:outline-none
              focus:ring-2
              focus:ring-[var(--primary-light)]
            "
          />
        </div>

        {/* Age */}
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Age
          </label>
          <input
            type="number"
            value={data.age}
            onChange={(e) => setData({ ...data, age: e.target.value })}
            min="0"
            max="150"
            placeholder="Enter age"
            className="
              w-full
              rounded-md
              border
              border-[var(--border)]
              bg-[var(--background)]
              px-3
              py-2
              text-[var(--foreground)]
              placeholder:text-[var(--foreground-secondary)]
              focus:border-[var(--primary)]
              focus:outline-none
              focus:ring-2
              focus:ring-[var(--primary-light)]
            "
          />
        </div>

        {/* Photo URL */}
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Photo URL
          </label>
          <input
            type="url"
            value={data.photo_url}
            onChange={(e) => setData({ ...data, photo_url: e.target.value })}
            placeholder="Enter photo URL"
            className="
              w-full
              rounded-md
              border
              border-[var(--border)]
              bg-[var(--background)]
              px-3
              py-2
              text-[var(--foreground)]
              placeholder:text-[var(--foreground-secondary)]
              focus:border-[var(--primary)]
              focus:outline-none
              focus:ring-2
              focus:ring-[var(--primary-light)]
            "
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="
            w-full
            rounded-md
            bg-[var(--primary)]
            py-2.5
            font-semibold
            text-white
            transition
            hover:bg-[var(--primary-dark)]
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >
          {loading ? "Creating..." : "Create Contact"}
        </button>

        {/* Messages */}
        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-700">
            {success}
          </div>
        )}
      </div>
    </form>
  );
}
