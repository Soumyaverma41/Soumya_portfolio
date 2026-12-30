import { motion } from 'framer-motion';
import { fadeUp, viewportConfig } from '../lib/motion.js';

export default function SectionHeader({ eyebrow, title, description, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={`mb-8 flex flex-col gap-2.5 sm:mb-10 ${alignment}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-rosebrand/35 bg-rosebrand/10 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-rosebrand-deep dark:text-rosebrand">
          <span className="h-1.5 w-1.5 rounded-full bg-rosebrand" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight text-[#1C3334] dark:text-white sm:text-4xl lg:text-[2.7rem]">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-[#2F4454]/85 dark:text-white/75 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
