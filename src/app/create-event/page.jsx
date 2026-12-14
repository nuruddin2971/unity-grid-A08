"use client";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const CreateEventPage = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [form, setForm] = useState({
    title: "",
    eventType: "Cleaning",
    eventDate: "",
    location: "",
    thumbnailUrl: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setError("");
    setSuccess("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!user?.email) {
      setError("You must be logged in to create an event");
      return;
    }

    if (
      !form.title.trim() ||
      !form.eventDate ||
      !form.location.trim() ||
      !form.thumbnailUrl.trim() ||
      !form.description.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (new Date(form.eventDate) <= new Date()) {
      setError("Event date must be in the future.");
      return;
    }

    setLoading(true);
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
      const res = await fetch("http://localhost:8000/create-event", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.insertedId) {
        throw new Error(data.message || "Failed to create event.");
      }
      setSuccess("Event created successfully! Redirecting...");
      setForm({
        title: "",
        eventType: "Cleaning",
        eventDate: "",
        location: "",
        thumbnailUrl: "",
        description: "",
      });

      setTimeout(() => {
        router.push("/upcoming-events");
      }, 1200);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-base-100 text-base-content py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Back to Home Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-base-content/75 hover:text-[#4F39F6] transition-colors"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Back to home</span>
          </Link>
        </div>
        {/* Page Header */}
        <div className="mb-8">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#4F39F6]/10 text-[#4F39F6] mb-3">
            Community Initiative
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            CreateEventPage
          </h2>
          <p className="mt-2 text-sm sm:text-base text-base-content/70">
            Share a local cleanup, tree plantation, donation drive, or social
            service event with your community.
          </p>
        </div>

        {/* Form Card UI */}
        <div className="bg-base-200/50 border border-base-300 rounded-2xl p-6 sm:p-8 shadow-sm">
          {error && (
            <div className="mb-5 rounded-xl bg-error/15 px-4 py-3 text-sm font-medium text-error">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 rounded-xl bg-success/15 px-4 py-3 text-sm font-medium text-success">
              {success}
            </div>
          )}
          <form onSubmit={onSubmit} className="space-y-6">
            {/* Event Title */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Event Title
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Winter Clothes Distribution - Mirpur 10"
                className="input input-bordered w-full rounded-xl bg-base-100"
              />
            </div>

            {/* Event Type & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Event Type
                </label>
                <select
                  name="eventType"
                  value={form.eventType}
                  onChange={handleChange}
                  className="select select-bordered w-full rounded-xl bg-base-100"
                >
                  <option value="Cleaning">Cleaning</option>
                  <option value="Plantation">Plantation</option>
                  <option value="Donation">Donation</option>
                  <option value="Health Camp">Health Camp</option>
                  <option value="Awareness">Awareness</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Event Date
                </label>
                <input
                  type="datetime-local"
                  name="eventDate"
                  value={form.eventDate}
                  onChange={handleChange}
                  className="input input-bordered w-full rounded-xl bg-base-100"
                />
              </div>
            </div>

            {/* Location & Thumbnail URL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Mohammadpur, Dhaka"
                  className="input input-bordered w-full rounded-xl bg-base-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Thumbnail Image URL
                </label>
                <input
                  type="url"
                  name="thumbnailUrl"
                  value={form.thumbnailUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/community-event.jpg"
                  className="input input-bordered w-full rounded-xl bg-base-100"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Description
              </label>
              <textarea
                name="description"
                rows={5}
                value={form.description}
                onChange={handleChange}
                placeholder="Write details about the event goals, meeting point, and volunteer tasks..."
                className="textarea textarea-bordered w-full rounded-xl bg-base-100"
              />
            </div>

            {/* Creator Email */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Creator Email
              </label>
              <input
                type="email"
                value={
                  user?.email || (isPending ? "Loading..." : "Not logged in")
                }
                readOnly
                disabled
                className="input input-bordered w-full rounded-xl bg-base-100/70 cursor-not-allowed"
              />
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                type="reset"
                onClick={() =>
                  setForm({
                    title: "",
                    eventType: "Cleaning",
                    eventDate: "",
                    location: "",
                    thumbnailUrl: "",
                    description: "",
                  })
                }
                className="btn btn-ghost w-full sm:w-auto rounded-xl"
              >
                Clear Form
              </button>
              <button
                type="submit"
                disabled={loading || isPending}
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#4F39F6] text-white font-semibold hover:bg-[#4F39F6]/90 transition-all shadow-md disabled:opacity-60 cursor-pointer"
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
