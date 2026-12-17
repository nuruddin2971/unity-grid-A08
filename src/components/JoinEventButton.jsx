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

      router.refresh(); // members list আপডেট হবে
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="shrink-0 flex flex-col items-end gap-1">
      <button
        onClick={handleJoin}
        disabled={loading || isJoined}
        className="btn px-6 h-11 rounded-xl bg-[#4F39F6] hover:bg-[#4F39F6]/90 text-white border-none font-semibold text-sm inline-flex items-center justify-center disabled:opacity-60"
      >
        {isJoined ? "Joined" : loading ? "Joining..." : "Join Event Now"}
      </button>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
