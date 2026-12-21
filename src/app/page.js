import React from "react";
import Link from "next/link";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

async function getRecentEvents() {
  if (!API_URL) return [];
  try {
    const res = await fetch(`${API_URL}/recent-events`);
    if (!res.ok) return [];
    const event = await res.json();
    return Array.isArray(event) ? event.slice(0, 6) : [];
  } catch (error) {
    console.error("Failed to load recent events:", error);
    return [];
  }
}

export default async function HomePage() {
  const recentEvents = await getRecentEvents();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* 1. Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4F39F6]/10 via-transparent to-transparent py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#4F39F6]/10 px-3.5 py-1.5 text-xs font-semibold text-[#4F39F6] dark:bg-indigo-500/15 dark:text-indigo-300">
            ✨ Community & Social Development
          </div>
          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl dark:text-white">
            Empowering Communities Together with{" "}
            <span className="text-[#4F39F6]">unity-grid</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400">
            Join hands to create, organize, and participate in local social
            service events and community drives.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/upcoming-events"
              className="rounded-xl bg-[#4F39F6] px-6 py-3 font-medium text-white shadow-lg shadow-[#4F39F6]/25 transition-all hover:bg-[#4F39F6]/90"
            >
              Explore Events
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Feature Section */}
      <section className="bg-slate-100/70 py-20 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Platform Features
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Discover what you can do on our platform.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="flex h-full w-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#4F39F6]/10 text-xl font-bold text-[#4F39F6] dark:bg-indigo-500/15 dark:text-indigo-300">
                📅
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">
                Create Events
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Easily schedule and publish social service events with
                customized categories and details.
              </p>
            </div>
            <div className="flex h-full w-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#4F39F6]/10 text-xl font-bold text-[#4F39F6] dark:bg-indigo-500/15 dark:text-indigo-300">
                🤝
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">
                Join & Participate
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Browse through active community drives and sign up to contribute
                your time.
              </p>
            </div>
            <div className="flex h-full w-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#4F39F6]/10 text-xl font-bold text-[#4F39F6] dark:bg-indigo-500/15 dark:text-indigo-300">
                🛠️
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">
                Manage & Track
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Keep track of events you have created or joined directly from
                your profile dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Recent Upcoming Events Section (Dynamic - .limit(6) from DB) */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Recent Upcoming Events
              </h2>
              <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                Latest community initiatives added recently.
              </p>
            </div>
            <Link
              href="/upcoming-events"
              className="mt-4 text-sm font-semibold text-[#4F39F6] hover:underline md:mt-0 dark:text-indigo-400"
            >
              View All Events &rarr;
            </Link>
          </div>

          {recentEvents.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-100/60 p-10 text-center dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                No upcoming events found right now. Create one to get started!
              </p>
              <Link
                href="/create-event"
                className="mt-4 inline-block rounded-xl bg-[#4F39F6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4F39F6]/90"
              >
                Create Event
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {recentEvents.map((event) => {
                const eventId = event?._id || event?.id;
                return (
                  <article
                    key={eventId}
                    className="flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div>
                      <div className="h-48 w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                        {event?.thumbnailUrl ? (
                          <Image
                            width={600}
                            height={400}
                            src={event.thumbnailUrl}
                            alt={event?.title || "Event image"}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs text-slate-500 dark:text-slate-400">
                            No Thumbnail
                          </div>
                        )}
                      </div>

                      <div className="p-6">
                        <div className="mb-2 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="rounded-md bg-[#4F39F6]/10 px-2.5 py-1 font-semibold text-[#4F39F6] dark:bg-indigo-500/15 dark:text-indigo-300">
                            {event?.eventType || "Community"}
                          </span>
                          <span>
                            {event?.eventDate
                              ? new Date(event.eventDate).toLocaleDateString()
                              : "TBA"}
                          </span>
                        </div>

                        <h3 className="line-clamp-1 text-lg font-bold text-slate-900 dark:text-white">
                          {event?.title || "Untitled Event"}
                        </h3>

                        {event?.location && (
                          <p className="mt-1.5 line-clamp-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            📍 {event.location}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <Link
                        href={`/viewEvent/${eventId}`}
                        className="inline-flex w-full items-center justify-center rounded-xl bg-[#4F39F6] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4F39F6]/90"
                      >
                        View Event
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. Gallery Section (Static Photos) */}
      <section className="bg-slate-100/70 py-20 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Community Gallery
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Moments captured from our community service initiatives.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="h-64 w-full overflow-hidden rounded-2xl bg-slate-200 shadow-sm dark:bg-slate-800">
              <Image
                width={600}
                height={400}
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgnQrCNrv9j8HcKa5eCp4JWCNRfXomD-mJp8YtAJiAyA&s=10"
                alt="Neighborhood Clean-Up"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-64 w-full overflow-hidden rounded-2xl bg-slate-200 shadow-sm dark:bg-slate-800">
              <Image
                width={600}
                height={400}
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnJBS6tT570c1LkfbD_2JsLG4JniynCaubRdsWylNutw&s=10"
                alt="Community Food Support"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-64 w-full overflow-hidden rounded-2xl bg-slate-200 shadow-sm dark:bg-slate-800">
              <Image
                width={600}
                height={400}
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjDUJS4DNu_G9zkIBdpHQ7tHjVwvTZY5dBzFLnETxPyg&s=10"
                alt="Youth Education & Volunteering"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Newsletter Section (Design Only, No Functionality) */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-tr from-[#4F39F6] to-indigo-500 p-8 text-center text-white shadow-xl sm:p-12">
            <div className="relative z-10 mx-auto max-w-xl">
              <h2 className="mb-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Stay Updated with unity-grid
              </h2>
              <p className="mb-8 text-sm leading-relaxed text-white/80 sm:text-base">
                Subscribe to receive regular updates about upcoming community
                development programs.
              </p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/60 focus:outline-none sm:w-80"
                  disabled
                />
                <button
                  type="button"
                  className="rounded-xl bg-white px-6 py-3 font-semibold text-[#4F39F6] shadow-md transition-all hover:bg-white/90"
                >
                  Subscribe
                </button>
              </div>
              <div className="mt-6 flex justify-center">
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Follow on X"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-4 w-4 fill-current"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
