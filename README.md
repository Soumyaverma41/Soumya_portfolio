# Soumya — Full-Stack Animated MERN Portfolio


- **`/client`** — React 18, Vite, React Router, Tailwind CSS, Framer Motion, Lucide Icons
- **`/server`** — Node.js, Express, Mongoose (MongoDB), Zod validation, Helmet, CORS, `express-rate-limit`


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
