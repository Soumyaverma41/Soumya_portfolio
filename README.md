# Soumya — Full-Stack Animated MERN Portfolio

A full-stack animated portfolio website built as a **monorepo** with:

- **`/client`** — React 18, Vite, React Router, Tailwind CSS, Framer Motion, Lucide Icons
- **`/server`** — Node.js, Express, Mongoose (MongoDB), Zod validation, Helmet, CORS, `express-rate-limit`

---

## Project Structure

```text
Soumya_portfolio/
├── package.json              # Root scripts (concurrent dev, seed, build, start)
├── .gitignore
├── README.md
├── client/
│   ├── .env.example
│   ├── index.html            # SEO meta tags, Open Graph, favicon, anti-flash theme script
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js        # Dev proxy (/api -> http://localhost:5000)
│   ├── public/
│   │   └── favicon.svg
│   └── src/
│       ├── main.jsx          # Router, MotionConfig (reducedMotion="user"), ThemeProvider
│       ├── App.jsx           # Splash, CustomCursor, ScrollProgress, Navbar, Routes, Footer
│       ├── index.css         # Tailwind layers, glass utilities, reduced-motion & cursor rules
│       ├── context/
│       │   └── ThemeContext.jsx
│       ├── lib/
│       │   ├── api.js
│       │   └── motion.js
│       ├── hooks/
│       │   ├── useActiveSection.js
│       │   ├── usePortfolioData.js
│       │   └── useTypewriter.js
│       └── components/
│           ├── SplashScreen.jsx
│           ├── CustomCursor.jsx
│           ├── ScrollProgress.jsx
│           ├── SectionHeader.jsx
│           ├── StatusBanner.jsx
│           ├── Navbar.jsx
│           ├── Hero.jsx
│           ├── About.jsx
│           ├── Skills.jsx
│           ├── Projects.jsx
│           ├── Experience.jsx
│           ├── Contact.jsx
│           └── Footer.jsx
└── server/
    ├── .env.example
    ├── package.json
    └── src/
        ├── server.js         # Express entry point (Helmet, CORS, JSON parser, routes, errors)
        ├── seed.js           # Database seeder (reads seedData.json)
        ├── config/
        │   └── db.js
        ├── data/
        │   └── seedData.json # Edit this file with your own bio, skills, projects & timeline
        ├── models/
        │   ├── Project.js
        │   ├── Profile.js
        │   └── Message.js
        ├── middleware/
        │   ├── errorHandler.js
        │   ├── rateLimiter.js
        │   └── validate.js
        ├── controllers/
        │   ├── projectController.js
        │   ├── profileController.js
        │   └── contactController.js
        └── routes/
            ├── projectRoutes.js
            ├── profileRoutes.js
            └── contactRoutes.js
```

---

## Quick Start (Local Development)

### 1. Prerequisites
- **Node.js** v18+ (LTS recommended)
- **npm** v9+
- **MongoDB** — either a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster or a local MongoDB instance

### 2. Install Dependencies
From the root directory:

```bash
npm install
npm run install:all
```

### 3. Configure Environment Variables

**Server (`server/.env`)**:
Copy `server/.env.example` to `server/.env` and fill in your MongoDB connection string:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/portfolio?retryWrites=true&w=majority
CLIENT_ORIGIN=http://localhost:5173
```

**Client (`client/.env`)**:
Copy `client/.env.example` to `client/.env`. Leave `VITE_API_URL` blank in development so Vite proxies `/api` requests to `http://localhost:5000`:

```env
VITE_API_URL=
```

### 4. Customize Your Portfolio Content
Edit **`server/src/data/seedData.json`** to replace the sample placeholders with your own:
- Name, title, rotating hero roles, tagline, and bio
- Email, location, availability badge, and Resume PDF URL
- GitHub / LinkedIn / Twitter links
- Skills (name, category, level)
- Experience & Education timeline entries
- Projects (title, description, techStack, category, liveUrl, githubUrl, imageUrl, featured, order)

### 5. Seed the Database

```bash
npm run seed
```

### 6. Run in Development
Start both the Express API (`http://localhost:5000`) and Vite frontend (`http://localhost:5173`) together:

```bash
npm run dev
```

Or run them separately:
```bash
npm run dev:server
npm run dev:client
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Server & database connection health check |
| `GET` | `/api/profile` | Returns profile bio, skills, experience, stats & social links |
| `GET` | `/api/projects` | Returns projects sorted by `order` (supports `?featured=true` and `?category=...`) |
| `POST` | `/api/contact` | Validates input with Zod, rate-limits (5 req / 15 min / IP), and saves to MongoDB |

---

## Build for Production

```bash
npm run build
```

The optimized static bundle is output to `client/dist/`. To preview it locally:

```bash
npm run preview --prefix client
```

---

## Deployment Notes

### Database — MongoDB Atlas
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Under **Database Access**, create a database user with read/write permissions.
3. Under **Network Access**, allow your backend host IP (or `0.0.0.0/0` for dynamic cloud IPs).
4. Copy the connection string into `MONGODB_URI` and run `npm run seed` once pointing to Atlas.

### Backend — Render or Railway
1. Connect your GitHub repository.
2. Set the **Root Directory** to `server`.
3. **Build Command**: `npm install`
4. **Start Command**: `npm start`
5. Set environment variables:
   - `NODE_ENV=production`
   - `PORT=5000` (or leave default provided by the host)
   - `MONGODB_URI=<your-atlas-connection-string>`
   - `CLIENT_ORIGIN=https://your-frontend.vercel.app` (comma-separate multiple origins if needed)

### Frontend — Vercel or Netlify
1. Connect your GitHub repository.
2. Set the **Root Directory** to `client`.
3. **Build Command**: `npm run build`
4. **Output Directory**: `dist`
5. Set environment variable:
   - `VITE_API_URL=https://your-backend.onrender.com` (no trailing slash)
6. For SPA routing with React Router:
   - **Vercel**: automatically serves `index.html` or add `client/vercel.json` with a rewrite to `/index.html`.
   - **Netlify**: add `/* /index.html 200` in `client/public/_redirects`.

---

## Features Checklist
- [x] Monorepo structure (`/client` + `/server`)
- [x] Animated intro splash screen fading into the hero
- [x] Typewriter hero title effect
- [x] Optional toggleable smooth custom cursor (desktop fine pointers)
- [x] Dark / light theme toggle persisted in `localStorage`
- [x] Sticky glass navbar with active-section highlight & animated mobile drawer
- [x] Framer Motion scroll reveals, staggered entrances, hover micro-interactions
- [x] Respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` + CSS fallback)
- [x] Filterable skills grid with animated progress bars
- [x] Filterable projects grid with hover reveal overlay
- [x] Vertical experience & education timeline
- [x] Contact form with Zod validation, rate limiting, and animated success/error feedback
- [x] SEO meta tags, Open Graph tags, and SVG favicon


Live Project:https://soumya-portfolio-gamma.vercel.app
