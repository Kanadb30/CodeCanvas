# CodeCanvas Blog - Project To-Do List

A comprehensive checklist for building a Next.js 14 personal multi-page blog website.

---

## Phase 1: Project Setup & Configuration

- [x] Initialize Next.js 14 project with App Router and TypeScript
- [x] Install and configure Tailwind CSS
- [x] Install core dependencies:
  - [x] `next-auth` (authentication)
  - [x] `@vercel/postgres` + `drizzle-orm` (database)
  - [x] `anime.js` (animations)
  - [x] `react-markdown` + `remark-gfm` + `rehype-raw` (markdown rendering)
  - [x] `shiki` or `prism` (code highlighting)
  - [x] `@uiw/react-md-editor` (markdown editor)
  - [x] `lucide-react` (icons)
  - [x] `bcrypt` (password hashing)
- [x] Set up project folder structure
- [x] Create environment variables template (`.env.example`)
- [x] Configure `tailwind.config.ts` with custom fonts (sans-serif + monospace)

---

## Phase 2: Database Setup (Drizzle ORM + Vercel Postgres)

- [x] Create Drizzle schema file (`db/schema.ts`)
  - [x] Define `posts` table:
    - `id` (primary key)
    - `slug` (unique)
    - `title`
    - `content` (markdown string)
    - `category` (enum: "Code Forge", "Reel & Play", "Byte Rambles")
    - `tags` (string array)
    - `date` (timestamp)
    - `pinned` (boolean)
    - `excerpt` (optional)
- [x] Create Drizzle config (`drizzle.config.ts`)
- [x] Set up database connection utility (`db/index.ts`)
- [ ] Write migration instructions in README

---

## Phase 3: Global Layout & Styling

- [x] Create global CSS with "coder" theme:
  - [x] Light theme base (white/gray + accent color like teal/purple)
  - [x] Subtle grid/accent lines
  - [x] Sans-serif primary font + monospace for code/headings
- [x] Build global Header component:
  - [x] Site name/logo ("CodeCanvas" or chosen name)
  - [x] Navigation links (Home, Code Forge, Reel & Play, Byte Rambles, Search, Docs)
  - [x] Global search bar
- [x] Build Footer component:
  - [x] Copyright text
  - [x] GitHub link
  - [x] Subtle animation
- [x] Create root layout (`app/layout.tsx`)
- [x] Set up metadata (site title, description, etc.)

---

## Phase 4: Animation Setup (anime.js)

- [ ] Create animation utility/hooks
- [ ] Set up page transition animations (smooth fades, slides)
- [ ] Create reusable hover effect components
- [ ] Implement scroll-triggered animations (scale-ins, reveals)

---

## Phase 5: Homepage (`/`)

- [x] Create homepage (`app/page.tsx`)
- [x] Build "Who I Am" hero section:
  - [x] Profile avatar (GitHub avatar URL)
  - [x] Bio text: "Kanad Bajpai – Technology enthusiast passionate about AI/ML, Cybersecurity, and building efficient algorithms and secure systems."
- [x] Build "Pinned Posts" grid section:
  - [x] Fetch pinned posts from database (max 6)
  - [x] Create blog card component (title, excerpt, date, tags, thumbnail)
- [x] Apply anime.js entrance animations

---

## Phase 6: Blog Category Pages

### Code Forge (`/forge`) - Tech & Studies
- [x] Create category page (`app/forge/page.tsx`)
- [x] Fetch posts with category "Code Forge"
- [x] Display blog cards grid
- [x] Add tag filter functionality

### Reel & Play (`/reel`) - Entertainment Reviews
- [x] Create category page (`app/reel/page.tsx`)
- [x] Fetch posts with category "Reel & Play"
- [x] Display blog cards grid
- [x] Add tag filter functionality

### Byte Rambles (`/rambles`) - Random/Personal
- [x] Create category page (`app/rambles/page.tsx`)
- [x] Fetch posts with category "Byte Rambles"
- [x] Display blog cards grid
- [x] Add tag filter functionality

---

## Phase 7: Individual Blog Post Page (`/blog/[slug]`)

- [x] Create dynamic blog page (`app/blog/[slug]/page.tsx`)
- [x] Fetch post by slug
- [x] Render Markdown/MDX with:
  - [x] Beautiful typography
  - [x] Code syntax highlighting (shiki/prism)
  - [x] Responsive images
  - [x] Table support
  - [x] GitHub-flavored markdown features
- [x] Display metadata (title, date, category badge, tags, read time)
- [x] Add anime.js reveal animations

---

## Phase 8: Authentication (NextAuth.js)

- [x] Set up NextAuth.js configuration (`app/api/auth/[...nextauth]/route.ts`)
- [x] Configure Credentials provider
- [x] Hardcode user credentials:
  - Email: `kanadb@iitbhilai.ac.in`
  - Password: `Arpan306@` (hashed with bcrypt)
- [x] Set up secure session cookies
- [x] Create auth utility functions

---

## Phase 9: Admin Pages (Protected Routes)

### Login Page (`/admin/login`)
- [x] Create login page with email/password form
- [x] Modern, clean design
- [x] Add anime.js subtle effects
- [x] Handle authentication errors

### Admin Dashboard (`/admin`)
- [x] Create protected admin layout
- [x] Redirect to login if not authenticated
- [x] List all blog posts
- [x] Add "Pin/Unpin" toggle button for each post
- [x] Enforce max 6 pinned posts limit

### New Blog Page (`/admin/new`)
- [x] Create "Add New Blog" form:
  - [x] Category dropdown (Code Forge, Reel & Play, Byte Rambles)
  - [x] Title input
  - [x] Tags input (comma-separated or chip multi-select)
  - [x] Large Markdown editor (`@uiw/react-md-editor`)
    - [x] Live preview support
    - [x] Code blocks
    - [x] Image insertion via URL
    - [x] Bold/italic/lists/links
- [x] Live preview pane beside editor
- [x] Submit button with server action to save post
- [x] Revalidate cache after creation

---

## Phase 10: Search Functionality

- [x] Create Search page/modal (`app/search/page.tsx`)
- [x] Implement search bar with autocomplete suggestions
  - [x] Match by title
  - [x] Match by tags
- [x] Add tag filter options
- [x] Display 5-10 most-used/recent tags as clickable chips
- [x] Show search results as blog cards
- [x] Integrate search bar in global header

---

## Phase 11: Documentation Page (`/docs`)

- [x] Create Markdown guide page (`app/docs/page.tsx`)
- [x] Document how to write blog content:
  - [x] Code blocks (```language)
  - [x] Images (![]())
  - [x] Hyperlinks
  - [x] Headings
  - [x] Lists
  - [x] Tables
- [x] Include live examples
- [x] Add anime.js reveal animations

---

## Phase 12: Server Actions & API

- [x] Create server actions for:
  - [x] Create new blog post
  - [ ] Update blog post
  - [x] Delete blog post
  - [x] Toggle pin status
  - [x] Search posts
  - [x] Get posts by category
  - [x] Get pinned posts
- [x] Implement proper revalidation after mutations

---

## Phase 13: Deployment Preparation

- [ ] Create `vercel.json` (if needed)
- [ ] Verify build settings work correctly
- [x] Create comprehensive `README.md`:
  - [x] Project overview
  - [x] One-click Vercel deploy button instructions
  - [x] Required environment variables:
    - `DATABASE_URL`
    - `NEXTAUTH_SECRET`
  - [x] How to set up Vercel Postgres
  - [x] Migration/seed instructions
- [ ] Test production build locally

---

## Phase 14: Testing & Polish

- [ ] Test all pages are responsive
- [ ] Verify all animations work smoothly
- [ ] Test authentication flow
- [ ] Test blog creation/editing workflow
- [ ] Test search functionality
- [ ] Test category filtering
- [ ] Test pin/unpin functionality
- [ ] Cross-browser testing
- [ ] Fix any bugs or issues

---

## Tech Stack Reference

| Technology | Purpose |
|------------|---------|
| Next.js 14 (App Router) | Framework |
| Tailwind CSS | Styling |
| TypeScript | Type safety |
| NextAuth.js | Authentication |
| @vercel/postgres + Drizzle ORM | Database |
| anime.js | Animations |
| react-markdown + remark-gfm + rehype-raw | Markdown rendering |
| shiki / prism | Code highlighting |
| @uiw/react-md-editor | Markdown editor |
| lucide-react | Icons |
| bcrypt | Password hashing |

---

## Environment Variables Required

```env
DATABASE_URL=your_vercel_postgres_url
NEXTAUTH_SECRET=your_random_secret_key
NEXTAUTH_URL=http://localhost:3000
```

---

**Good luck building CodeCanvas! 🚀**
