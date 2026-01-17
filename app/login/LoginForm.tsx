"use client"
//SSG
import { useState } from "react";
import { loginUser } from "@/app/actions/auth.actions";
import { useRouter } from "next/navigation";

export default function LoginForm() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Please fill in all fields");
            return;
        }
        const res = await loginUser(email, password);

        if (res.error) {
            setError(res.error);
            return;
        }
        router.push('/');

    };
    return (
        <form onSubmit={handleSubmit} className="w-96 p-6 border rounded">
            <h1 className="text-xl font-bold mb-4">Login</h1>

            {error && <p className="text-red-500">{error}</p>}

            <input
                type="email"
                placeholder="Email"
                className="w-full mb-3 p-2 border"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                className="w-full mb-3 p-2 border"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button className="w-full bg-black text-white p-2">
                Login
            </button>
        </form>
    )
}