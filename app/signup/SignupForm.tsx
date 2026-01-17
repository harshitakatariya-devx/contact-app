//SSG
'use client';

import { useRouter} from "next/navigation";
import { useState } from "react";
import { registerUser } from "@/app/actions/auth.actions";


export default function SignupForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phoneNo, setPhoneNo] = useState("");
    const [age, setAge] = useState<number | "">("");
    const [photoUrl, setPhotoUrl] = useState("");
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    async function handleSubmit(e: React.FormEvent){
        e.preventDefault();
        setError("");
        
        if (!name || !email || !password || !phoneNo) {
            setError("Please fill in all required fields");
            return;
        }
        const res = await registerUser(
            name,
            email,
            password,
            phoneNo,
            age === "" ? undefined : age,
            photoUrl === "" ? undefined : photoUrl
        );

        if (res.error){
            setError(res.error);
            return;
        }

        router.push('/');
    }
    return (
        <form onSubmit={handleSubmit} className="w-96 p-6 border rounded">
            <h1 className="text-xl font-bold mb-4">Sign Up</h1>

            {error && <p className="text-red-500">{error}</p>}

            <input
                type="text"
                placeholder="Name"
                className="w-full mb-3 p-2 border"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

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

            <input
                type="text"
                placeholder="Phone Number"
                className="w-full mb-3 p-2 border"
                value={phoneNo}
                onChange={(e) => setPhoneNo(e.target.value)}
            />
            <input
                type="number"
                placeholder="Age (optional)"
                className="w-full mb-3 p-2 border"
                value={age}
                onChange={(e) => setAge(e.target.value === "" ? "" : Number(e.target.value))}
            />
            <input
                type="text"
                placeholder="Photo URL (optional)"
                className="w-full mb-3 p-2 border"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value === "" ? "" : e.target.value)}
            />

            <button className="w-full bg-black text-white p-2">
                Sign Up
            </button>
        </form>
    );
}