"use client";
import { authClient } from "@/lib/auth-client";
import { getTokenFromClient } from "@/lib/getTokenFromClient";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const initialForm = {
  title: "",
  eventType: "Cleaning",
  eventDate: "",
  location: "",
  thumbnailUrl: "",
  description: "",
};

const CreateEventSkeleton = () => (
  <section className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 transition-colors sm:px-6 lg:px-8 dark:bg-slate-950 dark:text-slate-100">
    <div className="mx-auto max-w-3xl animate-pulse">
      {/* Back to Home Link */}
      <div className="mb-6">
        <div className="h-5 w-28 rounded bg-slate-200 dark:bg-slate-800" />
      </div>

      {/* Page Header */}
      <div className="mb-8">
        <div className="mb-3 h-6 w-36 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-10 w-52 rounded-xl bg-slate-200 sm:h-11 dark:bg-slate-800" />
        <div className="mt-2 space-y-2">
          <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>

      {/* Form Card UI */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="space-y-6">
          {/* Event Title */}
          <div>
            <div className="mb-2 h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-[42px] w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
          </div>

          {/* Event Type & Date */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <div className="mb-2 h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-[42px] w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
            <div>
              <div className="mb-2 h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-[42px] w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>

          {/* Location & Thumbnail URL */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <div className="mb-2 h-4 w-20 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-[42px] w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
            <div>
              <div className="mb-2 h-4 w-36 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-[42px] w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="mb-2 h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-[140px] w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
          </div>

          {/* Creator Email */}
          <div>
            <div className="mb-2 h-4 w-28 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-[42px] w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
            <div className="h-[44px] w-full rounded-xl bg-slate-200 sm:w-auto dark:bg-slate-800" />
            <div className="h-[44px] w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const CreateEventPage = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  if (isPending) {
    return <CreateEventSkeleton />;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!user?.email) {
      toast.error("You must be logged in to create an event.");
      return;
    }

    if (
      !form.title.trim() ||
      !form.eventDate ||
      !form.location.trim() ||
      !form.thumbnailUrl.trim() ||
      !form.description.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (new Date(form.eventDate) <= new Date()) {
      toast.error("Event date must be in the future.");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Publishing your event...");

    try {
      const payload = {
        title: form.title.trim(),
        eventType: form.eventType,
        eventDate: form.eventDate,
        location: form.location.trim(),
        thumbnailUrl: form.thumbnailUrl.trim(),
        description: form.description.trim(),
        creatorEmail: user.email,
        createdAt: new Date().toISOString(),
      };

      const token = await getTokenFromClient();

      const res = await fetch(`${API_URL}/create-event`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.insertedId) {
        throw new Error(data.message || "Failed to create event.");
      }

      toast.success("Event created successfully!", { id: toastId });
      setForm(initialForm);

      setTimeout(() => {
        router.push("/upcoming-events");
      }, 1000);
    } catch (err) {
      toast.error(err.message || "Something went wrong.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 transition-colors sm:px-6 lg:px-8 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-3xl">
        {/* Back to Home Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-[#4F39F6] dark:text-slate-400 dark:hover:text-indigo-400"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Back to home</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <span className="mb-3 inline-flex items-center rounded-full border border-[#4F39F6]/20 bg-[#4F39F6]/10 px-3 py-1 text-xs font-semibold text-[#4F39F6] dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
            Community Initiative
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Create Event
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Share a local cleanup, tree plantation, donation drive, or social
            service event with your community.
          </p>
        </div>

        {/* Form Card UI */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/90">
          <form onSubmit={onSubmit} className="space-y-6">
            {/* Event Title */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-800 dark:text-slate-200">
                Event Title
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Winter Clothes Distribution - Mirpur 10"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#4F39F6] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500"
              />
            </div>

            {/* Event Type & Date */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Event Type
                </label>
                <select
                  name="eventType"
                  value={form.eventType}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#4F39F6] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500"
                >
                  <option value="Cleaning">Cleaning</option>
                  <option value="Plantation">Plantation</option>
                  <option value="Donation">Donation</option>
                  <option value="Health Camp">Health Camp</option>
                  <option value="Awareness">Awareness</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Event Date
                </label>
                <input
                  type="datetime-local"
                  name="eventDate"
                  value={form.eventDate}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#4F39F6] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Location & Thumbnail URL */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Mohammadpur, Dhaka"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#4F39F6] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Thumbnail Image URL
                </label>
                <input
                  type="url"
                  name="thumbnailUrl"
                  value={form.thumbnailUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/community-event.jpg"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#4F39F6] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-800 dark:text-slate-200">
                Description
              </label>
              <textarea
                name="description"
                rows={5}
                value={form.description}
                onChange={handleChange}
                placeholder="Write details about the event goals, meeting point, and volunteer tasks..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#4F39F6] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500"
              />
            </div>

            {/* Creator Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-800 dark:text-slate-200">
                Creator Email
              </label>
              <input
                type="email"
                value={
                  user?.email || (isPending ? "Loading..." : "Not logged in")
                }
                readOnly
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400"
              />
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setForm(initialForm)}
                className="w-full cursor-pointer rounded-xl border border-slate-300 bg-white px-10 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:w-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Clear Form
              </button>
              <button
                type="submit"
                disabled={loading || isPending}
                className="w-full cursor-pointer rounded-xl bg-[#4F39F6] py-3 text-sm font-semibold text-white shadow-md shadow-[#4F39F6]/25 transition-all hover:bg-[#4F39F6]/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Publishing..." : "Publish Event"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CreateEventPage;
