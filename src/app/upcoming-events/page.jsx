import React, { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

// Loading skeleton shown while events are loading
const EventsSkeleton = () => (
  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
    {[1, 2, 3].map((i) => (
      <div
        key={i}
        className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm animate-pulse dark:border-slate-800 dark:bg-slate-900/90"
      >
        <div className="aspect-[16/10] w-full bg-slate-200 dark:bg-slate-800" />
        <div className="flex-1 space-y-3 p-5">
          <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    ))}
  </div>
);

// This component runs at request time (because of connection())
const EventsList = async () => {
  // Tell Next.js: render this at request time, not at build time
  await connection();
  let upcomingEvents = [];

  try {
    
    const res = await fetch(`${API_URL}/events`);
    // console.log(res);

    if (res.ok) {
      const data = await res.json();
      // console.log(data);
      const allEvents = Array.isArray(data) ? data : [];
      const now = new Date();

      upcomingEvents = allEvents.filter(
        (event) => event.eventDate && new Date(event.eventDate) > now,
      );
    }
  } catch (err) {
    console.error("Failed to load events:", err);
  }

  if (upcomingEvents.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-10 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
        No upcoming events found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {upcomingEvents.map((event) => (
        <article
          key={event._id}
          className="flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-indigo-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/90"
        >
          <div>
            <figure className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
              {event.thumbnailUrl ? (
                <Image
                  src={event.thumbnailUrl}
                  alt={event.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-100 via-slate-100 to-slate-200 text-xs font-medium text-slate-500 dark:from-indigo-950 dark:via-slate-900 dark:to-slate-900 dark:text-slate-400">
                  No Thumbnail
                </div>
              )}
            </figure>

            <div className="p-5">
              <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
                <span className="rounded-md border border-[#4F39F6]/20 bg-[#4F39F6]/10 px-2.5 py-1 font-semibold text-[#4F39F6] dark:border-indigo-500/20 dark:bg-indigo-500/15 dark:text-indigo-300">
                  {event.eventType || "Event"}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {new Date(event.eventDate).toLocaleDateString()}
                </span>
              </div>

              <h3 className="line-clamp-1 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                {event.title}
              </h3>

              <p className="mt-1.5 line-clamp-1 text-sm text-slate-600 dark:text-slate-400">
                📍 {event.location}
              </p>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                🕒 {new Date(event.eventDate).toLocaleString()}
              </p>

              {event.description && (
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {event.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-slate-200 px-5 py-3.5 dark:border-slate-800">
            <span className="truncate text-xs text-slate-500 dark:text-slate-400">
              {event.creatorEmail || "Community Host"}
            </span>

            <Link
              href={`/viewEvent/${event._id}`}
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#4F39F6] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#4F39F6]/90"
            >
              View Event
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
};

const UpcomingEventsPage = () => {
  return (
    <section className="min-h-screen bg-slate-50 py-12 px-4 text-slate-900 transition-colors sm:px-6 lg:px-8 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Upcoming Events
          </h2>
          <Link
            href="/create-event"
            className="inline-flex items-center justify-center rounded-xl bg-[#4F39F6] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#4F39F6]/25 transition-all hover:bg-[#4F39F6]/90"
          >
            + Create Event
          </Link>
        </div>

        <Suspense fallback={<EventsSkeleton />}>
          <EventsList />
        </Suspense>
      </div>
    </section>
  );
};

export default UpcomingEventsPage;
