import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import ProjectMockup from './ProjectMockup.jsx';
import { EASE_OUT } from '../lib/motion.js';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-obsidian/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="gradient-border relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl bg-[#1C3334] shadow-2xl"
          >
            <div className="max-h-[88vh] overflow-y-auto">
            <div className="relative h-52 w-full sm:h-60">
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <ProjectMockup type={project.mockupType} title={project.title} />
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-obsidian/60 text-white backdrop-blur-md transition hover:bg-rosebrand"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-lg bg-rosebrand/20 px-2.5 py-1 font-mono text-[11px] font-medium text-rosebrand">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="rounded-lg border border-rosebrand/35 bg-maroon/60 px-2.5 py-1 font-mono text-[11px] font-medium text-white">
                    Featured Project
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {project.title}
              </h3>
              {project.subtitle && (
                <p className="mt-1 text-sm font-medium text-rosebrand-soft">
                  {project.subtitle}
                </p>
              )}

              <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                {project.description}
              </p>

              {project.features?.length > 0 && (
                <div className="mt-6">
                  <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-white/60">
                    Key Features
                  </h4>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-sm text-white/90">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-rosebrand" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6">
                <h4 className="mb-2 p-2 font-mono text-xs font-semibold uppercase tracking-wider text-white/60">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(project.techStack || []).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#376E6F]/65 bg-[#2F4454]/60 px-3 py-1 font-mono text-xs text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#376E6F] bg-[#2F4454]/70 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-rosebrand hover:bg-rosebrand/20"
                  >
                    <Github className="h-4 w-4" />
                    GitHub Repository
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#DA7B93] to-[#367D8A] px-5 py-2.5 text-sm font-semibold text-white shadow-glow-rose transition hover:brightness-110"
                  >
                    Live Demo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
