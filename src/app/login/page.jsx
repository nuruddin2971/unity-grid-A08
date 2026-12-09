"use client";

import React, { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const { email, password } = Object.fromEntries(formData.entries());

    try {
      setLoading(true);

      const { data, error } = await authClient.signIn.email({
        email,
        password,
        callbackURL: "/",
      });

      if (error) {
        toast.error("Invalid email or password!");
        return;
      }

      if (data) {
        toast.success("Login successful!");
        router.push("/");
        router.refresh();
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      // console.error("Log in error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-base-200 flex flex-col items-center justify-center px-4 py-10">
      {/* Brand Header */}
      <div className="flex items-center gap-2.5 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4F39F6] to-indigo-400 flex items-center justify-center text-white font-bold shadow-md">
          UG
        </div>
        <span className="font-extrabold text-xl tracking-tight text-base-content">
          unity-grid
        </span>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-base-100 border border-base-300 rounded-2xl shadow-lg p-6 sm:p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-base-content">Welcome back</h1>
          <p className="text-sm text-base-content/70 mt-1">
            Sign in to your account to continue.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {/* Email */}
          <div className="form-control">
            <label className="label py-1">
              <span className="label-text text-xs font-semibold text-base-content">
                Email
              </span>
            </label>
            <input
              name="email"
              type="email"
              placeholder="name@example.com"
              required
              className="input input-bordered w-full bg-base-100 border-base-300 text-sm text-base-content placeholder:text-base-content/40 focus:outline-none focus:border-[#4F39F6] focus:ring-2 focus:ring-[#4F39F6]/20"
            />
          </div>

          {/* Password */}
          <div className="form-control">
            <label className="label py-1">
              <span className="label-text text-xs font-semibold text-base-content">
                Password
              </span>
            </label>
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              required
              className="input input-bordered w-full bg-base-100 border-base-300 text-sm text-base-content placeholder:text-base-content/40 focus:outline-none focus:border-[#4F39F6] focus:ring-2 focus:ring-[#4F39F6]/20"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn w-full mt-2 bg-[#4F39F6] hover:bg-[#4F39F6]/90 disabled:opacity-60 text-white border-none rounded-xl text-sm font-semibold shadow-sm transition-all"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-base-content/70">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-semibold text-[#4F39F6] hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
