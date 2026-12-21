import React, { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import JoinEventButton from "@/components/JoinEventButton";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const EventSkeleton = () => (
  <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm animate-pulse dark:border-slate-800 dark:bg-slate-900/90">
    <div className="h-64 w-full bg-slate-200 sm:h-80 dark:bg-slate-800" />
    <div className="space-y-4 p-6 sm:p-8">
      <div className="h-7 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="h-16 w-full rounded bg-slate-200 dark:bg-slate-800" />
    </div>
  </div>
);

const EventDetails = async ({ params }) => {
  await connection();
  const { viewEventId } = await params;

  const res = await fetch(`${API_URL}/events/${viewEventId}`);

  if (!res.ok) {
    return (
      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        Event not found.
      </div>
    );
  }

  const session = await auth.api.getSession({ headers: await headers() });
  const userEmail = session?.user?.email || null;

  const event = await res.json();
  const creator = event?.creatorEmail || event?.userEmail || "Community Host";
  const membersList = Array.isArray(event?.members) ? event.members : [];
  const totalMembers = membersList.length + (creator ? 1 : 0);
  const isJoined =
    !!userEmail && (membersList.includes(userEmail) || creator === userEmail);

  return (
    <article className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
      <figure className="relative h-64 w-full overflow-hidden bg-gradient-to-r from-[#1e1b4b] via-[#312e81] to-[#4f39f6] sm:h-80 lg:h-[380px]">
        {event?.thumbnailUrl ? (
          <Image
            src={event.thumbnailUrl}
            alt={event.title || "Event thumbnail"}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-white/75">
            No Thumbnail
          </div>
        )}

        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100">
            <span>📖</span>
            <span>{event?.eventType || "Event"}</span>
          </span>
        </div>
      </figure>

      <div className="p-6 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {event?.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span>✉️</span>
            <span>Creator: {creator}</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <span>📅</span>
            <span>
              Event Date:{" "}
              {event?.eventDate
                ? new Date(event.eventDate).toLocaleDateString()
                : "TBA"}
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <span>👥</span>
            <span>Members: {totalMembers}</span>
          </span>

          {event?.location && (
            <span className="inline-flex items-center gap-1.5">
              <span>📍</span>
              <span>{event.location}</span>
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center dark:border-slate-800">
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {event?.description ||
              "Join this event to participate, share resources, and connect with community members."}
          </p>

          <JoinEventButton
            eventId={event?._id}
            userEmail={userEmail}
            isJoined={isJoined}
          />
        </div>

        <div className="mt-6">
          <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
            Members ({totalMembers})
          </h3>

          <div className="flex flex-wrap gap-2.5">
            {creator && (
              <span className="rounded-lg border border-slate-200 bg-slate-100 px-3.5 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                {creator} (Creator)
              </span>
            )}

            {membersList.map((memberEmail, idx) => (
              <span
                key={memberEmail || idx}
                className="rounded-lg border border-slate-200 bg-slate-100 px-3.5 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
              >
                {memberEmail}
              </span>
            ))}

            {!creator && membersList.length === 0 && (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                No members yet.
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

const ViewEventPage = ({ params }) => {
  return (
    <section className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 transition-colors sm:px-6 lg:px-8 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto mb-5 max-w-4xl">
        <Link
          href="/upcoming-events"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-[#4F39F6] dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Back</span>
        </Link>
      </div>

      <Suspense fallback={<EventSkeleton />}>
        <EventDetails params={params} />
      </Suspense>
    </section>
  );
};

export default ViewEventPage;
