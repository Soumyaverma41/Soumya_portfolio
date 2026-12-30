import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import AmbientBackground from './components/AmbientBackground.jsx';
import SplashScreen from './components/SplashScreen.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import TeddyAssistant from './components/TeddyAssistant.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import TeddyMascot from './components/TeddyMascot.jsx';
import { useActiveSection } from './hooks/useActiveSection.js';
import { usePortfolioData } from './hooks/usePortfolioData.js';
import { EASE_OUT } from './lib/motion.js';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];

function PortfolioPage({ profile, projects }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
    >
      <Hero profile={profile} />
      <About profile={profile} />
      <Skills skills={profile?.skills} />
      <Projects projects={projects} />
      <Experience training={profile?.training} />
      <Education education={profile?.education} />
      <Contact profile={profile} />
    </motion.main>
  );
}

function NotFoundPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex min-h-screen flex-col items-center justify-center px-4 text-center"
    >
      <TeddyMascot pose="wave" size={160} label="Lost teddy bear" />
      <p className="mt-2 font-mono text-sm uppercase tracking-[0.25em] text-rosebrand">Error 404</p>
      <h1 className="mt-2 gradient-text font-display text-4xl font-bold sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#2F4454] dark:text-white/75">
        Teddy couldn&apos;t find that page. Let&apos;s head back home!
      </p>
      <a
        href="/"
        className="mt-7 rounded-2xl bg-gradient-to-r from-[#DA7B93] to-[#367D8A] px-6 py-3 text-sm font-semibold text-white shadow-glow-rose transition hover:brightness-110"
      >
        Return Home
      </a>
    </motion.main>
  );
}

export default function App() {
  const location = useLocation();
  const { profile, projects } = usePortfolioData();
  const activeSection = useActiveSection(SECTION_IDS);

  const [showSplash, setShowSplash] = useState(true);
  const [cursorEnabled, setCursorEnabled] = useState(() => {
    try {
      return localStorage.getItem('portfolio-cursor') === 'true';
    } catch {
      return false;
    }
  });

  const handleSplashDone = useCallback(() => setShowSplash(false), []);

  const handleToggleCursor = () => {
    setCursorEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('portfolio-cursor', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    if (profile?.name) {
      document.title = `${profile.name} — ${profile.title || 'Full Stack Developer'}`;
    }
  }, [profile]);

  return (
    <div className="relative min-h-screen text-[#1C3334] dark:text-white">
      <AmbientBackground />
      <SplashScreen
        visible={showSplash}
        onComplete={handleSplashDone}
        name={profile?.name || 'Soumya Verma'}
      />
      <CustomCursor enabled={cursorEnabled} />
      <ScrollProgress />
      <TeddyAssistant />

      <Navbar
        initials={profile?.initials || 'SV'}
        name={profile?.name || 'Soumya Verma'}
        activeSection={activeSection}
        cursorEnabled={cursorEnabled}
        onToggleCursor={handleToggleCursor}
      />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PortfolioPage profile={profile} projects={projects} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>

      <Footer profile={profile} />
    </div>
  );
}
