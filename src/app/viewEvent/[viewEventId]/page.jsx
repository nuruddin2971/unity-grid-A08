import React, { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import JoinEventButton from "@/components/JoinEventButton";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const EventSkeleton = () => (
  <div className="max-w-4xl mx-auto rounded-3xl border border-base-300 bg-base-100 overflow-hidden shadow-sm animate-pulse">
    <div className="h-64 sm:h-80 w-full bg-base-300" />
    <div className="p-6 sm:p-8 space-y-4">
      <div className="h-7 w-2/3 bg-base-300 rounded" />
      <div className="h-4 w-3/4 bg-base-300 rounded" />
      <div className="h-16 w-full bg-base-300 rounded" />
    </div>
  </div>
);

const EventDetails = async ({ params }) => {
  await connection();
  const { viewEventId } = await params;

  const res = await fetch(`${API_URL}/events/${viewEventId}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return (
      <div className="max-w-4xl mx-auto alert bg-base-200 border border-base-300 rounded-2xl">
        <span>Event not found.</span>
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
    <article className="max-w-4xl mx-auto rounded-3xl border border-base-300 bg-base-100 overflow-hidden shadow-sm">
      <figure className="relative h-64 sm:h-80 lg:h-[380px] w-full bg-gradient-to-r from-[#1e1b4b] via-[#312e81] to-[#4f39f6] overflow-hidden">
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
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-base-100 text-base-content text-xs font-semibold shadow-sm">
            <span>📖</span>
            <span>{event?.eventType || "Event"}</span>
          </span>
        </div>
      </figure>

      <div className="p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-base-content">
          {event?.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-base-content/70">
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

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-base-300">
          <p className="text-sm text-base-content/75 leading-relaxed max-w-2xl">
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
          <h3 className="text-sm font-bold text-base-content mb-3">
            Members ({totalMembers})
          </h3>

          <div className="flex flex-wrap gap-2.5">
            {creator && (
              <span className="px-3.5 py-1.5 rounded-lg bg-base-200 border border-base-300 text-xs font-medium text-base-content/85">
                {creator} (Creator)
              </span>
            )}

            {membersList.map((memberEmail, idx) => (
              <span
                key={memberEmail || idx}
                className="px-3.5 py-1.5 rounded-lg bg-base-200 border border-base-300 text-xs font-medium text-base-content/85"
              >
                {memberEmail}
              </span>
            ))}

            {!creator && membersList.length === 0 && (
              <span className="text-xs text-base-content/60">No members yet.</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

const ViewEventPage = ({ params }) => {
  return (
    <section className="min-h-screen bg-base-200/40 text-base-content py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto mb-5">
        <Link
          href="/upcoming-events"
          className="inline-flex items-center gap-2 text-sm font-medium text-base-content/75 hover:text-[#4F39F6] transition-colors"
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