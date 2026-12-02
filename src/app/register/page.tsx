
"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setErrorMessage("");
    setIsSuccess(false);
    setIsLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (error) {
        setErrorMessage(error.message ?? "Something went wrong. Please try again.");
        return;
      }

      setIsSuccess(true);
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-5 py-12 text-black font-sans">
      <div className="w-full max-w-[320px]">
        {/* Logo */}
        <Link href="/" className="mb-9 flex items-center justify-center">
          <span className="text-3xl font-normal tracking-[0.01em]">
            StudyMate.
          </span>
        </Link>

        {/* Error message */}
        {errorMessage && (
          <div className="mb-4 rounded-lg bg-neutral-100 p-3 text-xs font-normal text-black">
            {errorMessage}
          </div>
        )}

        {/* Success message */}
        {isSuccess && (
          <div className="mb-4 rounded-lg bg-neutral-100 p-3 text-xs font-normal text-black">
            Registration successful! Your account has been created.
          </div>
        )}

        {/* Registration form */}
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-normal"
            >
              Full name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Your name"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-transparent bg-neutral-100 px-3 py-1 text-sm font-normal outline-none transition placeholder:text-neutral-400 focus:border-black"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-normal"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-transparent bg-neutral-100 px-3 py-1 text-sm font-normal outline-none transition placeholder:text-neutral-400 focus:border-black"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-normal"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Create a password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-transparent bg-neutral-100 px-3 py-1.5 text-sm font-normal outline-none transition placeholder:text-neutral-400 focus:border-black"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-black px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
             >
            {isLoading ? "Creating account..." : "Continue"}
           </button>
        </form>

        {/* Sign in link */}
        <p className="mt-6 text-center text-xs font-normal text-neutral-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-normal text-neutral-500 transition-colors hover:text-black"
          >
            Sign in
          </Link>
        </p>

      </div>
    </main>
  );
}
