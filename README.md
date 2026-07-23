# Civic Portal

> **A modern municipal services website** built on Next.js 14 (App Router) consuming a headless WordPress CMS via WPGraphQL. Demonstrates ADA/WCAG 2.1 AA accessibility, Core Web Vitals optimization, and a full design system — all backed by a real WordPress custom post type plugin.

[![CI](https://github.com/koushik/civic-portal/actions/workflows/ci.yml/badge.svg)](https://github.com/koushik/civic-portal/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![WordPress](https://img.shields.io/badge/WordPress-6.5-blue?logo=wordpress)
![WPGraphQL](https://img.shields.io/badge/WPGraphQL-1.x-orange)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)  
2. [Quick Start](#quick-start)  
3. [WordPress Backend Setup](#wordpress-backend-setup)  
4. [WordPress Admin Workflow](#wordpress-admin-workflow-non-technical-guide)  
5. [Frontend Setup](#frontend-setup)  
6. [Design System & Style Guide](#design-system--style-guide)  
7. [Pages & Features](#pages--features)  
8. [Accessibility (WCAG 2.1 AA)](#accessibility-wcag-21-aa)  
9. [SEO](#seo)  
10. [Architecture Decisions](#architecture-decisions)  
11. [Project Structure](#project-structure)  

---

## Architecture Overview

```
┌─────────────────────────────────┐        ┌──────────────────────────────────┐
│   WordPress (Docker, port 8080) │        │  Next.js 14 (App Router, port 3000)│
│                                 │        │                                    │
│  ┌─────────────────────────┐    │        │  ┌─────────────────────────────┐   │
│  │  civic-headless theme   │    │        │  │  Server Components (RSC)    │   │
│  │  (redirects FE → Next)  │    │  HTTP  │  │  ApolloClient → WPGraphQL  │   │
│  ├─────────────────────────┤    │◄──────►│  ├─────────────────────────────┤   │
│  │  civic-departments      │    │        │  │  Client Components          │   │
│  │  plugin (PHP)           │    │        │  │  (search, forms, mobile nav)│   │
│  │  - department CPT       │    │        │  ├─────────────────────────────┤   │
│  │  - city_service CPT     │    │        │  │  Tailwind + Design System   │   │
│  │  - service_category tax │    │        │  │  Components                 │   │
│  ├─────────────────────────┤    │        │  └─────────────────────────────┘   │
│  │  WPGraphQL plugin       │    │        └──────────────────────────────────┘
│  │  /graphql endpoint      │    │
│  └─────────────────────────┘    │
└─────────────────────────────────┘
         MySQL 8 (Docker)
```

**Key design choices:**  

| Decision | Choice | Why |
|---|---|---|
| WP API | WPGraphQL | Precise field selection, typed schema, no over-fetching |
| Repo | Monorepo | Shared README, cross-linked documentation |
| Rendering | RSC + selective `"use client"` | Max performance, SEO-friendly, minimal JS |
| Fallback | Static fallback data | App works without WordPress running |
| Docs | README-based style guide | Fast, portable, no extra tools |

---

## Quick Start

### Prerequisites

- **Docker Desktop** ≥ 4.x  
- **Node.js** ≥ 20  
- **npm** ≥ 10  

### 1. Clone the repo

```bash
git clone https://github.com/koushik/civic-portal.git
cd civic-portal
```

### 2. Start WordPress (Docker)

```bash
cd backend
chmod +x setup.sh
docker compose up -d
```

Wait ~60 seconds for WordPress to install, then run the seed script:

```bash
docker compose run --rm wpcli
```

This will:
- Activate WPGraphQL plugin  
- Activate the `civic-departments` custom plugin  
- Activate the `civic-headless` theme  
- Seed 6 departments, 8 city services, and 8 news posts  

**Verify:** Open `http://localhost:8080/graphql` — you should see the GraphQL Playground.  
**Admin:** `http://localhost:8080/wp-admin` → user: `admin` / password: `password`

### 3. Start the frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` 🎉

---

## WordPress Backend Setup

### Services (Docker Compose)

| Service | Port | Description |
|---|---|---|
| WordPress | 8080 | Main CMS (headless) |
| MySQL 8 | 3306 | Database |
| phpMyAdmin | 8081 | DB admin UI |
| WP-CLI | — | One-shot setup container |

### Docker commands

```bash
# Start all services
docker compose up -d

# View logs
docker compose logs -f wordpress

# Stop services
docker compose down

# Full reset (deletes all data)
docker compose down -v
```

### Custom Plugin: `civic-departments`

Located at `backend/plugins/civic-departments/civic-departments.php`.

The plugin registers:

- **`department`** post type — public, REST-enabled, WPGraphQL-enabled  
  - Meta fields: `department_head`, `department_phone`, `department_email`, `department_hours`, `department_address`  
  - Admin meta box with labeled fields  
  - Custom admin columns (Department Head, Phone)  

- **`city_service`** post type — searchable services  

- **`service_category`** taxonomy on city_service  

All fields are exposed to WPGraphQL via `register_graphql_field()` with typed resolvers.

---

## WordPress Admin Workflow (Non-Technical Guide)

> This section explains how a **non-technical city staff member** can manage content on the Civic Portal.

### Adding or Editing a Department

1. Log into WordPress Admin at `http://localhost:8080/wp-admin`  
2. In the left sidebar, click **Departments**  
3. Click **Add New** (or click an existing department to edit it)  
4. Fill in the **Title** (department name, e.g. "Public Works")  
5. Write the department description in the main content editor  
6. In the **Department Details** sidebar panel on the right, fill in:  
   - **Department Head** — full name and title  
   - **Phone Number** — main public phone  
   - **Email Address** — public-facing email  
   - **Office Hours** — e.g. "Mon–Fri 8 am – 5 pm"  
   - **Address** — leave blank to use City Hall address  
7. Optionally set a **Featured Image** (the department photo)  
8. Set **Status** to **Published** and click **Update**  

Changes appear on the website within seconds (Next.js ISR).

### Adding a News Post

1. Click **Posts → Add New**  
2. Write your headline as the **Title**  
3. Write the announcement in the **Content** editor  
4. Set **Category** (e.g. "Announcements", "Events")  
5. Click **Publish**  

### Adding a City Service

1. Click **City Services → Add New**  
2. Write the service name as the **Title**  
3. Write a short description in the **Content** editor  
4. Assign a **Service Category** in the right panel  
5. Click **Publish**  

---

## Frontend Setup

```bash
cd frontend
cp .env.example .env.local   # edit NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL
npm install
npm run dev                  # development server on :3000
npm run build                # production build
npm run start                # production server
npm run lint                 # ESLint
```

### Environment Variables

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL` | WPGraphQL endpoint | `http://localhost:8080/graphql` |
| `NEXT_PUBLIC_SITE_URL` | Frontend URL (for OG/sitemap) | `http://localhost:3000` |

---

## Design System & Style Guide

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `civic-600` | `#1B4F8A` | Primary brand, CTAs, links |
| `civic-700` | `#1e40af` | Hover states |
| `civic-50`  | `#eff6ff` | Light backgrounds |
| `amber-500` | `#F59E0B` | Accent, hero CTA |
| `amber-600` | `#d97706` | Accent hover |
| `slate-900` | `#0f172a` | Headings |
| `slate-700` | `#334155` | Body text |
| `slate-500` | `#64748b` | Muted / captions |
| `slate-200` | `#e2e8f0` | Borders |
| `white`     | `#ffffff` | Card surfaces |

All color combinations meet **WCAG 2.1 AA** contrast ratio ≥ 4.5:1:
- `civic-600` on white: **5.1:1** ✅  
- white on `civic-600`: **5.1:1** ✅  
- `amber-500` text on white: **3.0:1** ⚠️ (amber is used only for decorative/large text, never body text)  
- `slate-700` on white: **9.6:1** ✅  

### Typography

| Role | Font | Weight | Size |
|---|---|---|---|
| Display / Headings | Inter | 700–900 | 2xl – 6xl |
| Body | Inter | 400–500 | sm – base |
| UI Labels | Inter | 500–600 | xs – sm |
| Code | System monospace | 400 | sm |

### Component Library

| Component | File | Variants |
|---|---|---|
| `Button` | `components/ui/Button.tsx` | primary, secondary, ghost, danger |
| `Card` | `components/ui/Card.tsx` | static, interactive; sub-components: Header, Body, Footer |
| `Badge` | `components/ui/Badge.tsx` | primary, secondary, success, warning, error, neutral |
| `SearchInput` | `components/ui/SearchInput.tsx` | with/without clear button |
| `Pagination` | `components/ui/Pagination.tsx` | auto-ellipsis |
| `SkipLink` | `components/layout/SkipLink.tsx` | — |
| `Header` | `components/layout/Header.tsx` | desktop + mobile (keyboard-trapped) |
| `Footer` | `components/layout/Footer.tsx` | — |

---

## Pages & Features

| Page | Route | Data Source |
|---|---|---|
| Homepage | `/` | WPGraphQL (services + posts) |
| Departments list | `/departments` | WPGraphQL `departments` CPT |
| Department detail | `/departments/[slug]` | WPGraphQL by slug |
| Services (search) | `/services` | WPGraphQL `cityServices` CPT |
| Contact + map | `/contact` | Static (form) + OpenStreetMap |
| News list | `/news` | WPGraphQL `posts` |
| News detail | `/news/[slug]` | WPGraphQL by slug |

All pages **fall back gracefully** to static seed data when WordPress is offline, so the site always renders.

---

## Accessibility (WCAG 2.1 AA)

| Requirement | Implementation |
|---|---|
| Skip link | `<SkipLink>` → `#main-content`, visible on focus |
| Landmarks | `<header role="banner">`, `<main id="main-content">`, `<nav aria-label="…">`, `<footer role="contentinfo">` |
| Focus visible | `focus-visible:ring-2 focus-visible:ring-civic-600` on all interactive elements |
| Keyboard navigation | Full tab order, keyboard-trapped mobile menu with Escape to close |
| ARIA labels | All icon-only buttons, images, map iframe, form fields |
| Form validation | `aria-required`, `aria-invalid`, `aria-describedby` for inline errors, `aria-live` alerts |
| Color contrast | ≥ 4.5:1 for all text (verified above) |
| Alt text | All images via `next/image` with required `alt` prop |
| Time elements | `<time dateTime="…">` on all dates |
| Lists | Semantic `<ul role="list">` for card grids |
| Pagination | `aria-current="page"`, `aria-label` on prev/next, `aria-disabled` |
| Reduced motion | CSS `@media (prefers-reduced-motion: reduce)` disables all animations |
| High contrast | CSS custom properties adjust for `prefers-contrast: high` |

### Lighthouse CI Thresholds

```json
{
  "accessibility":  "> 0.95",
  "performance":    "> 0.90",
  "seo":            "> 0.95",
  "best-practices": "> 0.90"
}
```

---

## SEO

| Feature | Implementation |
|---|---|
| Per-page metadata | `generateMetadata()` in each `page.tsx` |
| Open Graph | `openGraph` in metadata |
| Twitter Cards | `twitter.card: "summary_large_image"` |
| sitemap.xml | `app/sitemap.ts` — dynamic, pulls all slugs from WPGraphQL |
| robots.txt | `app/robots.ts` — blocks WP admin |
| JSON-LD | `GovernmentOrganization` (homepage), `GovernmentOffice` (contact), `NewsArticle` (posts), `BreadcrumbList` (inner pages) |
| next/image | All images use `next/image` with explicit `width`/`height` to prevent CLS |
| Font optimization | `next/font/google` with `display: swap` |

---

## Project Structure

```
civic-portal/
├── frontend/                         # Next.js 14 App Router
│   ├── app/
│   │   ├── layout.tsx                # Root layout: fonts, metadata, SkipLink, Header, Footer
│   │   ├── page.tsx                  # Homepage
│   │   ├── not-found.tsx             # 404
│   │   ├── sitemap.ts                # Dynamic XML sitemap
│   │   ├── robots.ts                 # robots.txt
│   │   ├── globals.css               # Base CSS, design tokens, animations
│   │   └── (site)/                   # Route group (no extra layout)
│   │       ├── departments/
│   │       │   ├── page.tsx          # Department directory
│   │       │   └── [slug]/page.tsx   # Department detail
│   │       ├── services/
│   │       │   ├── page.tsx          # Services RSC shell
│   │       │   └── ServicesClient.tsx # Client-side search/filter
│   │       ├── news/
│   │       │   ├── page.tsx          # Paginated news
│   │       │   └── [slug]/page.tsx   # Article detail
│   │       └── contact/
│   │           ├── page.tsx          # Contact + map
│   │           └── ContactForm.tsx   # Accessible form (client)
│   ├── components/
│   │   ├── ui/                       # Button, Card, Badge, SearchInput, Pagination
│   │   └── layout/                   # Header, Footer, SkipLink
│   ├── lib/
│   │   ├── apollo-client.ts          # Server-side Apollo Client
│   │   └── graphql/queries.ts        # All WPGraphQL query documents
│   ├── types/wordpress.ts            # TypeScript types for WP data
│   └── tailwind.config.ts            # Design tokens
│
├── backend/
│   ├── docker-compose.yml            # WordPress + MySQL + phpMyAdmin
│   ├── setup.sh                      # WP-CLI seed script
│   ├── plugins/
│   │   └── civic-departments/        # Custom PHP plugin
│   │       └── civic-departments.php
│   └── themes/
│       └── civic-headless/           # Minimal headless theme
│           ├── functions.php
│           ├── style.css
│           └── index.php
│
├── .github/
│   └── workflows/ci.yml              # Type-check + lint + build + Lighthouse CI
├── lighthouserc.json                 # Lighthouse thresholds
└── README.md
```

---

## License

MIT — see [LICENSE](LICENSE).
