"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const SignUpPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const { name, email, password, image } = Object.fromEntries(
      formData.entries(),
    );

    if (!name?.trim()) {
      toast.error("Name is required!");
      return;
    }

    if (!email?.trim()) {
      toast.error("Email is required!");
      return;
    }

    if (!image?.trim()) {
      toast.error("Image URL is required!");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long!");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      toast.error("Password must contain at least one uppercase letter!");
      return;
    }

    if (!/[a-z]/.test(password)) {
      toast.error("Password must contain at least one lowercase letter!");
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
        image,
        callbackURL: "/login",
      });

      if (error) {
        toast.error("Something went error!");
        return;
      }

      if (data) {
        toast.success("Sign Up successfull!");
        router.push("/login");
        router.refresh();
      }
    } catch (error) {
      toast.error("Something went error!");
      console.error("Sign up error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-slate-50 px-4 py-8 text-slate-900 transition-colors sm:px-6 lg:px-8 dark:bg-slate-950 dark:text-slate-100">
      {/* Brand Header (Matches Navbar & Login Logo Style) */}
      <Link href="/" className="group mb-5 flex items-center gap-2.5 sm:mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[#4F39F6] to-indigo-400 font-bold text-white shadow-md">
          UG
        </div>
        <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          unity-grid
        </span>
      </Link>

      {/* Responsive Card Container */}
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:max-w-md sm:p-8 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mb-5 text-center sm:mb-6">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Create an account
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
            Enter your details below to get started.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="space-y-3.5 sm:space-y-4"
        >
          {/* Name */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-800 dark:text-slate-200">
              Name
            </label>
            <input
              name="name"
              type="text"
              placeholder="Full name"
              required
              className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#4F39F6] focus:ring-2 focus:ring-[#4F39F6]/20 sm:h-11 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-800 dark:text-slate-200">
              Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="name@example.com"
              required
              className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#4F39F6] focus:ring-2 focus:ring-[#4F39F6]/20 sm:h-11 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-800 dark:text-slate-200">
              Image URL
            </label>
            <input
              name="image"
              type="url"
              placeholder="https://example.com/avatar.png"
              required
              className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#4F39F6] focus:ring-2 focus:ring-[#4F39F6]/20 sm:h-11 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-800 dark:text-slate-200">
              Password
            </label>
            <input
              name="password"
              type="password"
              placeholder="Create a password"
              required
              className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#4F39F6] focus:ring-2 focus:ring-[#4F39F6]/20 sm:h-11 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-xl bg-[#4F39F6] px-6 text-sm font-semibold text-white shadow-lg shadow-[#4F39F6]/25 transition-all hover:bg-[#4F39F6]/90 disabled:cursor-not-allowed disabled:opacity-60 sm:h-11"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-600 sm:mt-6 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#4F39F6] hover:underline dark:text-indigo-400"
          >
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
};

export default SignUpPage;
