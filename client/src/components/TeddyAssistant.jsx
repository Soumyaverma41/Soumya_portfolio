import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, FolderKanban, Mail, User, X } from 'lucide-react';
import TeddyMascot from './TeddyMascot.jsx';
import { EASE_OUT } from '../lib/motion.js';

const ASSISTANT_MESSAGES = [
  'Hey! Welcome to my portfolio!',
  'Want to explore my projects?',
  'Interested in my technical skills?',
  "Let's connect!",
];

const QUICK_LINKS = [
  { id: 'about', label: 'About Me', icon: User },
  { id: 'skills', label: 'My Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function TeddyAssistant() {
  const [open, setOpen] = useState(false);
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    if (!open) return undefined;
    const timer = setInterval(() => {
      setMsgIdx((prev) => (prev + 1) % ASSISTANT_MESSAGES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [open]);

  const navigate = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Compact Navigation Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="assistant-panel"
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            role="dialog"
            aria-label="Portfolio navigation assistant"
            className="gradient-border w-[290px] overflow-hidden rounded-3xl bg-white/95 shadow-2xl shadow-obsidian/50 backdrop-blur-2xl dark:bg-[#1C3334]/95 sm:w-[310px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2F4454]/15 bg-[#2F4454]/10 px-4 py-3 dark:border-white/10 dark:bg-[#2E151B]/55">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-rosebrand/60 bg-[#1C3334]">
                  <TeddyMascot pose="avatar" size={32} label="Teddy assistant avatar" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#1C3334] dark:text-white">
                    Teddy Buddy
                  </p>
                  <p className="font-mono text-[10px] text-rosebrand">Portfolio Guide</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close teddy assistant"
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-[#2F4454] transition hover:bg-rosebrand/15 hover:text-rosebrand dark:text-white/70 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Rotating Welcome Messages */}
            <div className="p-4">
              <div className="mb-4 rounded-2xl border border-rosebrand/25 bg-rosebrand/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#1C3334] dark:text-white">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={msgIdx}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                  >
                    {ASSISTANT_MESSAGES[msgIdx]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-[#2F4454]/70 dark:text-white/60">
                Quick Navigation
              </p>

              <div className="grid grid-cols-2 gap-2">
                {QUICK_LINKS.map((link) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => navigate(link.id)}
                      className="flex items-center gap-2 rounded-xl border border-[#376E6F]/25 bg-[#376E6F]/10 px-3 py-2.5 text-xs font-semibold text-[#1C3334] transition hover:border-rosebrand/60 hover:bg-rosebrand/20 dark:border-[#376E6F]/55 dark:bg-[#2F4454]/60 dark:text-white dark:hover:border-rosebrand/70"
                    >
                      <Icon className="h-3.5 w-3.5 text-rosebrand" />
                      <span>{link.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Circular Teddy Trigger 
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        animate={open ? { rotate: 0 } : { y: [0, -5, 0] }}
        transition={{ duration: 3.4, repeat: open ? 0 : Infinity, ease: 'easeInOut' }}
        aria-label={open ? 'Close teddy portfolio assistant' : 'Open teddy portfolio assistant'}
        aria-expanded={open}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-rosebrand bg-[#1C3334] shadow-[0_12px_30px_rgba(1,0,1,0.55),0_0_24px_rgba(218,123,147,0.35)] transition hover:border-rosebrand-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-rosebrand"
      >
        <TeddyMascot pose="avatar" size={44} label="Open Teddy assistant" />
        {!open && (
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#1C3334] bg-rosebrand"
          />
        )}
      </motion.button>*/}
    </div>
  );
}
