# 🎨 CodeCanvas

> *A modern, elegant personal blog for developers and creators*

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Kanadb30/codecanvas)

## ✨ What Makes CodeCanvas Different

CodeCanvas isn't just another blog platform — it's a **developer-first** publishing experience designed with love for the craft.

### 🚀 Why Choose CodeCanvas?

| Feature | CodeCanvas | Traditional Blogs |
|---------|------------|-------------------|
| **Markdown-Native** | Full GFM support with live preview | Limited or plugin-based |
| **Code-First Design** | Syntax highlighting, code blocks built-in | Often an afterthought |
| **Admin-Only Docs** | Private writing guide for owners | Usually public or missing |
| **Pinned Posts** | Curate up to 6 featured posts | Typically just "sticky" |
| **Category-Focused** | Three distinct content pillars | Generic tagging |
| **Modern Stack** | Next.js 14, React 19, Vercel Postgres | Often outdated tech |
| **Zero Config Deploy** | One-click Vercel deployment | Complex setup required |

---

## 🎯 Content Pillars

CodeCanvas organizes your thoughts into three distinct categories:

### ⚡ Code Forge `/forge`
Technical deep-dives, tutorials, and programming insights. Perfect for documenting your learning journey in AI/ML, cybersecurity, algorithms, and more.

### 🎬 Reel & Play `/reel`
Movie reviews, game recommendations, and entertainment musings. Share your takes on the latest releases or hidden gems.

### ☕ Byte Rambles `/rambles`
Personal reflections, random thoughts, and life updates. The space where you can be authentically yourself.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router, React 19)
- **Styling**: Tailwind CSS 4 with custom coder theme
- **Database**: Vercel Postgres + Drizzle ORM
- **Auth**: NextAuth.js with secure credentials
- **Editor**: MDEditor with live preview
- **Fonts**: Inter (body) + JetBrains Mono (code) + Dancing Script (signature)
- **Icons**: Lucide React

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/Kanadb30/codecanvas.git
cd codecanvas
npm install
```

### 2. Environment Setup

Create `.env.local` from the example:

```bash
cp .env.example .env.local
```

Then configure your environment variables:

```env
# Database (Vercel Postgres or Neon)
DATABASE_URL=postgresql://user:pass@host/db

# NextAuth
NEXTAUTH_SECRET=your-32-char-secret
NEXTAUTH_URL=http://localhost:3000

# Admin Credentials
ADMIN_EMAIL=your-email@example.com
ADMIN_PASSWORD_HASH=$2b$10$your-bcrypt-hash
```

**Generate a password hash:**
```bash
node -e "console.log(require('bcryptjs').hashSync('your-password', 10))"
```

### 3. Database Setup

```bash
npm run db:push
```

### 4. Start Development

```bash
npm run dev
```

Visit **http://localhost:3000** 🎉

---

## 🔐 Admin Access

Access the admin panel at `/admin/login` using the credentials you configured in `.env.local`.

> ⚠️ **Security Note**: Admin credentials are stored as environment variables. Never commit `.env.local` to version control.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── admin/       # Dashboard, login, new post
│   ├── api/auth/    # NextAuth configuration
│   ├── blog/[slug]/ # Dynamic post pages
│   ├── forge/       # Tech category
│   ├── reel/        # Entertainment category
│   ├── rambles/     # Personal category
│   ├── search/      # Search functionality
│   └── docs/        # Admin-only markdown guide
├── components/      # Header, Footer, etc.
├── db/              # Drizzle schema & config
└── lib/             # Server actions
```

---

## 🎨 Design Philosophy

- **Light Mode First**: Clean, distraction-free reading
- **Code Aesthetics**: Monospace headings, syntax highlighting
- **Subtle Animations**: Smooth fades and hovers
- **Responsive**: Beautiful on all devices
- **Accessible**: Semantic HTML, proper contrast

---

## 📦 Deploy to Vercel

1. Push to GitHub
2. Import in Vercel
3. Add environment variables (including `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH`)
4. Deploy! ✨

---

## 📄 License

MIT © Kanad Bajpai

---

<p align="center">
  Made with ❤️ by <strong>Kanad</strong>
</p>
