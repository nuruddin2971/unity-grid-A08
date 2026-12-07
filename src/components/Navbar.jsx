import React from "react";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-base-100/80 backdrop-blur-md border-b border-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* App Logo & Name */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4F39F6] to-indigo-400 flex items-center justify-center text-white font-bold shadow-md">
              UG
            </div>
            <span className="font-extrabold text-xl tracking-tight text-base-content">
              unity-grid
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-semibold text-[#4F39F6]">
              Home
            </Link>
            <Link
              href="/upcoming-events"
              className="text-sm font-medium text-base-content/80 hover:text-[#4F39F6] transition-colors"
            >
              Upcoming Events
            </Link>
          </nav>

          {/* Right Side: Logged Out & Logged In Design Elements */}
          <div className="flex items-center gap-4">
           
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium rounded-lg text-white bg-[#4F39F6] hover:bg-[#4F39F6]/90 shadow-sm transition-all"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 text-sm font-medium rounded-lg text-white bg-[#4F39F6] hover:bg-[#4F39F6]/90 shadow-sm transition-all"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
