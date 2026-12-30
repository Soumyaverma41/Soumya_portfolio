import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Github, Heart, Linkedin, Mail, Star } from 'lucide-react';
import { useTypewriter } from '../hooks/useTypewriter.js';
import MagneticButton from './MagneticButton.jsx';
import TeddyMascot from './TeddyMascot.jsx';
import TeddySpeechBubble from './TeddySpeechBubble.jsx';
import { EASE_OUT } from '../lib/motion.js';

const FRIENDLY_MESSAGES = [
  "Hi there! Welcome to Soumya's portfolio!",
  "Hello! I'm Soumya's little portfolio buddy.",
  'Click around to explore Her Projects & Skills!',
  'Soumya loves clean APIs & smooth React UIs!',
  'Psst… hover over me and I’ll wave hello!',
  "Want to collaborate? Scroll down to say hi!",
];

const FLOATING_TECH = [
  { label: 'React', pos: 'top-8 left-0 sm:left-2', delay: 0 },
  { label: 'Node.js', pos: 'bottom-24 -left-2 sm:left-0', delay: 0.7 },
  { label: 'MongoDB', pos: 'bottom-8 right-2 sm:right-4', delay: 1.2 },
  { label: 'Java', pos: 'top-16 right-0 sm:right-2', delay: 1.7 },
  { label: 'TypeScript', pos: 'bottom-6 left-10', delay: 0.9 },
];

export default function Hero({ profile }) {
  const name = profile?.name || 'Soumya Verma';
  const roles = profile?.roles?.length
    ? profile.roles
    : ['Full Stack Developer', 'MERN Stack Developer', 'Java Developer', 'Software Engineer'];
  const tagline =
    profile?.tagline ||
    'I build scalable web applications and interactive digital experiences by combining modern frontend technologies with robust backend engineering.';
  const availability = profile?.availability || 'OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES';
  const socials = profile?.socialLinks || {};

  const typedRole = useTypewriter(roles, { typingSpeed: 68, deletingSpeed: 40, pauseMs: 1800 });

  const [teddyHover, setTeddyHover] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);

  const handleTeddyClick = () => {
    setMsgIndex((prev) => (prev + 1) % FRIENDLY_MESSAGES.length);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center overflow-hidden pb-10 pt-24 lg:pb-12 lg:pt-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: Intro & CTAs */}
          <div className="lg:col-span-6 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-rosebrand/45 bg-rosebrand/10 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rosebrand opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-rosebrand" />
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-rosebrand-deep dark:text-rosebrand sm:text-[11px]">
                {availability}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
              className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#1C3334] dark:text-white sm:text-5xl xl:text-[4.1rem]"
            >
              Hi, I&apos;m{' '}
              <span className="gradient-text-animated">{name}</span>.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT }}
              className="mt-4 flex min-h-[2.75rem] items-center font-display text-2xl font-semibold text-[#2F4454] dark:text-white/90 sm:text-3xl"
            >
              <span className="mr-2 font-mono text-lg text-rosebrand">&gt;</span>
              <span>{typedRole}</span>
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.85, repeat: Infinity }}
                className="ml-1 inline-block h-[1.05em] w-[3px] rounded-full bg-gradient-to-b from-rosebrand to-tealbg-medium"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EASE_OUT }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#2F4454]/85 dark:text-white/75 sm:text-lg"
            >
              {tagline}
            </motion.p>

            {/* Primary Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: EASE_OUT }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#DA7B93] to-[#367D8A] px-7 py-3.5 text-sm font-semibold text-white shadow-glow-rose transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-rosebrand"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#376E6F]/45 bg-white/80 px-7 py-3.5 text-sm font-semibold text-[#1C3334] backdrop-blur-md transition hover:border-rosebrand hover:text-rosebrand-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-rosebrand dark:border-[#376E6F]/70 dark:bg-[#2F4454]/55 dark:text-white dark:hover:border-rosebrand dark:hover:text-rosebrand"
              >
                Contact Me
              </MagneticButton>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-9 flex items-center gap-3"
            >
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#376E6F]/30 bg-white/80 text-[#1C3334] transition hover:-translate-y-0.5 hover:border-rosebrand hover:text-rosebrand dark:border-white/15 dark:bg-[#2F4454]/60 dark:text-white/85 dark:hover:border-rosebrand dark:hover:text-rosebrand"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#376E6F]/30 bg-white/80 text-[#1C3334] transition hover:-translate-y-0.5 hover:border-tealbg-medium hover:text-tealbg-medium dark:border-white/15 dark:bg-[#2F4454]/60 dark:text-white/85 dark:hover:border-rosebrand dark:hover:text-rosebrand"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email Soumya Verma"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#376E6F]/30 bg-white/80 text-[#1C3334] transition hover:-translate-y-0.5 hover:border-rosebrand hover:text-rosebrand dark:border-white/15 dark:bg-[#2F4454]/60 dark:text-white/85 dark:hover:border-rosebrand dark:hover:text-rosebrand"
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
            </motion.div>
          </div>

          {/* RIGHT: Interactive Teddy Bear Mascot Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE_OUT }}
            onMouseEnter={() => setTeddyHover(true)}
            onMouseLeave={() => setTeddyHover(false)}
            className="relative mx-auto flex w-full max-w-[460px] flex-col items-center justify-center pt-10 lg:col-span-6 xl:col-span-5"
          >
            {/* Soft dusty-rose glow halo behind teddy */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-rosebrand/25 blur-[85px] dark:bg-rosebrand/30"
            />
            {/* Secondary teal orbital ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 h-[310px] w-[310px] -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-rosebrand/30 sm:h-[360px] sm:w-[360px]"
            />

            {/* Floating hearts & stars */}
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, -10, 0], rotate: [-8, 8, -8] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute right-10 top-6 text-rosebrand"
            >
              <Heart className="h-5 w-5 fill-rosebrand/70" />
            </motion.span>
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, -8, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="pointer-events-none absolute left-10 top-24 text-rosebrand-soft"
            >
              <Star className="h-4 w-4 fill-rosebrand-soft/75" />
            </motion.span>
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, -7, 0], rotate: [10, -6, 10] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
              className="pointer-events-none absolute bottom-24 right-8 text-tealbg-medium"
            >
              <Star className="h-4 w-4 fill-tealbg-medium/65" />
            </motion.span>

            {/* Speech Bubble */}
            <div className="z-20 mb-2">
              <TeddySpeechBubble message={FRIENDLY_MESSAGES[msgIndex]} />
            </div>

            {/* Interactive Teddy */}
            <div className="relative z-10">
              <TeddyMascot
                pose="wave"
                size={270}
                hovered={teddyHover}
                onClick={handleTeddyClick}
                label="Soumya's friendly teddy bear mascot — click for a message"
                className="sm:scale-105"
              />
            </div>

            {/* Floating Tech Badges around Teddy */}
            {FLOATING_TECH.map((tech) => (
              <motion.span
                key={tech.label}
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { delay: 0.35 + tech.delay * 0.15, duration: 0.5 },
                  scale: { delay: 0.35 + tech.delay * 0.15, duration: 0.5 },
                  y: { delay: tech.delay, duration: 4.8 + tech.delay * 0.35, repeat: Infinity, ease: 'easeInOut' },
                }}
                className={`absolute z-20 hidden rounded-xl border border-rosebrand/35 bg-white/90 px-3 py-1.5 font-mono text-[11px] font-medium text-[#1C3334] shadow-lg backdrop-blur-md dark:border-[#376E6F]/70 dark:bg-[#1C3334]/90 dark:text-white sm:inline-flex ${tech.pos}`}
              >
                {tech.label}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          type="button"
          onClick={() => scrollTo('about')}
          aria-label="Scroll to About section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 7, 0] }}
          transition={{
            opacity: { delay: 0.85, duration: 0.5 },
            y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="mx-auto mt-8 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#2F4454]/75 transition hover:text-rosebrand dark:text-white/60 dark:hover:text-rosebrand"
        >
          Scroll to explore
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.button>
      </div>
    </section>
  );
}
