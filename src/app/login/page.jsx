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

  const handleGoogleSignIn = async () => {
    const data = await authClient.signIn.social({
      provider: "google",
    });
  };

  return (
    <main className="min-h-screen bg-base-200 flex flex-col items-center justify-center px-4 py-10">
     
      <div className="flex items-center gap-2.5 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4F39F6] to-indigo-400 flex items-center justify-center text-white font-bold shadow-md">
          UG
        </div>
        <span className="font-extrabold text-xl tracking-tight text-base-content">
          unity-grid
        </span>
      </div>

     
      <div className="w-full max-w-md bg-base-100 border border-base-300 rounded-2xl shadow-lg p-6 sm:p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-base-content">Welcome back</h1>
          <p className="text-sm text-base-content/70 mt-1">
            Sign in to your account to continue.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
         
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

 

          <button
            type="submit"
            disabled={loading}
            className="btn w-full mt-2 bg-[#4F39F6] hover:bg-[#4F39F6]/90 disabled:opacity-60 text-white border-none rounded-xl text-sm font-semibold shadow-sm transition-all"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

 
        <div className="relative my-5 flex items-center justify-center">
          <div className="border-t border-base-300 w-full" />
          <span className="px-3 text-xs text-base-content/50 bg-base-100 uppercase tracking-wider">
            or
          </span>
          <div className="border-t border-base-300 w-full" />
        </div>

      
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full h-11 px-4 rounded-xl border border-base-300 bg-base-100 hover:bg-base-200/70 active:scale-[0.99] text-base-content text-sm font-semibold flex items-center justify-center gap-2.5 shadow-sm transition-all duration-200 cursor-pointer"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.97z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <p className="mt-6 text-center text-xs text-base-content/70">
          Don&apos;t have an account?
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
