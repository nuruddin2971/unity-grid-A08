"use client";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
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
        setEvents(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load joined events:", err);
      }
    };
    loadJoinedEvents();
  }, [userEmail]);

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm text-slate-600 shadow-lg dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
          Loading joined events...
        </div>
      </div>
    );
  }

  if (!userEmail) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xl dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Login Required
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Please login first to view your joined events.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 transition-colors sm:px-6 sm:py-12 lg:px-8 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
          <div>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Joined Events
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Events joined by{" "}
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {userEmail}
              </span>
              .
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-[#4F39F6]/25 bg-[#4F39F6]/10 px-3.5 py-1 text-xs font-semibold text-[#4F39F6] dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
            {events.length} {events.length === 1 ? "Event" : "Events"}
          </span>
        </div>

        {/* Empty State */}
        {events.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-12 text-center dark:border-slate-800 dark:bg-slate-900/50">
            <p className="text-base font-medium text-slate-800 dark:text-slate-300">
              You have not joined any events yet.
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-500">
              Events you RSVP or join will show up here.
            </p>
          </div>
        )}

        {/* Events Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div
              key={event._id}
              className="flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-900/90"
            >
              <div>
                {event.thumbnailUrl ? (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                    <Image
                      width={600}
                      height={375}
                      src={event.thumbnailUrl}
                      alt={event.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-br from-indigo-100 via-slate-100 to-slate-200 text-xs font-medium text-slate-500 dark:from-indigo-950 dark:via-slate-900 dark:to-slate-900 dark:text-slate-500">
                    No Thumbnail
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md border border-[#4F39F6]/20 bg-[#4F39F6]/10 px-2.5 py-0.5 text-xs font-semibold text-[#4F39F6] dark:border-indigo-500/20 dark:bg-indigo-500/15 dark:text-indigo-300">
                      {event.eventType}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:border-emerald-500/20 dark:text-emerald-300">
                      Joined
                    </span>
                  </div>

                  <h3 className="mt-3 line-clamp-1 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                    {event.title}
                  </h3>

                  {event.description && (
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {event.description}
                    </p>
                  )}

                  <div className="mt-4 space-y-1.5 border-t border-slate-200 pt-3 text-xs text-slate-700 dark:border-slate-800 dark:text-slate-300">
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

              <div className="border-t border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-950/50">
                <Link
                  href={`/viewEvent/${event._id}`}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-[#4F39F6] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4F39F6]/90"
                >
                  View Event
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JoinedEventsPage;
