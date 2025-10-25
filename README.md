# LinkFolio - Personal Link-in-Bio Application

## Overview & Core Purpose 🎯

**LinkFolio** is a personal link-in-bio application. It allows a user to sign up, manage a list of their personal links (GitHub, X, portfolio, etc.), and share them on a single, clean, public profile page.

The **learning objective** of this project is to serve as a comprehensive, "real-world" exercise that connects all the technologies you've learned. It is simple in scope but technically deep, forcing you to touch every part of a modern full-stack application.

## Core Features (User Stories) 📝

* **User Authentication:**
    * As a new user, I can sign up using a social provider (e.g., Google or GitHub).
    * As an existing user, I can log in and log out.
* **Profile Management:**
    * As a logged-in user, I can navigate to a private dashboard.
    * As a new user, I can set my unique, public username (e.g., `linkfolio.com/username`).
* **Link Management (CRUD):**
    * As a logged-in user, I can add a new link (with a title and a URL).
    * As a logged-in user, I can see a list of all my existing links on my dashboard.
    * As a logged-in user, I can edit the title or URL of an existing link.
    * As a logged-in user, I can delete one of my links.
* **Public Profile Page:**
    * As a visitor, I can navigate to a user's public page (e.g., `linkfolio.com/adarsh`) and see their list of links.

## Tech Stack 🛠️

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Database:** SQLite (for development) / PostgreSQL (for potential deployment)
* **ORM:** Prisma
* **Authentication:** NextAuth.js
* **UI:** TailwindCSS + Shadcn/UI
* **Deployment:** Docker (using `docker-compose`)

## Feature-to-Technology Mapping (The "How") 🗺️

This section shows how each feature uses a specific part of your tech stack.

| Feature                 | Technology & Logic (How it works)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| :---------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **User Login** | **NextAuth.js**: Set up the `[...nextauth]` route handler. Configure the `PrismaAdapter` to automatically create users in your database when they sign in with a provider.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Protected Dashboard** | **Next.js Middleware**: `middleware.ts` checks for a valid session. If the user is not logged in and tries to access `/dashboard`, it redirects them to the login page.                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Public Profile Page** | **Next.js Dynamic Route**: Create `app/[username]/page.tsx`. This **Server Component** gets the `username` from the URL, uses **Prisma** to fetch the user and their links (`db.user.findUnique({ where: { username }, include: { links: true } })`), and renders the list.                                                                                                                                                                                                                                                                                                                                                                         |
| **Dashboard Page** | **NextAuth.js + Prisma**: Protected **Server Component** at `app/dashboard/page.tsx`. Uses `auth()` from NextAuth.js to get the session, uses `session.user.id` to fetch *only their links* via **Prisma** (`db.link.findMany({ where: { userId: session.user.id } })`), and renders the links (potentially passing them to Client Components).                                                                                                                                                                                                                                                                                                           |
| **Add/Edit/Delete Links** | **Next.js Server Actions**: Create `<form>` (**Client Component**) for adding/editing. Form's `action` calls a **Server Action** (e.g., `addLink`) defined in `lib/actions.ts`. The `addLink` function runs on the server, gets the session via `auth()`, validates data, uses **Prisma** to create/update/delete the link (`db.link.create/update/delete(...)`), and calls `revalidatePath('/dashboard')`. |
| **Deployment** | **Docker + Docker Compose**: Define `Dockerfile` to build the Next.js app. Define `docker-compose.yml` with services for the `app` (Next.js) and potentially `db` (if using PostgreSQL in Docker, or just mount a volume for SQLite).                                                                                                                                                                                                                                                                                                                                                                                                                  |

## Database Schema (`prisma/schema.prisma`) 📜

This is the blueprint for your data, connecting NextAuth.js and your `Link` model.

```prisma
// This is your Prisma schema file
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite" // Changed for initial development
  url      = env("DATABASE_URL")
}

// NextAuth.js required models
// These are used by the PrismaAdapter to store user data

model User {
  id            String    @id @default(cuid())
  name          String?
  email         String?   @unique
  emailVerified DateTime?
  image         String?

  // 👇 YOUR CUSTOM FIELD
  username      String?   @unique // The user's public URL handle

  accounts      Account[]
  sessions      Session[]

  // 👇 YOUR CUSTOM RELATION
  // Links this user to their list of links
  links         Link[]
}

model Account {
  id                 String  @id @default(cuid())
  userId             String
  type               String
  provider           String
  providerAccountId  String
  refresh_token      String?
  access_token       String?
  expires_at         Int?
  token_type         String?
  scope              String?
  id_token           String?
  session_state      String?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
}

// --- YOUR CUSTOM MODEL ---

model Link {
  id        String   @id @default(cuid())
  title     String
  url       String
  createdAt DateTime @default(now())
  // Optional fields you might add later:
  // icon      String? // For an emoji or icon identifier
  // order     Int?    // For drag-and-drop reordering
  // clicks    Int     @default(0) // For basic click tracking

  // --- Relation Field ---
  // This field links this Link back to a specific User
  userId String
  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)

  // This tells Prisma to create an index on the userId field
  // for faster lookups.
  @@index([userId])
}
```

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
