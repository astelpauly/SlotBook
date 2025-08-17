"use client"; // ✅ Needed because we’re using hooks in a client component
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-xl font-bold">Chettaa Aal indo!</h1>

        {/* Right Options */}
        <div className="flex gap-4">
          <button className="text-gray-600 hover:text-black">English</button>

          {/* ✅ Redirects to /barber/signin */}
          <button
            onClick={() => router.push("/barber/signin")}
            className="text-gray-600 hover:text-black"
          >
            Become a Barber
          </button>

          <button className="text-gray-600 hover:text-black">Sign Up</button>
        </div>
      </div>
    </header>
  );
}
