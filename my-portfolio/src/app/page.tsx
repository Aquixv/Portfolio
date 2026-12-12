import Link from 'next/link';
import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { getAccent } from '@/lib/theme';
import { ThemeToggle } from '@/components/ThemeToggle';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import {
  Github,
  Linkedin,
  Settings,
  Briefcase,
  Layers,
  FolderGit2,
  ExternalLink,
  MapPin,
  FileText,
  Sparkles,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const profile = await prisma.profile.findUnique({ where: { id: 1 } });
  if (!profile) return { title: 'Developer Portfolio' };
  return {
    title: `${profile.name} — ${profile.role}`,
    description: profile.bio.slice(0, 160),
  };
}

export default async function PortfolioPage() {
  const [profile, projects, stacks, experiences] = await Promise.all([
    prisma.profile.findUnique({ where: { id: 1 } }),
    prisma.project.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.techStack.findMany({ orderBy: { createdAt: 'asc' } }),
    prisma.experience.findMany({ orderBy: { createdAt: 'desc' } }),
  ]);

  const user = profile ?? {
    name: 'Alex Developer',
    role: 'Full-Stack Engineer',
    bio: 'Head over to /admin to customize your bio, avatar, projects, tech stack, and work experience.',
    email: 'alex@example.com',
    location: null,
    avatarUrl: null,
    resumeUrl: null,
    githubUrl: null,
    linkedinUrl: null,
    accentColor: 'indigo',
    availableForWork: true,
  };

  const accent = getAccent(user.accentColor);
  const initials = user.name
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  const groupedStacks = stacks.reduce<Record<string, typeof stacks>>((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="relative min-h-screen overflow-x-clip bg-grid-pattern">
      {/* Ambient Hero Glow */}
      <div
        className={`pointer-events-none fixed inset-x-0 -top-40 h-[500px] bg-gradient-to-b ${accent.glow} blur-3xl -z-10`}
      />

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-30 border-b border-zinc-200/70 dark:border-zinc-800/70 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-mono text-sm font-semibold tracking-tight flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${accent.dot}`} />
            {user.name.split(' ')[0].toLowerCase()}.dev
          </a>

          <nav className="hidden sm:flex items-center gap-6 text-sm text-zinc-500 dark:text-zinc-400">
            <a href="#about" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">About</a>
            {projects.length > 0 && (
              <a href="#projects" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">Projects</a>
            )}
            <a href="#stack" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">Stack</a>
            <a href="#experience" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">Experience</a>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              title="Customize Portfolio (/admin)"
            >
              <Settings className="w-4 h-4" />
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="top" className="max-w-4xl mx-auto px-6 py-16 space-y-24">
        {/* HERO SECTION */}
        <section id="about" className="scroll-mt-24 flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-10">
          <div className="space-y-6 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              {user.availableForWork && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Available for work
                </div>
              )}
              {user.location && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800">
                  <MapPin className="w-3 h-3" />
                  {user.location}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                {user.name}
              </h1>
              <p className={`text-xl font-medium bg-gradient-to-r ${accent.gradientText} bg-clip-text text-transparent`}>
                {user.role}
              </p>
            </div>

            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed whitespace-pre-line max-w-2xl">
              {user.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <CopyEmailButton email={user.email} />
              {user.resumeUrl && (
                <a
                  href={user.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition ${accent.button}`}
                >
                  <FileText className="w-4 h-4" /> Resume
                </a>
              )}
              {user.githubUrl && (
                <a
                  href={user.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {user.linkedinUrl && (
                <a
                  href={user.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Avatar with Glowing Gradient Ring */}
          <div className="relative shrink-0">
            <div className={`p-1 rounded-full bg-gradient-to-tr ${accent.ring} shadow-xl`}>
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center ring-4 ring-white dark:ring-zinc-950">
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-400">
                    {initials}
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS SECTION */}
        <section id="projects" className="scroll-mt-24 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2.5">
              <FolderGit2 className="w-5 h-5 text-zinc-500" />
              <h2 className="text-xl font-bold tracking-tight">Featured Projects</h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">{projects.length} shipped</span>
          </div>

          {projects.length === 0 ? (
            <div className="p-8 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 text-center space-y-2 bg-white/40 dark:bg-zinc-900/40">
              <Sparkles className="w-5 h-5 mx-auto text-zinc-400" />
              <p className="text-sm text-zinc-500">
                No projects showcased yet. Head to{' '}
                <Link href="/admin" className="underline font-medium text-zinc-900 dark:text-zinc-100">
                  /admin
                </Link>{' '}
                to add your first project with a cover image.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-6">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${accent.borderHover}`}
                >
                  <div className="relative h-44 overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200/70 dark:border-zinc-800/70">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${accent.glow} flex items-center justify-center`}>
                        <FolderGit2 className="w-10 h-10 text-zinc-400/50" />
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-base">{project.title}</h3>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              title="Source Code"
                              className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              title="Live Demo"
                              className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {project.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2.5 py-0.5 text-xs font-medium rounded-full border ${accent.badge}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* TECH STACK BENTO SECTION */}
        <section id="stack" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2.5 border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <Layers className="w-5 h-5 text-zinc-500" />
            <h2 className="text-xl font-bold tracking-tight">Tech Stack</h2>
          </div>

          {Object.keys(groupedStacks).length === 0 ? (
            <p className="text-sm text-zinc-500">No stack items added yet.</p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {Object.entries(groupedStacks).map(([category, items]) => (
                <div
                  key={category}
                  className={`p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-sm space-y-3.5 transition ${accent.borderHover}`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${accent.dot}`} />
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      {category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((tech) => (
                      <span
                        key={tech.id}
                        className="px-3 py-1.5 text-sm font-medium rounded-lg bg-zinc-100/90 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-700/60"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* WORK EXPERIENCE TIMELINE */}
        <section id="experience" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2.5 border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <Briefcase className="w-5 h-5 text-zinc-500" />
            <h2 className="text-xl font-bold tracking-tight">Work Experience</h2>
          </div>

          {experiences.length === 0 ? (
            <p className="text-sm text-zinc-500">No work experience added yet.</p>
          ) : (
            <div className="space-y-5 border-l-2 border-zinc-200 dark:border-zinc-800 pl-6 ml-2">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className={`relative p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-sm space-y-2 transition ${accent.borderHover}`}
                >
                  <span
                    className={`absolute -left-[33px] top-6 h-3.5 w-3.5 rounded-full ${accent.dot} ring-4 ring-white dark:ring-zinc-950`}
                  />
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h3 className="font-bold text-base">
                      {exp.role}{' '}
                      <span className="text-zinc-500 font-medium">@ {exp.company}</span>
                    </h3>
                    <span className="inline-flex w-fit px-2.5 py-0.5 rounded-full text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* FOOTER */}
        <footer className="pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {user.name}. Built with Next.js & PostgreSQL.</p>
          <Link href="/admin" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">
            Manage Portfolio →
          </Link>
        </footer>
      </main>
    </div>
  );
}
