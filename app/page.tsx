import { connectDB } from "@/app/lib/db";
export default async function Home() {
  await connectDB();
  return (
   <div>
    <h1>Welcome to the Home Page</h1>
   </div>
  );
}
