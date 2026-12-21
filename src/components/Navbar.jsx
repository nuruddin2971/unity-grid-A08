import React from "react";
import Link from "next/link";
import UserInfo from "./UserInfo";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 text-slate-800 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-950/90 dark:text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between gap-4">
          {/* App Logo & Name */}
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[#4F39F6] to-indigo-400 font-bold text-white shadow-md">
              UG
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              unity-grid
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <UserInfo />
          </div>
        </div>
      </div>
    </header>
  );
}
