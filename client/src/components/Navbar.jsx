import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, MousePointer2, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import { EASE_OUT } from '../lib/motion.js';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Training' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  initials = 'SV',
  name = 'Soumya Verma',
  activeSection,
  cursorEnabled,
  onToggleCursor,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary Navigation"
            className={`flex items-center justify-between rounded-2xl transition-all duration-300 ${
              scrolled
                ? 'glass-nav px-4 py-2 shadow-lg shadow-obsidian/35 sm:px-5'
                : 'bg-transparent px-2 py-2'
            }`}
          >
            {/* Personal Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              aria-label={`${name} Home`}
              className="group flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-rosebrand"
            >
              <span
                className={`flex items-center justify-center rounded-xl border border-rosebrand/45 bg-gradient-to-br from-[#DA7B93] to-[#367D8A] font-display font-bold text-white shadow-glow-rose transition-all duration-300 group-hover:scale-105 ${
                  scrolled ? 'h-8 w-8 text-sm' : 'h-9 w-9 text-base'
                }`}
              >
                {initials}
              </span>
              <span className="hidden font-display text-sm font-semibold tracking-wide text-[#1C3334] dark:text-white sm:inline">
                {name}
              </span>
            </a>

            {/* Desktop Links */}
            <ul className="hidden items-center gap-0.5 lg:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`group relative rounded-lg px-3.5 py-2 text-[13px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rosebrand ${
                        isActive
                          ? 'text-rosebrand-deep dark:text-rosebrand'
                          : 'text-[#2F4454] hover:text-tealbg-medium dark:text-white/80 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute bottom-1 left-3.5 right-3.5 h-[2px] origin-left rounded-full bg-tealbg-medium transition-transform duration-300 ${
                          isActive ? 'scale-x-0' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                      {isActive && (
                        <motion.span
                          layoutId="activeNavUnderline"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-rosebrand"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleCursor}
                title={cursorEnabled ? 'Disable custom cursor' : 'Enable custom cursor'}
                aria-label={cursorEnabled ? 'Disable custom cursor' : 'Enable custom cursor'}
                aria-pressed={cursorEnabled}
                className={`hidden h-9 w-9 items-center justify-center rounded-xl border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-rosebrand xl:inline-flex ${
                  cursorEnabled
                    ? 'border-rosebrand/60 bg-rosebrand/20 text-rosebrand'
                    : 'border-[#2F4454]/20 bg-white/75 text-[#1C3334] hover:text-rosebrand dark:border-white/15 dark:bg-[#2F4454]/55 dark:text-white/80 dark:hover:text-white'
                }`}
              >
                <MousePointer2 className="h-4 w-4" />
              </button>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#2F4454]/20 bg-white/75 text-[#1C3334] transition hover:border-rosebrand/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-rosebrand dark:border-white/15 dark:bg-[#2F4454]/55 dark:text-white lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-obsidian/65 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav-drawer"
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="fixed bottom-0 right-0 top-0 z-50 flex w-72 flex-col justify-between border-l border-rosebrand/25 bg-lightbg-primary p-6 shadow-2xl dark:bg-[#1C3334] lg:hidden"
              aria-label="Mobile Navigation"
            >
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#DA7B93] to-[#367D8A] font-display text-sm font-bold text-white">
                      {initials}
                    </span>
                    <span className="font-display text-base font-bold text-[#1C3334] dark:text-white">
                      Navigation
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#2F4454]/20 text-[#1C3334] dark:border-white/15 dark:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <ul className="flex flex-col gap-1.5">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    return (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * idx, ease: EASE_OUT }}
                      >
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.id);
                          }}
                          className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                            isActive
                              ? 'border border-rosebrand/45 bg-rosebrand/15 text-rosebrand-deep dark:text-white'
                              : 'text-[#2F4454] hover:bg-[#376E6F]/15 dark:text-white/80 dark:hover:bg-white/[0.06] dark:hover:text-white'
                          }`}
                        >
                          <span>{item.label}</span>
                          {isActive && <span className="h-1.5 w-1.5 rounded-full bg-rosebrand" />}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              <p className="border-t border-[#2F4454]/15 pt-4 font-mono text-[11px] text-[#2F4454]/70 dark:border-white/10 dark:text-white/60">
                {name} • Software Developer
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
