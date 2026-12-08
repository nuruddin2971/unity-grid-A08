import React from "react";
import Link from "next/link";
import UserInfo from "./UserInfo";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-base-100/80 backdrop-blur-md border-b border-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* relative যোগ করা হয়েছে যাতে nav একদম মাঝখানে বসতে পারে */}
        <div className="relative flex items-center justify-between h-16">
          {/* App Logo & Name */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4F39F6] to-indigo-400 flex items-center justify-center text-white font-bold shadow-md">
              UG
            </div>
            <span className="font-extrabold text-xl tracking-tight text-base-content">
              unity-grid
            </span>
          </Link>

          <UserInfo />
        </div>
      </div>
    </header>
  );
}