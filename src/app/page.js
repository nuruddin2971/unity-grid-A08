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
    <div className="min-h-screen bg-base-100 text-base-content">
      {/* 1. Banner Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 bg-gradient-to-b from-[#4F39F6]/10 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4F39F6]/10 text-[#4F39F6] text-xs font-semibold mb-6">
            ✨ Community & Social Development
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            Empowering Communities Together with{" "}
            <span className="text-[#4F39F6]">unity-grid</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-base-content/80 max-w-2xl mx-auto">
            Join hands to create, organize, and participate in local social
            service events and community drives.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/upcoming-events"
              className="px-6 py-3 rounded-xl bg-[#4F39F6] text-white font-medium hover:bg-[#4F39F6]/90 shadow-lg shadow-[#4F39F6]/25 transition-all"
            >
              Explore Events
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Feature Section */}
      <section className="py-20 bg-base-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight">
              Platform Features
            </h2>
            <p className="mt-2 text-base-content/70">
              Discover what you can do on our platform.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-base-100 border border-base-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#4F39F6]/10 text-[#4F39F6] flex items-center justify-center font-bold text-xl mb-6">
                📅
              </div>
              <h3 className="text-xl font-semibold mb-2">Create Events</h3>
              <p className="text-base-content/70 text-sm">
                Easily schedule and publish social service events with
                customized categories and details.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-base-100 border border-base-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#4F39F6]/10 text-[#4F39F6] flex items-center justify-center font-bold text-xl mb-6">
                🤝
              </div>
              <h3 className="text-xl font-semibold mb-2">Join & Participate</h3>
              <p className="text-base-content/70 text-sm">
                Browse through active community drives and sign up to contribute
                your time.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-base-100 border border-base-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#4F39F6]/10 text-[#4F39F6] flex items-center justify-center font-bold text-xl mb-6">
                🛠️
              </div>
              <h3 className="text-xl font-semibold mb-2">Manage & Track</h3>
              <p className="text-base-content/70 text-sm">
                Keep track of events you have created or joined directly from
                your profile dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Recent Upcoming Events Section (Dynamic - .limit(6) from DB) */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                Recent Upcoming Events
              </h2>
              <p className="mt-2 text-base-content/70">
                Latest community initiatives added recently.
              </p>
            </div>
            <Link
              href="/upcoming-events"
              className="mt-4 md:mt-0 text-sm font-semibold text-[#4F39F6] hover:underline"
            >
              View All Events &rarr;
            </Link>
          </div>

          {recentEvents.length === 0 ? (
            <div className="rounded-2xl border border-base-300 bg-base-200/40 p-10 text-center">
              <p className="text-base-content/70 text-sm">
                No upcoming events found right now. Create one to get started!
              </p>
              <Link
                href="/create-event"
                className="inline-block mt-4 px-5 py-2.5 rounded-xl bg-[#4F39F6] text-white text-sm font-semibold hover:bg-[#4F39F6]/90"
              >
                Create Event
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentEvents.map((event) => {
                const eventId = event?._id || event?.id;
                return (
                  <article
                    key={eventId}
                    className="rounded-2xl bg-base-100 border border-base-200 overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
                  >
                    <div>
                      <div className="h-48 w-full bg-base-300 overflow-hidden">
                        {event?.thumbnailUrl ? (
                          <Image
                            width={100}
                            height={100}
                            src={event.thumbnailUrl}
                            alt={event?.title || "Event image"}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-xs text-base-content/60">
                            No Thumbnail
                          </div>
                        )}
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2 text-xs text-base-content/65 mb-2">
                          <span className="px-2.5 py-1 rounded-md bg-[#4F39F6]/10 text-[#4F39F6] font-semibold">
                            {event?.eventType || "Community"}
                          </span>
                          <span>
                            {event?.eventDate
                              ? new Date(event.eventDate).toLocaleDateString()
                              : "TBA"}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-base-content line-clamp-1">
                          {event?.title || "Untitled Event"}
                        </h3>

                        {event?.location && (
                          <p className="text-xs text-base-content/70 mt-1.5 line-clamp-1">
                            📍 {event.location}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <Link
                        href={`/viewEvent/${eventId}`}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#4F39F6] hover:bg-[#4F39F6]/90 text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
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
      <section className="py-20 bg-base-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight">
              Community Gallery
            </h2>
            <p className="mt-2 text-base-content/70">
              Moments captured from our community service initiatives.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="h-64 rounded-2xl bg-base-300 shadow-sm overflow-hidden">
              <Image
                width={600}
                height={400}
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTKY40oifLlgrXpqKbSSSMnzc8A8HZO07jZbfsptUfjg&s=10"
                alt="Tree Plantation Drive"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-64 rounded-2xl bg-base-300 shadow-sm overflow-hidden">
              <Image
                width={600}
                height={400}
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgnQrCNrv9j8HcKa5eCp4JWCNRfXomD-mJp8YtAJiAyA&s=10"
                alt="Neighborhood Clean-Up"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-64 rounded-2xl bg-base-300 shadow-sm overflow-hidden">
              <Image
                width={600}
                height={400}
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnJBS6tT570c1LkfbD_2JsLG4JniynCaubRdsWylNutw&s=10"
                alt="Community Food Support"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-64 rounded-2xl bg-base-300 shadow-sm overflow-hidden">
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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-tr from-[#4F39F6] to-indigo-500 p-8 sm:p-12 text-center relative overflow-hidden shadow-xl text-white">
            <div className="relative z-10 max-w-xl mx-auto">
              <h2 className="text-3xl font-bold tracking-tight mb-3">
                Stay Updated with unity-grid
              </h2>
              <p className="text-white/80 text-sm sm:text-base mb-8">
                Subscribe to receive regular updates about upcoming community
                development programs.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none w-full sm:w-80"
                  disabled
                />
                <button
                  type="button"
                  className="px-6 py-3 rounded-xl bg-white text-[#4F39F6] font-semibold hover:bg-white/90 transition-all shadow-md"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
