import Link from "next/link";
import React from "react";

const UserInfo = () => {
  return (
    <>
      {/* Center Navigation Links (একদম মাঝখানে রাখার জন্য absolute ব্যবহার করা হয়েছে) */}
      <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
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
    </>
  );
};

export default UserInfo;