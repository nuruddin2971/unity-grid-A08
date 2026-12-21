"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export default function JoinEventButton({ eventId, userEmail, isJoined }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleJoin = async () => {
    if (!userEmail) {
      router.push("/login");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/events/${eventId}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: userEmail }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.message || "Failed to join event");
      }

      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex shrink-0 flex-col items-end gap-1.5">
      <button
        type="button"
        onClick={handleJoin}
        disabled={loading || isJoined}
        className={`inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F39F6] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950 cursor-pointer disabled:cursor-not-allowed ${
          isJoined
            ? "border border-emerald-500/30 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
            : "bg-[#4F39F6] text-white hover:bg-[#4F39F6]/90 disabled:opacity-60 disabled:hover:bg-[#4F39F6]"
        }`}
      >
        {isJoined ? "Joined" : loading ? "Joining..." : "Join Event Now"}
      </button>
      {error && (
        <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}
