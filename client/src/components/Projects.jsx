import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Eye, Github, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import ProjectMockup from './ProjectMockup.jsx';
import ProjectModal from './ProjectModal.jsx';
import TiltCard from './TiltCard.jsx';
import TeddyMascot from './TeddyMascot.jsx';
import { EASE_OUT } from '../lib/motion.js';

export default function Projects({ projects = [] }) {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category || 'Full-Stack'));
    return ['All', ...Array.from(unique)];
  }, [projects]);

  const filtered = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((p) => (p.category || 'Full-Stack') === filter);
  }, [projects, filter]);

  return (
    <section id="projects" className="relative py-12 sm:py-16 lg:py-[4.5rem]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex-1">
            <SectionHeader
              eyebrow="Featured Work"
              title="Projects I've Built"
              description="Full-stack web applications, AI & computer vision systems, and data analytics projects."
              align="left"
            />
          </div>
          {/* Coding Teddy holding a tiny laptop */}
          <div className="mb-6 hidden flex-col items-center lg:flex">
            <TeddyMascot pose="laptop" size={145} label="Coding teddy holding a laptop" />
            <span className="mt-1 rounded-full border border-rosebrand/35 bg-rosebrand/10 px-3 py-1 font-mono text-[10px] text-rosebrand-deep dark:text-rosebrand">
              Shipping code!
            </span>
          </div>
        </div>

        {/* Filter bar */}
        <div
          className="mb-7 flex flex-wrap justify-center gap-2 sm:mb-8 lg:justify-start"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => {
            const selected = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(cat)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition focus:outline-none focus-visible:ring-2 focus-visible:ring-rosebrand sm:text-sm ${
                  selected
                    ? 'text-white'
                    : 'text-[#2F4454] hover:text-[#1C3334] dark:text-white/75 dark:hover:text-white'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="projectsTabGlow"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#DA7B93] to-[#367D8A] shadow-glow-rose"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Uniform CSS Grid — every card shares identical width, height, and structure */}
        <motion.div
          layout
          className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                layout
                key={project._id || project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="flex h-full w-full"
              >
                <TiltCard maxTilt={4} className="flex h-full w-full">
                  <article className="gradient-border card-teal group flex h-full w-full flex-col overflow-hidden rounded-3xl shadow-card-deep transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-rose">
                    {/* Identical image / mockup container across every card */}
                    <div className="relative h-48 w-full shrink-0 overflow-hidden bg-[#1C3334]">
                      <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                        {project.imageUrl ? (
                          <img
                            src={project.imageUrl}
                            alt={`${project.title} preview`}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <ProjectMockup type={project.mockupType} title={project.title} />
                        )}
                      </div>

                      {project.featured && (
                        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-rosebrand/50 bg-[#2E151B]/85 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-rosebrand-soft backdrop-blur-md">
                          <Sparkles className="h-3 w-3" />
                          Featured
                        </span>
                      )}
                    </div>

                    {/* Uniform Flexbox content area */}
                    <div className="flex flex-1 flex-col p-6">
                      {/* Category badge */}
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <span className="rounded-lg bg-rosebrand/20 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-rosebrand-deep dark:text-rosebrand">
                          {project.category || 'Full-Stack'}
                        </span>
                      </div>

                      {/* Title (single aligned row) */}
                      <h3 className="line-clamp-1 font-display text-xl font-bold text-[#1C3334] dark:text-white">
                        {project.title}
                      </h3>

                      {/* Subtitle (reserved height for horizontal alignment) */}
                      <p className="mt-1 min-h-[1rem] line-clamp-1 text-xs font-medium text-tealbg-medium dark:text-rosebrand-soft">
                        {project.subtitle || '\u00A0'}
                      </p>

                      {/* Description (consistent 3-line block) */}
                      <p className="mt-3 min-h-[4.25rem] line-clamp-3 text-sm leading-relaxed text-[#2F4454]/85 dark:text-white/75">
                        {project.description}
                      </p>

                      {/* Tech stack tags (consistent max count & alignment) */}
                      <div className="mt-4 flex min-h-[3.5rem] flex-wrap content-start gap-1.5">
                        {(project.techStack || []).slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-[#376E6F]/25 bg-white/80 px-2.5 py-1 font-mono text-[10px] font-medium text-[#1C3334] dark:border-[#376E6F]/60 dark:bg-[#1C3334]/85 dark:text-white/90"
                          >
                            {tech}
                          </span>
                        ))}
                        {(project.techStack || []).length > 5 && (
                          <span className="rounded-lg border border-rosebrand/35 bg-rosebrand/10 px-2.5 py-1 font-mono text-[10px] font-medium text-rosebrand-deep dark:text-rosebrand">
                            +{project.techStack.length - 5}
                          </span>
                        )}
                      </div>

                      {/* Actions pinned identically to the bottom edge */}
                      <div className="mt-auto pt-5">
                        <div className="flex flex-wrap items-center gap-2.5 border-t border-[#376E6F]/20 pt-4 dark:border-white/10">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-tealbg-medium px-4 py-2 text-xs font-semibold text-white transition hover:bg-rosebrand focus:outline-none focus-visible:ring-2 focus-visible:ring-rosebrand"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View Details
                          </button>

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} GitHub`}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[#376E6F]/35 bg-white/75 px-3.5 py-2 text-xs font-semibold text-[#1C3334] transition hover:border-rosebrand hover:text-rosebrand dark:border-white/15 dark:bg-[#1C3334]/75 dark:text-white dark:hover:border-rosebrand"
                            >
                              <Github className="h-3.5 w-3.5" />
                              Code
                            </a>
                          )}

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} Live Demo`}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-rosebrand/50 bg-rosebrand/15 px-3.5 py-2 text-xs font-semibold text-rosebrand transition hover:bg-rosebrand/25"
                            >
                              Live
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
