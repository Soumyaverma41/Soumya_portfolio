import { motion } from 'framer-motion';
import TeddyMascot from './TeddyMascot.jsx';
import { EASE_OUT, viewportConfig } from '../lib/motion.js';

export default function About() {
  return (
    <section id="about" className="relative py-12 sm:py-16 lg:py-[4.5rem]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="gradient-border card-teal relative overflow-hidden rounded-3xl px-7 py-12 text-center shadow-card-deep sm:px-12 sm:py-14"
        >
          {/* Subtle ambient glow accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-rosebrand/15 blur-[70px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-tealbg-medium/20 blur-[70px]"
          />

          {/* Small decorative teddy emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
            className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-rosebrand/50 bg-[#1C3334] shadow-glow-rose"
          >
            <TeddyMascot pose="avatar" size={50} label="Decorative teddy bear icon" />
          </motion.div>

          {/* Heading */}
          <h2 className="relative font-display text-3xl font-bold tracking-tight text-[#1C3334] dark:text-white sm:text-4xl">
            About <span className="gradient-text">Me</span>
          </h2>

          {/* Minimal accent divider */}
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#DA7B93] to-[#367D8A]"
          />

          {/* Concise 3–4 line professional summary */}
          <p className="relative mx-auto mt-7 max-w-2xl text-base leading-relaxed text-[#2F4454] dark:text-white/85 sm:text-lg sm:leading-8">
            I&apos;m a{' '}
            <span className="font-semibold text-[#1C3334] dark:text-white">
              Computer Science and PG-DAC graduate
            </span>{' '}
            specializing in{' '}
            <span className="font-semibold text-rosebrand-deep dark:text-rosebrand">
              MERN Stack development
            </span>
            , with hands-on experience building full-stack projects using{' '}
            <span className="font-medium text-tealbg-medium dark:text-[#7CC0CC]">
              React, Next.js, Node.js, Java, and modern databases
            </span>
            . Driven by a passion for software development and problem-solving, I focus on
            crafting clean, scalable web applications while continuously learning new technologies.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
