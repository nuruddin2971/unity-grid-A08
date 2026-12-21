"use client";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const ManageEventsPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const userEmail = session?.user?.email;
  const [events, setEvents] = useState([]);
  const [editing, setEditing] = useState(null);

  // ------------- Delete ------------
  const handleDelete = async (id) => {
    if (!userEmail) return;
    if (!confirm("Are you sure you want to delete this event?")) return;
    try {
      const res = await fetch(`${API_URL}/events/${id}?email=${userEmail}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");

      setEvents((prev) => prev.filter((event) => event._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete the event", err);
    }
  };

  // ------------- Update ------------
  const handleUpdate = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const body = {
      email: userEmail,
      title: form.get("title"),
      eventType: form.get("eventType"),
      eventDate: form.get("eventDate"),
      location: form.get("location"),
      thumbnailUrl: form.get("thumbnailUrl"),
      description: form.get("description"),
    };

    try {
      const res = await fetch(`${API_URL}/events/${editing._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Update failed");

      setEvents((prev) =>
        prev.map((event) =>
          event._id === editing._id ? { ...event, ...body } : event,
        ),
      );
      setEditing(null);
    } catch (err) {
      console.error(err);
      alert("Failed to update the event");
    }
  };

  useEffect(() => {
    if (!userEmail) return;

    const loadEvents = async () => {
      try {
        const res = await fetch(`${API_URL}/my-events/${userEmail}`);
        if (!res.ok) throw new Error("Server error");
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error("Failed to load events:", err);
      }
    };
    loadEvents();
  }, [userEmail]);

  if (isPending) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 px-6 py-4 text-sm text-slate-300 shadow-lg">
          Loading your events...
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
            Please login first to manage your events.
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
              Manage Events
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Review, update, or remove events created by{" "}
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
              No events found.
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Events you create will appear here for editing or deletion.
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
                    <Image
                      width={600}
                      height={400}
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
                    <span className="text-xs text-slate-400">
                      {event.members?.length || 0} members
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
                  </div>
                </div>
              </div>

              {/* Update & Delete Button */}
              <div className="flex items-center gap-2.5 border-t border-slate-800 bg-slate-950/50 px-5 py-3.5">
                <button
                  onClick={() => setEditing(event)}
                  className="flex-1 rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 cursor-pointer"
                >
                  Update
                </button>
                <button
                  onClick={() => handleDelete(event._id)}
                  className="flex-1 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-sm font-medium text-rose-300 transition hover:bg-rose-600 hover:text-white cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Update Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleUpdate}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-100 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-semibold text-white">Update Event</h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg px-2 py-1 text-sm text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-400">
                  Title
                </label>
                <input
                  name="title"
                  defaultValue={editing.title}
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">
                  Event Type
                </label>
                <input
                  name="eventType"
                  defaultValue={editing.eventType}
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">
                  Date & Time
                </label>
                <input
                  type="datetime-local"
                  name="eventDate"
                  defaultValue={editing.eventDate}
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-400">
                  Location
                </label>
                <input
                  name="location"
                  defaultValue={editing.location}
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-400">
                  Thumbnail URL
                </label>
                <input
                  name="thumbnailUrl"
                  defaultValue={editing.thumbnailUrl}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-400">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={3}
                  defaultValue={editing.description}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse gap-2.5 border-t border-slate-800 pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-emerald-500 cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ManageEventsPage;
