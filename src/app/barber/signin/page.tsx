"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Step = "phone" | "login" | "register";

export default function BarberSignIn() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("phone");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  // For display
  const [existingName, setExistingName] = useState<string | null>(null);

  const handleCheckPhone = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/check-phone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "Something went wrong");
        return;
      }

      if (data.exists) {
        setExistingName(data.name);
        setStep("login");      // Existing user → ask password
      } else {
        setStep("register");   // New user → ask name + password
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "Login failed");
        return;
      }

      // If already a barber, go dashboard; else go to shop registration
      if (data.isBarber) {
        router.push("/barber/dashboard");
      } else {
        router.push("/barber/register");
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, name, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "Registration failed");
        return;
      }

      // New account created or completed → now collect shop details
      router.push("/barber/register");
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold text-center mb-2">Welcome Barber 👋</h2>
        <p className="text-center text-gray-500 mb-6">
          {step === "phone" && "Enter your phone number to continue"}
          {step === "login" && `Hi ${existingName || ""}! Enter your password`}
          {step === "register" && "Create your account"}
        </p>

        {error && (
          <div className="mb-4 rounded bg-red-50 text-red-700 p-2 text-sm">
            {error}
          </div>
        )}

        {/* Step 1: Phone */}
        {step === "phone" && (
          <form onSubmit={handleCheckPhone} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number"
                required
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white rounded-lg py-2 disabled:opacity-60"
            >
              {loading ? "Checking..." : "Continue"}
            </button>
          </form>
        )}

        {/* Step 2A: Existing user → Password */}
        {step === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">+91 {phone}</div>
              <button
                type="button"
                className="text-sm underline"
                onClick={() => setStep("phone")}
              >
                Change phone
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white rounded-lg py-2 disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        )}

        {/* Step 2B: New user → Name + Password */}
        {step === "register" && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">+91 {phone}</div>
              <button
                type="button"
                className="text-sm underline"
                onClick={() => setStep("phone")}
              >
                Change phone
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Set Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                required
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white rounded-lg py-2 disabled:opacity-60"
            >
              {loading ? "Creating..." : "Create Account"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
