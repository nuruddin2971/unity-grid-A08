"use client";
import { authClient } from "@/lib/auth-client";
import { getTokenFromClient } from "@/lib/getTokenFromClient";
import Image from "next/image";
import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const ManageEventsPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const userEmail = session?.user?.email;
  const [events, setEvents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loadingEvents, setLoadingEvents] = useState(true);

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
      const token = await getTokenFromClient();
      console.log(token);

      const res = await fetch(`${API_URL}/events/${editing._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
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
    } finally{
      setLoadingEvents(false)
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
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm text-slate-600 shadow-lg dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
          Loading your events...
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
            Please login first to manage your events.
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
              Manage Events
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Review, update, or remove events created by{" "}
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
        {!loadingEvents && events.length === 0 &&(
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-12 text-center dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-base font-medium text-slate-800 dark:text-slate-300">
                No events found.
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-500">
                Events you create will appear here for editing or deletion.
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
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {event.members?.length || 0} members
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
                  </div>
                </div>
              </div>

              {/* Update & Delete Button */}
              <div className="flex items-center gap-2.5 border-t border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-950/50">
                <button
                  type="button"
                  onClick={() => setEditing(event)}
                  className="flex-1 cursor-pointer rounded-xl bg-[#4F39F6] px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-[#4F39F6]/90"
                >
                  Update
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(event._id)}
                  className="flex-1 cursor-pointer rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-600 hover:text-white dark:text-rose-300"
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
            className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Update Event
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer rounded-lg px-2 py-1 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Title
                </label>
                <input
                  name="title"
                  defaultValue={editing.title}
                  required
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#4F39F6] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Event Type
                </label>
                <input
                  name="eventType"
                  defaultValue={editing.eventType}
                  required
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#4F39F6] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Date & Time
                </label>
                <input
                  type="datetime-local"
                  name="eventDate"
                  defaultValue={editing.eventDate}
                  required
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#4F39F6] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Location
                </label>
                <input
                  name="location"
                  defaultValue={editing.location}
                  required
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#4F39F6] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Thumbnail URL
                </label>
                <input
                  name="thumbnailUrl"
                  defaultValue={editing.thumbnailUrl}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#4F39F6] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={3}
                  defaultValue={editing.description}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#4F39F6] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse gap-2.5 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end dark:border-slate-800">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-emerald-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-emerald-500"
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
