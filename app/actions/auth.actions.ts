"use server";

import bcrypt from "bcryptjs";
import { User } from "@/app/models/User";
import { connectDB } from "@/app/lib/db";
import { setAuthCookie, clearAuthCookie } from "@/app/lib/auth";

/* ================= REGISTER ================= */
export async function registerUser(
    name: string,
    email: string,
    password: string,
    phone_no: string,
    age?: number,
    photo_url?: string
) {
    await connectDB();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return { error: "Email already exists" };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        phone_no,
        role: "member",
        age,
        photo_url
    });

    await setAuthCookie({
        id: user._id.toString(),
        role: user.role,
    });

    return { success: true };
}

/* ================= LOGIN ================= */
export async function loginUser(email: string, password: string) {
    await connectDB();

    const user = await User.findOne({ email }).select("+password");
    if (!user) return { error: "Invalid credentials" };

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return { error: "Invalid credentials" };

    await setAuthCookie({
        id: user._id.toString(),
        role: user.role,
    });

    return { success: true };
}

/* ================= LOGOUT ================= */
export async function logoutUser() {
    await clearAuthCookie();
    return { success: true };
}
