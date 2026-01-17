"use server";

import { connectDB } from "@/app/lib/db";
import { getAuthUser } from "@/app/lib/auth";
import { User } from "@/app/models/User";
import { Contact } from "@/app/models/Contact";
import { revalidatePath } from "next/cache";

/* ================= ADMIN GUARD ================= */
async function requireAdmin() {
  const user = await getAuthUser();

  if (!user || user.role !== "admin") {
    throw new Error("Unauthorized");
  }

  return user;
}

/* ================= GET ALL USERS ================= */
export async function getAllUsers() {
  await connectDB();
  await requireAdmin();

  return await User.find()
    .select("-password")
    .sort({ createdAt: -1 });
}

/* ================= GET USER BY ID ================= */
export async function getUserById(id: string) {
  await connectDB();
  await requireAdmin();

  return await User.findById(id).select("-password");
}

/* ================= GET USER'S CONTACTS ================= */
export async function getUsersContact(userId: string) {
  await connectDB();
  await requireAdmin();

  return await Contact.find({ userId }).sort({ createdAt: -1 });
}

/* ================= UPDATE USER (ADMIN) ================= */
export async function adminUpdateUser(
  userId: string,
  data: Partial<{
    name: string;
    email: string;
    role: "admin" | "member";
    isActive: boolean;
  }>
) {
  await connectDB();
  await requireAdmin();

  await User.findByIdAndUpdate(userId, data);

  revalidatePath("/admin/members");
  revalidatePath(`/admin/members/${userId}`);

  return { success: true };
}

/* ================= DEACTIVATE USER ================= */
export async function deactivateUser(userId: string) {
  await connectDB();
  await requireAdmin();

  await User.findByIdAndUpdate(userId, { isActive: false });

  revalidatePath("/admin/members");
  revalidatePath(`/admin/members/${userId}`);

  return { success: true };
}

/* ================= DELETE USER (ADMIN) ================= */
export async function adminDeleteUser(userId: string) {
  await connectDB();
  await requireAdmin();

  // delete all contacts first
  await Contact.deleteMany({ userId });

  // delete user
  await User.findByIdAndDelete(userId);

  revalidatePath("/admin/members");

  return { success: true };
}

/* ================= UPDATE CONTACT (ADMIN) ================= */
export async function adminUpdateContact(
  contactId: string,
  data: Partial<{
    name: string;
    phone_no: string;
    email: string;
    address: string;
  }>
) {
  await connectDB();
  await requireAdmin();

  const updated = await Contact.findByIdAndUpdate(contactId, data, {
    new: true,
  });

  if (!updated) {
    return { error: "Contact not found" };
  }

  revalidatePath("/admin");

  return { success: true };
}

/* ================= DELETE CONTACT (ADMIN) ================= */
export async function adminDeleteContact(contactId: string) {
  await connectDB();
  await requireAdmin();

  await Contact.findByIdAndDelete(contactId);

  revalidatePath("/admin");

  return { success: true };
}

/* ================= SYSTEM STATS ================= */
export async function getSystemStats() {
  await connectDB();
  await requireAdmin();

  const [totalUsers, totalContacts, admins, members] =
    await Promise.all([
      User.countDocuments(),
      Contact.countDocuments(),
      User.countDocuments({ role: "admin" }),
      User.countDocuments({ role: "member" }),
    ]);

  return {
    totalUsers,
    totalContacts,
    admins,
    members,
  };
}
