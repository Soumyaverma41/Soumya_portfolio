import { Github, Linkedin, Mail } from 'lucide-react';
import TeddyMascot from './TeddyMascot.jsx';

export default function Footer({ profile }) {
  const name = profile?.name || 'Soumya Verma';
  const socials = profile?.socialLinks || {};
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#376E6F]/25 bg-white/60 py-10 dark:border-white/10 dark:bg-[#142526]/90">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 pb-16 sm:flex-row sm:px-6 sm:pb-0 lg:px-8 lg:pr-24">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-rosebrand/60 bg-[#1C3334]">
            <TeddyMascot pose="avatar" size={34} label="Footer teddy avatar" />
          </div>
          <div>
            <p className="font-display text-sm font-bold text-[#1C3334] dark:text-white">
              {name}
            </p>
            <p className="text-xs text-[#2F4454]/75 dark:text-white/65">
              &copy; {year}. 
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {socials.github && (
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#376E6F]/30 text-[#1C3334] transition hover:border-rosebrand hover:text-rosebrand dark:border-white/15 dark:text-white/80 dark:hover:border-rosebrand dark:hover:text-rosebrand"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {socials.linkedin && (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#376E6F]/30 text-[#1C3334] transition hover:border-tealbg-medium hover:text-tealbg-medium dark:border-white/15 dark:text-white/80 dark:hover:border-rosebrand dark:hover:text-rosebrand"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#376E6F]/30 text-[#1C3334] transition hover:border-rosebrand hover:text-rosebrand dark:border-white/15 dark:text-white/80 dark:hover:border-rosebrand dark:hover:text-rosebrand"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
