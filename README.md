# BanglaConcert Client

A Next.js web application for discovering, managing, and booking live Bangla concerts. Built with Next.js App Router, Tailwind CSS, Better Auth, and MongoDB, and integrated with a backend REST API for concert and ticket booking management.

## Features

- **Concert Discovery**: Browse upcoming, ongoing, and completed concerts with event dates, times, categories, and ticket pricing in BDT (৳).
- **Concert Details & Management**: View full event details, edit concert information, or delete concerts from the concert detail view.
- **Add Concerts**: Create new concert listings using authenticated JWT bearer requests.
- **Ticket Booking**: Reserve tickets on a concert's detail page when signed in, and view your personal bookings on a protected bookings page.
- **Authentication**: Email and password sign-up/sign-in powered by Better Auth with MongoDB persistence, JWT plugin support, and route protection (`src/proxy.ts`).

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) (App Router, React Compiler, Turbopack)
- **Language**: [TypeScript](https://www.typescriptlang.org)
- **UI & Styling**: [React 19](https://react.dev), [Tailwind CSS v4](https://tailwindcss.com), [HeroUI](https://www.heroui.com), [Lucide React](https://lucide.dev), [Gravity UI Icons](https://gravity-ui.com/icons)
- **Authentication**: [Better Auth](https://www.better-auth.com) (`emailAndPassword` + `jwt` plugin)
- **Database (Auth)**: [MongoDB](https://www.mongodb.com) via `mongodb` & `@better-auth/mongo-adapter`

## Prerequisites

Before running this project locally, make sure you have:

1. **Node.js** (v20 or later recommended) and a package manager (`npm`, `pnpm`, `yarn`, or `bun`).
2. **MongoDB** database instance (local or MongoDB Atlas) for Better Auth (`bangla-concert` database).
3. **Backend API Server** running (default `http://localhost:5000`, configurable via `NEXT_PUBLIC_API_URL`) with the following endpoints:
   - `GET /concert` — List all concerts
   - `POST /concert` — Create a concert (expects `Authorization: Bearer <token>`)
   - `GET /concert/:id` — Get concert details by ID (expects `Authorization: Bearer <token>`)
   - `PATCH /concert/:id` — Update a concert
   - `DELETE /concert/:id` — Delete a concert
   - `POST /booking` — Create a ticket booking
   - `GET /booking/:email` — Get bookings for a user by email

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mosammotarifa/bangla-concert-client.git
cd bangla-concert-client
```

### 2. Install dependencies

```bash
npm install
# or
pnpm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory and add the following variables:

```env
MONGODB_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Builds the application for production |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint across the project |

## Routes Overview

| Route | Description |
| --- | --- |
| `/` | Landing page with banner, feature highlights, and call-to-action |
| `/all-bands` | Browse all listed concerts |
| `/all-bands/[id]` | Concert details, ticket reservation, edit modal, and delete action |
| `/add-concert` | Form to create a new concert |
| `/your-booking` | Protected page displaying the signed-in user's bookings |
| `/sign-in` | User sign-in page |
| `/sign-up` | User registration page |
| `/api/auth/[...all]` | Better Auth API route handler |

## Project Structure

```text
src/
├── app/
│   ├── add-concert/        # Create concert page
│   ├── all-bands/          # Concert listing and dynamic [id] detail page
│   ├── api/auth/[...all]/  # Better Auth handler
│   ├── sign-in/            # Sign-in page
│   ├── sign-up/            # Sign-up page
│   ├── your-booking/       # User bookings page
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout with Navbar and Footer
│   └── page.tsx            # Home page
├── component/
│   ├── booking/            # Booking form, edit/delete concert actions, user bookings
│   ├── concert/            # All concerts grid view
│   ├── homepage/           # Banner, WhyChooseUs, CTA, AllBands
│   └── shared/             # Navbar and Footer
├── lib/
│   ├── action.ts           # Backend API fetch helpers
│   ├── auth-client.ts      # Better Auth React client & JWT client
│   ├── auth.ts             # Better Auth server configuration with MongoDB adapter
│   └── config.ts           # Shared API base URL configuration
├── proxy.ts                # Auth check redirecting unauthenticated users from /your-booking
└── type.ts                 # Shared TypeScript types (Concert, NewConcert, IBookingInfo)
```
