"use server";

import { Contact } from "@/app/models/Contact";
import { connectDB } from "@/app/lib/db";
import { getAuthUser } from "@/app/lib/auth";
import { revalidatePath } from "next/cache";

/* ================= TYPES ================= */

interface CreateContactData {
  name: string;
  phone_no: string;
  email?: string;
  address?: string;
  age?: number;
  photo_url?: string;
}

interface UpdateContactData {
  name?: string;
  phone_no?: string;
  email?: string;
  address?: string;
  age?: number;
  photo_url?: string;
}

interface ActionResponse<T = null> {
  success?: boolean;
  error?: string;
  data?: T;
}

/* ================= SERIALIZER ================= */
/**
 * Converts MongoDB objects (ObjectId, Date)
 * into plain JSON-safe values for Client Components
 */
function serializeContact(contact: any) {
  if (!contact) return null;

  return {
    ...contact,
    _id: contact._id.toString(),
    userId: contact.userId?.toString(),
    createdAt: contact.createdAt?.toISOString(),
    updatedAt: contact.updatedAt?.toISOString(),
  };
}

/* ================= CREATE ================= */
export async function createContact(
  data: CreateContactData
): Promise<ActionResponse> {
  try {
    await connectDB();

    const user = await getAuthUser();
    if (!user) {
      return { error: "Unauthorized - Please log in" };
    }

    if (!data.name?.trim() || !data.phone_no?.trim()) {
      return { error: "Name and phone number are required" };
    }

    await Contact.create({
      ...data,
      userId: user.id,
    });

    revalidatePath("/member/contacts");
    return { success: true };
  } catch (err: any) {
    console.error("Create contact error:", err);
    return { error: err.message || "Failed to create contact" };
  }
}

/* ================= GET MY CONTACTS ================= */
export async function getMyContacts(): Promise<any[]> {
  try {
    await connectDB();

    const user = await getAuthUser();
    if (!user) return [];

    const contacts = await Contact.find({ userId: user.id })
      .sort({ createdAt: -1 })
      .lean();

    return contacts.map(serializeContact);
  } catch (err: any) {
    console.error("Get contacts error:", err);
    return [];
  }
}

/* ================= GET BY ID ================= */
export async function getContactById(id: string): Promise<any | null> {
  try {
    await connectDB();

    const user = await getAuthUser();
    if (!user) return null;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return null;
    }

    const contact = await Contact.findOne({
      _id: id,
      userId: user.id,
    }).lean();

    return serializeContact(contact);
  } catch (err: any) {
    console.error("Get contact by ID error:", err);
    return null;
  }
}

/* ================= UPDATE ================= */
export async function updateContact(
  id: string,
  data: UpdateContactData
): Promise<ActionResponse> {
  try {
    await connectDB();

    const user = await getAuthUser();
    if (!user) {
      return { error: "Unauthorized - Please log in" };
    }

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return { error: "Invalid contact ID" };
    }

    if (data.name !== undefined && !data.name.trim()) {
      return { error: "Name cannot be empty" };
    }

    if (data.phone_no !== undefined && !data.phone_no.trim()) {
      return { error: "Phone number cannot be empty" };
    }

    const updated = await Contact.findOneAndUpdate(
      { _id: id, userId: user.id },
      { $set: data },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return { error: "Contact not found or unauthorized" };
    }

    revalidatePath("/member/contacts");
    revalidatePath(`/member/contacts/${id}`);

    return { success: true };
  } catch (err: any) {
    console.error("Update contact error:", err);
    return { error: err.message || "Failed to update contact" };
  }
}

/* ================= DELETE ================= */
export async function deleteContact(id: string): Promise<ActionResponse> {
  try {
    await connectDB();

    const user = await getAuthUser();
    if (!user) {
      return { error: "Unauthorized - Please log in" };
    }

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return { error: "Invalid contact ID" };
    }

    const deleted = await Contact.findOneAndDelete({
      _id: id,
      userId: user.id,
    });

    if (!deleted) {
      return { error: "Contact not found or unauthorized" };
    }

    revalidatePath("/member/contacts");
    return { success: true };
  } catch (err: any) {
    console.error("Delete contact error:", err);
    return { error: err.message || "Failed to delete contact" };
  }
}
