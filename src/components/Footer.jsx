import React from "react";
import Link from "next/link";

const Footer = () => {
//   const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F39F6] text-sm font-bold text-white">
                UG
              </span>
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                Unity Grid
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Community-driven social initiatives, volunteering, and local
              events—organize, join, and manage everything in one place.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#4F39F6] dark:text-indigo-400">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="transition hover:text-slate-900 dark:hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="transition hover:text-slate-900 dark:hover:text-white"
                >
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link
                  href="/create-event"
                  className="transition hover:text-slate-900 dark:hover:text-white"
                >
                  Create Event
                </Link>
              </li>
            </ul>
          </div>

          {/* My Space */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#4F39F6] dark:text-indigo-400">
              My Space
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/joined-events"
                  className="transition hover:text-slate-900 dark:hover:text-white"
                >
                  Joined Events
                </Link>
              </li>
              <li>
                <Link
                  href="/manage-events"
                  className="transition hover:text-slate-900 dark:hover:text-white"
                >
                  Manage Events
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="transition hover:text-slate-900 dark:hover:text-white"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#4F39F6] dark:text-indigo-400">
              Community
            </h3>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Built for local impact and collaborative volunteering.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#4F39F6]/30 bg-[#4F39F6]/10 px-3 py-1 text-xs text-[#4F39F6] dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
                Volunteering
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                Events
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 sm:flex-row">
          <p>© 2026 Unity Grid. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="transition hover:text-slate-900 dark:hover:text-slate-300"
            >
              Browse
            </Link>
            <Link
              href="/manage-events"
              className="transition hover:text-slate-900 dark:hover:text-slate-300"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
