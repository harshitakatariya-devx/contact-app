"use client"
import { logoutUser } from "@/app/actions/auth.actions";
import { useRouter } from "next/navigation";

export default function Logout(){
    const router = useRouter();

    async function handleLogout(){
        await logoutUser();
        router.push('/login');
    }

    return (
        <button onClick={handleLogout} className="
             inline-block
              rounded-md
              bg-[var(--primary)]
              cursor-pointer
              px-4
              py-2
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-[var(--primary-dark)]

        ">
            Logout
        </button>
    )
}