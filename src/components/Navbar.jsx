import React from "react";
import Link from "next/link";
import Image from "next/image";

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
            {/* Logged Out Button Design */}
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium rounded-lg text-white bg-[#4F39F6] hover:bg-[#4F39F6]/90 shadow-sm transition-all"
            >
              Login
            </Link>

            {/* Logged In Avatar + Hover Tooltip + Dropdown Design */}
            <div className="dropdown dropdown-end">
              {/* Profile Picture & Hover Display Name */}
              <div
                tabIndex={0}
                role="button"
                className="relative group flex items-center cursor-pointer"
              >
                <div className="avatar ring-2 ring-[#4F39F6]/60 ring-offset-2 ring-offset-base-100 rounded-full">
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                      alt="User Avatar"
                      width={50}
                      height={50}
                    />
                  </div>
                </div>

                {/* Hover Display Name */}
                <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-neutral text-neutral-content text-xs font-medium rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md">
                  User Display Name
                </span>
              </div>

              {/* Dropdown Menu Design */}
              <ul
                tabIndex={0}
                className="dropdown-content z-[1] menu p-2 shadow-xl bg-base-100 border border-base-200 rounded-box w-52 mt-3 text-sm"
              >
                <li>
                  <Link href="/create-event" className="hover:text-[#4F39F6]">
                    Create Event
                  </Link>
                </li>
                <li>
                  <Link href="/manage-events" className="hover:text-[#4F39F6]">
                    Manage Events
                  </Link>
                </li>
                <li>
                  <Link href="/joined-events" className="hover:text-[#4F39F6]">
                    Joined Events
                  </Link>
                </li>
              </ul>
            </div>

            {/* Logout Button Design */}
            <button className="hidden md:inline-flex px-3.5 py-1.5 text-sm font-medium rounded-lg border border-error/40 text-error hover:bg-error hover:text-white transition-colors">
              Logout
            </button>

            {/* Mobile Menu Dropdown Design */}
            <div className="dropdown dropdown-end md:hidden">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h7"
                  />
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 border border-base-200"
              >
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/upcoming-events">Upcoming Events</Link>
                </li>
                <li>
                  <Link href="/login">Login</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
