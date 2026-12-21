"use client";
import { authClient } from "@/lib/auth-client";
import React, { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const JoinedEventsPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const userEmail = session?.user?.email;
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (!userEmail) return;

    const loadJoinedEvents = async () => {
      try {
        const res = await fetch(`${API_URL}/joined-events/${userEmail}`);
        if (!res.ok) throw new Error("Server error");
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error("Failed to load joined events:", err);
      }
    };
    loadJoinedEvents();
  }, [userEmail]);

  if (isPending) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 px-6 py-4 text-sm text-slate-300 shadow-lg">
          Loading joined events...
        </div>
      </div>
    );
  }

  if (!userEmail) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-xl">
          <h2 className="text-xl font-semibold text-white">Login Required</h2>
          <p className="mt-2 text-sm text-slate-400">
            Please login first to view your joined events.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-slate-800 pb-5">
          <div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Joined Events
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Events joined by{" "}
              <span className="text-slate-200 font-medium">{userEmail}</span>.
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
            {events.length} {events.length === 1 ? "Event" : "Events"}
          </span>
        </div>

        {/* Empty State */}
        {events.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 p-12 text-center">
            <p className="text-base font-medium text-slate-300">
              You have not joined any events yet.
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Events you RSVP or join will show up here.
            </p>
          </div>
        )}

        {/* Events Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div
              key={event._id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 shadow-lg transition hover:border-indigo-500/50"
            >
              <div>
                {event.thumbnailUrl ? (
                  <div className="h-44 w-full overflow-hidden bg-slate-800">
                    <img
                      src={event.thumbnailUrl}
                      alt={event.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-32 w-full items-center justify-center bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-900 text-xs font-medium text-slate-500">
                    No Thumbnail
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md bg-indigo-500/15 px-2.5 py-0.5 text-xs font-medium text-indigo-300 border border-indigo-500/20">
                      {event.eventType}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300 border border-emerald-500/20">
                      Joined
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-white line-clamp-1">
                    {event.title}
                  </h3>

                  {event.description && (
                    <p className="mt-1.5 text-sm text-slate-400 line-clamp-2">
                      {event.description}
                    </p>
                  )}

                  <div className="mt-4 space-y-1.5 border-t border-slate-800 pt-3 text-xs text-slate-300">
                    <p className="truncate">
                      <span className="text-slate-500">Location:</span>{" "}
                      {event.location}
                    </p>
                    <p>
                      <span className="text-slate-500">Date:</span>{" "}
                      {new Date(event.eventDate).toLocaleString()}
                    </p>
                    <p className="truncate">
                      <span className="text-slate-500">Created by:</span>{" "}
                      {event.creatorEmail}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JoinedEventsPage;
