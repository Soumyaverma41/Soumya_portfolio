import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TeddyMascot from './TeddyMascot.jsx';
import { EASE_OUT } from '../lib/motion.js';

export default function SplashScreen({ visible, onComplete, name = 'Soumya Verma' }) {
  useEffect(() => {
    if (!visible) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => onComplete(), reduced ? 180 : 1200);
    return () => clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: EASE_OUT } }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-gradient-to-br from-[#1C3334] via-[#243B44] to-[#2E151B]"
          aria-label="Loading portfolio"
          role="status"
        >
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-rosebrand/20 blur-[110px]" />

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.08, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="relative flex flex-col items-center gap-4"
          >
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-rosebrand/70 bg-[#1C3334] shadow-glow-rose">
              <TeddyMascot pose="avatar" size={76} label="Welcome Teddy" />
            </div>

            <div className="text-center">
              <p className="font-display text-xl font-bold tracking-wide text-white">{name}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.24em] text-rosebrand">
                Welcome to my portfolio
              </p>
            </div>

            <div className="h-[3px] w-40 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.05, ease: EASE_OUT }}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#DA7B93] via-[#E89EB0] to-[#367D8A]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
