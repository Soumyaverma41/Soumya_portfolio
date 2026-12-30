import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import { EASE_OUT } from '../lib/motion.js';

const CATEGORY_META = {
  Frontend: { icon: Layout, accent: 'from-[#DA7B93] to-[#367D8A]' },
  Backend: { icon: Server, accent: 'from-[#367D8A] to-[#2F4454]' },
  Databases: { icon: Database, accent: 'from-[#376E6F] to-[#DA7B93]' },
  Programming: { icon: Code2, accent: 'from-[#DA7B93] to-[#2E151B]' },
  Tools: { icon: Wrench, accent: 'from-[#2F4454] to-[#367D8A]' },
  'Data Science': { icon: BarChart3, accent: 'from-[#367D8A] to-[#DA7B93]' },
};

const ORDER = ['Frontend', 'Backend', 'Databases', 'Programming', 'Tools', 'Data Science'];

export default function Skills({ skills = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const grouped = useMemo(() => {
    const map = {};
    skills.forEach((s) => {
      if (!map[s.category]) map[s.category] = [];
      if (!map[s.category].includes(s.name)) {
        map[s.category].push(s.name);
      }
    });
    return ORDER.filter((cat) => map[cat]?.length).map((cat) => ({
      category: cat,
      items: map[cat],
    }));
  }, [skills]);

  const categories = ['All', ...grouped.map((g) => g.category)];
  const visibleGroups =
    activeCategory === 'All'
      ? grouped
      : grouped.filter((g) => g.category === activeCategory);

  return (
    <section id="skills" className="relative py-12 sm:py-16 lg:py-[4.5rem]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Technologies & Tools"
          description="Organized across full-stack engineering, databases, programming languages, developer tooling, and data science."
        />

        {/* Category Filter Tabs */}
        <div
          className="mb-7 flex flex-wrap justify-center gap-2 sm:mb-8"
          role="tablist"
          aria-label="Filter skill categories"
        >
          {categories.map((cat) => {
            const selected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition focus:outline-none focus-visible:ring-2 focus-visible:ring-rosebrand sm:text-sm ${
                  selected
                    ? 'text-white'
                    : 'text-[#2F4454] hover:text-[#1C3334] dark:text-white/75 dark:hover:text-white'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="skillsTabGlow"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#DA7B93] to-[#367D8A] shadow-glow-rose"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Cards */}
        <motion.div
          layout
          className={`grid gap-6 ${
            visibleGroups.length === 1
              ? 'mx-auto max-w-2xl grid-cols-1'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const meta = CATEGORY_META[group.category] || {
                icon: Cpu,
                accent: 'from-[#DA7B93] to-[#367D8A]',
              };
              const Icon = meta.icon;

              return (
                <motion.div
                  layout
                  key={group.category}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  whileHover={{ y: -5 }}
                  className="gradient-border card-teal group flex flex-col rounded-3xl p-6 transition-shadow duration-300 hover:shadow-glow-rose"
                >
                  <div className="mb-5 flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${meta.accent} p-[1px] shadow-lg`}
                    >
                      <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#1C3334]">
                        <Icon className="h-5 w-5 text-rosebrand" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#1C3334] dark:text-white">
                        {group.category}
                      </h3>
                      <p className="font-mono text-[11px] text-[#2F4454]/70 dark:text-white/60">
                        {group.items.length} technologies
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2, scale: 1.03 }}
                        transition={{ duration: 0.18 }}
                        className="rounded-xl border border-[#376E6F]/25 bg-white/80 px-3 py-1.5 text-xs font-medium text-[#1C3334] transition hover:border-rosebrand/70 dark:border-[#376E6F]/60 dark:bg-[#1C3334]/85 dark:text-white/90 dark:hover:border-rosebrand"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
