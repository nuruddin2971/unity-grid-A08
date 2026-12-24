# unity-grid

Empowering communities to organize, discover, and join local social service events, cleanups, tree plantations, donation drives, and volunteer initiatives.

- **Live Client Site:** [https://unity-grid-livid.vercel.app]

## Key Features

- \*\*Event Discovery & Details: 
Browse recent upcoming community initiatives on the home page, view all future drives on /upcoming-events, and inspect full schedules, locations, organizer attribution, and member lists on /viewEvent/[viewEventId]. Uses dynamic fetching (cache: "no-store") so attendees see up-to-date RSVP counts and event changes.

- **Event Creation & Publishing: 
Authenticated organizers can publish new community events on /create-event using categories (Cleaning, Plantation, Donation, Health Camp, Awareness), future-date validation (datetime-local), location, thumbnail image URL, and volunteer task descriptions. Automatically attaches creatorEmail, createdAt, and Authorization: Bearer <token> on POST /create-event, with toast feedback and redirect to /upcoming-events.

- **Event Management Dashboard:
Manage user-owned events in /manage-events scoped by the signed-in email (GET /my-events/:userEmail), displaying thumbnails, member counts, and inline modal editing (PUT /events/:id with bearer token authorization) plus confirmation-guarded deletion (DELETE /events/:id?email=...) with immediate local state updates.

- **RSVP & Joined Events Tracking:
Join active events directly from the detail view (POST /events/:id/join) and track every confirmed drive in /joined-events (GET /joined-events/:userEmail), complete with Joined status badges, organizer details, empty states, and quick links back to each event page.

- **Authentication & Theme System:
Supports email/password sign-up and sign-in plus Google OAuth via BetterAuth, pairs session checks with JWT bearer token authorization (`Authorization: Bearer <token>`) on protected mutations (`POST /create-event`, `PUT /events/:id`), and provides responsive layouts with consistent `#4F39F6` accents, light/dark mode toggling, and route/component skeleton fallbacks.
## Tech Stack

- **Frontend:** Next.js (App Router), React, Tailwind CSS, DaisyUI, `next/image`, `react-hot-toast`
- **Authentication:** BetterAuth
- **Backend API:** Node.js, Express, MongoDB (`NEXT_PUBLIC_SERVER_URL`)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
