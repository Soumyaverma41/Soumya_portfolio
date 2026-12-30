import { motion } from 'framer-motion';
import { Award, MapPin } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import { EASE_OUT, viewportConfig } from '../lib/motion.js';

export default function Experience({ training = [] }) {
  if (!training.length) return null;

  return (
    <section id="experience" className="relative py-12 sm:py-16 lg:py-[4.5rem]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Hands-On Training"
          title="Technical Training"
          description="Structured training programs completed to strengthen full-stack and modern web development skills."
        />

        <div className="relative ml-4 border-l-2 border-rosebrand/40 pl-8 sm:ml-6 sm:pl-10">
          {training.map((entry, idx) => (
            <motion.div
              key={`${entry.role}-${entry.organization}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: EASE_OUT }}
              className="relative mb-5 last:mb-0"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[47px] top-2 flex h-9 w-9 items-center justify-center rounded-xl border border-rosebrand/60 bg-[#1C3334] text-rosebrand shadow-glow-rose sm:-left-[59px]"
              >
                <Award className="h-4 w-4" />
              </span>

              <div className="gradient-border card-teal rounded-2xl p-6 transition-shadow hover:shadow-glow-rose">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-rosebrand/40 bg-rosebrand/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-rosebrand-deep dark:text-rosebrand">
                    {entry.period || 'Training Program'}
                  </span>
                  {entry.location && (
                    <span className="inline-flex items-center gap-1 text-xs text-[#2F4454]/70 dark:text-white/65">
                      <MapPin className="h-3.5 w-3.5" />
                      {entry.location}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#1C3334] dark:text-white">
                  {entry.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-tealbg-medium dark:text-rosebrand-soft">
                  {entry.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#2F4454]/85 dark:text-white/75">
                  {entry.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
