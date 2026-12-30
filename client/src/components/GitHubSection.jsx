import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, GitFork, Github, Star } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import { fadeUp, viewportConfig } from '../lib/motion.js';

export default function GitHubSection({ profile }) {
  const username = (profile?.githubUsername || '').trim();
  const githubUrl = profile?.socialLinks?.github || 'https://github.com';
  const [ghData, setGhData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!username) return undefined;
    let active = true;
    setLoading(true);

    Promise.all([
      fetch(`https://api.github.com/users/${username}`).then((r) => (r.ok ? r.json() : null)),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`).then((r) =>
        r.ok ? r.json() : []
      ),
    ])
      .then(([userJson, reposJson]) => {
        if (!active) return;
        setGhData(userJson);
        setRepos(Array.isArray(reposJson) ? reposJson.filter((repo) => !repo.fork).slice(0, 6) : []);
      })
      .catch(() => {
        if (!active) return;
        setGhData(null);
        setRepos([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [username]);

  return (
    <section id="github" className="relative py-12 sm:py-16 lg:py-[4.5rem]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Developer Activity"
          title="GitHub & Open Source"
          description="Live public repositories and coding activity sourced directly from GitHub when a username is configured."
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="gradient-border card-teal rounded-3xl p-7 shadow-card-deep sm:p-9"
        >
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-rosebrand/35 bg-[#1C3334] text-white shadow-glow-rose">
                <Github className="h-7 w-7 text-rosebrand" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#1C3334] dark:text-white">
                  {ghData?.name || profile?.name || 'Soumya Verma'}
                </h3>
                <p className="font-mono text-xs text-[#2F4454]/70 dark:text-white/65">
                  {username ? `@${username}` : 'GitHub profile ready to connect'}
                </p>
              </div>
            </div>

            <a
              href={ghData?.html_url || githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#DA7B93] to-[#367D8A] px-5 py-2.5 text-sm font-semibold text-white shadow-glow-rose transition hover:brightness-110"
            >
              Visit GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {ghData && (
            <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#376E6F]/25 pt-6 dark:border-white/10">
              <div>
                <p className="font-display text-2xl font-bold text-[#1C3334] dark:text-white">
                  {ghData.public_repos}
                </p>
                <p className="text-xs text-[#2F4454]/70 dark:text-white/65">Public Repos</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#1C3334] dark:text-white">
                  {ghData.followers}
                </p>
                <p className="text-xs text-[#2F4454]/70 dark:text-white/65">Followers</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#1C3334] dark:text-white">
                  {ghData.following}
                </p>
                <p className="text-xs text-[#2F4454]/70 dark:text-white/65">Following</p>
              </div>
            </div>
          )}

          {loading && (
            <p className="mt-6 font-mono text-xs text-rosebrand">
              Fetching public repositories from GitHub...
            </p>
          )}

          {repos.length > 0 && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border border-[#376E6F]/30 bg-white/80 p-5 transition hover:-translate-y-1 hover:border-rosebrand/65 dark:border-[#376E6F]/60 dark:bg-[#1C3334]/85"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-[#1C3334] group-hover:text-rosebrand dark:text-white">
                      {repo.name}
                    </h4>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#2F4454]/60 transition group-hover:text-rosebrand dark:text-white/60" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#2F4454]/80 dark:text-white/70">
                    {repo.description || 'Public repository on GitHub.'}
                  </p>
                  <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-[#2F4454]/70 dark:text-white/65">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1 text-rosebrand-deep dark:text-rosebrand">
                        <Code2 className="h-3 w-3" />
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" />
                      {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}

          {!username && !loading && (
            <div className="mt-6 rounded-2xl border border-dashed border-rosebrand/40 bg-white/60 p-5 text-sm text-[#2F4454] dark:bg-[#1C3334]/60 dark:text-white/75">
              Add your real <code className="font-mono text-rosebrand-deep dark:text-rosebrand">githubUsername</code> and{' '}
              <code className="font-mono text-rosebrand-deep dark:text-rosebrand">socialLinks.github</code> in{' '}
              <code className="font-mono text-tealbg-medium dark:text-rosebrand-soft">server/src/data/seedData.json</code>{' '}
              to automatically display your live GitHub stats and public repositories here.
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
