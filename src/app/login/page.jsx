"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const LoginPage = () => {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const { email, password } = Object.fromEntries(formData.entries());

    try {
      setLoading(true);

      const { data, error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        toast.error(error.message || "Invalid email or password!");
        return;
      }

      if (data) {
        toast.success("Login successful!");
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch (err) {
      toast.error("Google login failed.");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-base-content mb-1">
          Welcome Back
        </h1>
        <p className="text-xs sm:text-sm text-base-content/70">
          Log in to your unity-grid account.
        </p>
      </div>

      <div className="w-full max-w-md bg-base-100 rounded-2xl border border-base-300 p-6 sm:p-8 shadow-sm">
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          {/* 1. Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-base-content">Email</label>
            <input
              name="email"
              type="email"
              required
              className="w-full px-3.5 py-2.5 rounded-lg border border-base-300 bg-base-100 text-sm text-base-content focus:outline-none focus:ring-2 focus:ring-[#4F39F6]/25 focus:border-[#4F39F6] placeholder:text-base-content/40"
              placeholder="you@example.com"
            />
          </div>

          {/* 2. Password */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-base-content">
              Password
            </label>
            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                required
                className="w-full px-3.5 py-2.5 pr-16 rounded-lg border border-base-300 bg-base-100 text-sm text-base-content focus:outline-none focus:ring-2 focus:ring-[#4F39F6]/25 focus:border-[#4F39F6] placeholder:text-base-content/40"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#4F39F6] hover:underline"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-[#4F39F6] hover:bg-[#4F39F6]/90 disabled:opacity-60 cursor-pointer text-white text-sm font-semibold py-2.5 rounded-lg shadow-sm transition-colors duration-150"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-base-300" />
          </div>
          <span className="relative bg-base-100 px-3 text-xs text-base-content/50 font-medium">
            OR
          </span>
        </div>

        {/* 3. Google Login */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-2 border border-base-300 bg-base-100 hover:bg-base-200 cursor-pointer py-2.5 px-3 rounded-lg text-xs font-semibold text-base-content transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* 4. Link to Register / Sign Up page */}
        <div className="mt-6 text-center text-xs text-base-content/70">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-bold text-[#4F39F6] hover:underline"
          >
            Register
          </Link>
        </div>
      </div>

      {/* Back to Home Link */}
      <Link
        href="/"
        className="mt-6 text-xs text-base-content/70 hover:text-[#4F39F6] transition-colors flex items-center gap-1"
      >
        ← Back to Home
      </Link>
    </div>
  );
};

export default LoginPage;