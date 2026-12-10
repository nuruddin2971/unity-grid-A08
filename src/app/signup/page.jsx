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
    <main className="min-h-screen w-full bg-base-200 flex flex-col items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      {/* Brand Header */}
      <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#4F39F6] to-indigo-400 flex items-center justify-center text-white font-bold text-sm sm:text-base shadow-md">
          UG
        </div>
        <span className="font-extrabold text-lg sm:text-xl tracking-tight text-base-content">
          unity-grid
        </span>
      </div>

      {/* Responsive Card Container */}
      <div className="w-full max-w-sm sm:max-w-md bg-base-100 border border-base-300 rounded-2xl shadow-lg p-5 sm:p-8">
        <div className="mb-5 sm:mb-6 text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-base-content">
            Create an account
          </h1>
          <p className="text-xs sm:text-sm text-base-content/70 mt-1">
            Enter your details below to get started.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="space-y-3.5 sm:space-y-4"
        >
          {/* Name */}
          <div className="form-control">
            <label className="label py-1">
              <span className="label-text text-xs font-semibold text-base-content">
                Name
              </span>
            </label>
            <input
              name="name"
              type="text"
              placeholder="Full name"
              required
              className="input input-bordered w-full h-10 sm:h-11 bg-base-100 border-base-300 text-sm text-base-content placeholder:text-base-content/40 focus:outline-none focus:border-[#4F39F6] focus:ring-2 focus:ring-[#4F39F6]/20"
            />
          </div>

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
              className="input input-bordered w-full h-10 sm:h-11 bg-base-100 border-base-300 text-sm text-base-content placeholder:text-base-content/40 focus:outline-none focus:border-[#4F39F6] focus:ring-2 focus:ring-[#4F39F6]/20"
            />
          </div>

          {/* Image URL */}
          <div className="form-control">
            <label className="label py-1">
              <span className="label-text text-xs font-semibold text-base-content">
                Image URL
              </span>
            </label>
            <input
              name="image"
              type="url"
              placeholder="https://example.com/avatar.png"
              required
              className="input input-bordered w-full h-10 sm:h-11 bg-base-100 border-base-300 text-sm text-base-content placeholder:text-base-content/40 focus:outline-none focus:border-[#4F39F6] focus:ring-2 focus:ring-[#4F39F6]/20"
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
              placeholder="Create a password"
              required
              className="input input-bordered w-full h-10 sm:h-11 bg-base-100 border-base-300 text-sm text-base-content placeholder:text-base-content/40 focus:outline-none focus:border-[#4F39F6] focus:ring-2 focus:ring-[#4F39F6]/20"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="btn w-full h-10 sm:h-11 mt-2 bg-[#4F39F6] hover:bg-[#4F39F6]/90 disabled:opacity-60 text-white border-none rounded-xl text-sm font-semibold shadow-sm transition-all"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-5 sm:mt-6 text-center text-xs text-base-content/70">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#4F39F6] hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
};

export default SignUpPage;
