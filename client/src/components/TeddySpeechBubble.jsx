import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { EASE_OUT } from '../lib/motion.js';

export default function TeddySpeechBubble({ message, visible = true, className = '' }) {
  return (
    <AnimatePresence mode="wait">
      {visible && message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 10, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.94 }}
          transition={{ duration: 0.32, ease: EASE_OUT }}
          role="status"
          aria-live="polite"
          className={`relative max-w-[260px] rounded-2xl border border-rosebrand/45 bg-white/95 px-4 py-3 text-left text-xs font-medium leading-relaxed text-[#1C3334] shadow-glow-rose backdrop-blur-xl dark:bg-[#1C3334]/95 dark:text-white sm:text-[13px] ${className}`}
        >
          <span className="inline-flex items-start gap-2">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rosebrand" />
            <span>{message}</span>
          </span>
          {/* Speech bubble tail */}
          <span
            aria-hidden="true"
            className="absolute -bottom-2 left-8 h-4 w-4 rotate-45 border-b border-r border-rosebrand/45 bg-white/95 dark:bg-[#1C3334]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
