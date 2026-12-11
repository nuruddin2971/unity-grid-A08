"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { usePathname } from "next/navigation";
import CreateEventPage from "@/app/create-event/page";
import ManageEventsPage from "@/app/manage-events/page";
import JoinedEventsPage from "@/app/joined-events/page";

const UserInfo = () => {
  const pathname = usePathname;

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleSignout = async () => {
    const { error } = await authClient.signOut();
    if (error) {
      toast.error("Failed to Logout!");
      return;
    }
    toast.success("Successfully Logout!");
  };

  return (
    <>
      {/* Center Navigation Links */}
      <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
        <Link
          href="/"
          className={`text-sm font-semibold transition-colors ${
            pathname === "/"
              ? "text-[#4F39F6]"
              : "text-white hover:text-[#4F39F6]"
          }`}
        >
          Home
        </Link>

        <Link
          href="/upcoming-events"
          className={`text-sm font-semibold transition-colors ${
            pathname === "/upcoming-events"
              ? "text-[#4F39F6]"
              : "text-white hover:text-[#4F39F6]"
          }`}
        >
          Upcoming Events
        </Link>
      </nav>

      {/* Right Side: Logged In vs Logged Out */}
      {user ? (
        <div className="flex items-center gap-3">
          {/* Profile Picture with Hover Name & Dropdown Menu */}
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="group relative flex items-center cursor-pointer focus:outline-none"
            >
              {/* Hover Display Name Tooltip */}
              <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute -bottom-9 right-0 whitespace-nowrap rounded-lg bg-base-300 px-2.5 py-1 text-xs font-semibold text-base-content shadow-md z-50">
                {user?.name || "User"}
              </span>

              <div className="avatar">
                <div className="ring-[#4F39F6] ring-offset-base-100 w-10 h-10 rounded-full ring-2 ring-offset-2 overflow-hidden">
                  <Image
                    alt={user?.name || "User Avatar"}
                    src={user?.image || "/default-avatar.png"}
                    width={40}
                    height={40}
                    unoptimized
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>

            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 border border-base-300 rounded-xl z-50 mt-3 w-52 p-2 shadow-lg space-y-1"
            >
              <li className="px-3 py-1.5 text-xs font-bold text-base-content/60 border-b border-base-200 pointer-events-none">
                {user?.name}
              </li>
              <li>
                <Link
                  href="/create-event"
                  className="text-sm font-medium text-base-content hover:text-[#4F39F6]"
                >
                  <CreateEventPage></CreateEventPage>
                </Link>
              </li>
              <li>
                <Link
                  href="/manage-events"
                  className="text-sm font-medium text-base-content hover:text-[#4F39F6]"
                >
                  <ManageEventsPage></ManageEventsPage>
                </Link>
              </li>
              <li>
                <Link
                  href="/joined-events"
                  className="text-sm font-medium text-base-content hover:text-[#4F39F6]"
                >
                  <JoinedEventsPage></JoinedEventsPage>
                </Link>
              </li>
            </ul>
          </div>

          {/* Logout / Sign Out Button */}
          <button
            type="button"
            onClick={handleSignout}
            className="px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-base-300 bg-base-100 text-base-content hover:bg-error hover:text-white hover:border-error cursor-pointer transition-colors"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/login"
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer active:scale-[0.98] ${
              pathname === "/login"
                ? "bg-[#4F39F6] text-white border border-[#4F39F6] shadow-md"
                : "border border-[#4F39F6] text-white hover:bg-[#4F39F6] hover:text-white hover:shadow-md"
            }`}
          >
            Login
          </Link>

          <Link
            href="/signup"
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer active:scale-[0.98] ${
              pathname === "/signup"
                ? "bg-[#4F39F6] text-white border border-[#4F39F6] shadow-md"
                : "border border-[#4F39F6] text-white hover:bg-[#4F39F6] hover:text-white hover:shadow-md"
            }`}
          >
            Sign up
          </Link>
        </div>
      )}
    </>
  );
};

export default UserInfo;
