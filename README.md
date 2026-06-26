# 🌍 Vibe — Social Mood Discovery Platform

> **Track 3: Million-scale global app** | Share your vibe. Find your people. Globally.
> Built for the **AWS x Vercel Hackathon**.

Vibe is a real-time, global social discovery platform. Users share their current vibe (mood, emoji, color, optional photo/song) and get matched with people worldwide feeling the exact same way. It features an interactive, live global vibe map, trending mood statistics, and AI-driven emotional sentiment matching.

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        Vercel Edge Network                    │
│  ┌────────────────────────────────────────────────────────┐  │
│  │              Next.js 14 (App Router + SSR)              │  │
│  │                                                        │  │
│  │  /              → Landing + Live Globe                 │  │
│  │  /auth/*        → Login / Register                     │  │
│  │  /feed          → Vibe Feed (discover others' vibes)   │  │
│  │  /post          → Create/Share your vibe               │  │
│  │  /map           → Full-screen global vibe map          │  │
│  │  /profile       → User profile + vibe history          │  │
│  │  /trending      → Trending moods & vibes               │  │
│  │  /api/*         → Serverless API routes                │  │
│  └───────────────────────┬────────────────────────────────┘  │
└──────────────────────────┼───────────────────────────────────┘
                           │
             ┌──────────────┼──────────────────┐
             │              │                  │
             ▼              ▼                  ▼
    ┌────────────────┐ ┌──────────┐  ┌─────────────────┐
    │  Aurora DSQL   │ │  AWS S3  │  │   OpenAI API    │
    │  (Multi-region │ │  (Vibe   │  │   (Mood         │
    │   PostgreSQL)  │ │  Photos) │  │    Analysis &   │
    │                │ │          │  │    Matching)    │
    │  • Users       │ └──────────┘  └─────────────────┘
    │  • Vibes       │
    │  • Matches     │
    │  • Streaks     │
    │  • Reactions   │
    │  • Follows     │
    └────────────────┘
```

### Why AWS Aurora DSQL?
* **Multi-Region Strong Consistency:** Immediate global visibility. A user posting a vibe in Tokyo is instantly visible to a user in London.
* **Serverless Scaling:** Handles dynamic scaling automatically when vibes go viral.
* **PostgreSQL-Compatible:** Enables complex queries for geo-position mappings and mood aggregations.

---

## 🛠️ Tech Stack

* **Frontend Framework:** Next.js 14 (App Router, Server Components)
* **Styling:** Vanilla CSS with custom properties (highly premium dark-mode, glassmorphism design)
* **Database & ORM:** AWS Aurora DSQL / PostgreSQL + Prisma ORM (using `@prisma/adapter-pg` driver)
* **Authentication:** NextAuth.js v5
* **Storage:** AWS S3 (vibe photo attachments)
* **Artificial Intelligence:** OpenAI API (caption mood analysis, regional vibe analysis, matching scoring)
* **Globe Projection:** HTML5 Canvas API + custom 2D Mercator projection mapping (highly performant alternative to WebGL)

---

## ⚙️ Setup & Installation

### 1. Clone & Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root of the project:
```env
# Database URL (Local Postgres or Aurora DSQL connection string)
DATABASE_URL="postgresql://user:password@localhost:5432/vibe?schema=public"

# NextAuth Configuration
NEXTAUTH_SECRET="your-32-byte-secret"
NEXTAUTH_URL="http://localhost:3000"

# OpenAI Configuration
OPENAI_API_KEY="sk-your-openai-key"

# AWS S3 Configurations
AWS_ACCESS_KEY_ID="your-access-key-id"
AWS_SECRET_ACCESS_KEY="your-secret-access-key"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="vibe-uploads"
```

### 3. Generate Database Client & Seed Data
Generate the Prisma client:
```bash
npx prisma generate
```

Push the database schema (creates tables):
```bash
npm run db:push
```

Seed the database with global mock profiles and vibe data:
```bash
npm run db:seed
```

### 4. Run Locally
```bash
npm run dev
```

The app will start at `http://localhost:3000`.

---

## 📈 Demo Credentials

You can log in to the seeded database using:
* **Email:** `demo@vibe.app`
* **Password:** `demo123`
