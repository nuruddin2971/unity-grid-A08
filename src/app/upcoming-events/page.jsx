import React from "react";
import Link from "next/link";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

const UpcomingEventsPage = async () => {
  let upcomingEvents = [];

  try {
    const res = await fetch(`${API_URL}/create-event`, {
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      const allEvents = Array.isArray(data) ? data : [];

      upcomingEvents = allEvents.filter(
        (event) => event.eventDate && new Date(event.eventDate) > new Date(),
      );
    }
  } catch (err) {
    console.error("Failed to load events:", err);
  }

  return (
    <section className="min-h-screen bg-base-100 text-base-content py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Upcoming Events
          </h2>
          <Link
            href="/create-event"
            className="btn bg-[#4F39F6] hover:bg-[#4F39F6]/90 text-white border-none rounded-xl"
          >
            + Create Event
          </Link>
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="alert bg-base-200 border border-base-300 rounded-2xl">
            <span>No upcoming events found.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <div
                key={event._id}
                className="card bg-base-200/60 border border-base-300 shadow-sm rounded-2xl overflow-hidden"
              >
                <figure className="h-48 w-full bg-base-300">
                  {event.thumbnailUrl ? (
                    <Image
                      src={event.thumbnailUrl}
                      alt={event.title}
                      width={100}
                      height={100}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-base-content/60">
                      No Thumbnail
                    </div>
                  )}
                </figure>

                <div className="card-body p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="badge badge-primary badge-outline font-semibold">
                        {event.eventType || "Event"}
                      </span>
                      <span className="text-xs text-base-content/70">
                        {new Date(event.eventDate).toLocaleDateString()}
                      </span>
                    </div>

                    <h3 className="card-title text-lg font-bold line-clamp-1">
                      {event.title}
                    </h3>

                    <p className="text-sm text-base-content/75 mt-1">
                      📍 {event.location}
                    </p>

                    <p className="text-xs text-base-content/65 mt-1">
                      🕒 {new Date(event.eventDate).toLocaleString()}
                    </p>

                    {event.description && (
                      <p className="text-sm text-base-content/80 mt-3 line-clamp-2">
                        {event.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-base-300 flex items-center justify-between gap-2">
                    <span className="text-xs text-base-content/60 truncate">
                      {event.creatorEmail || "Community Host"}
                    </span>

                    <Link
                      href={`/events/${event._id}`}
                      className="btn btn-sm bg-[#4F39F6] hover:bg-[#4F39F6]/90 text-white border-none rounded-lg"
                    >
                      View Event
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default UpcomingEventsPage;
