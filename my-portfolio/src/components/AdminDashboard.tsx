'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Profile, Project, TechStack, Experience } from '@prisma/client';
import {
  updateProfile,
  addProject,
  deleteProject,
  addTechStack,
  deleteTechStack,
  addExperience,
  deleteExperience,
  logoutAdmin,
} from '@/app/actions';
import { ACCENTS, AccentKey } from '@/lib/theme';
import { ThemeToggle } from './ThemeToggle';
import { ImageInput } from './ImageInput';
import { toast } from 'sonner';
import { Trash2, ArrowLeft, LogOut, Plus, ExternalLink } from 'lucide-react';

type Props = {
  profile: Profile | null;
  projects: Project[];
  stacks: TechStack[];
  experiences: Experience[];
};

const CATEGORIES = ['Frontend', 'Backend', 'Database', 'Data & Analytics', 'DevOps & Tools'];

export function AdminDashboard({ profile, projects, stacks, experiences }: Props) {
  const [tab, setTab] = useState<'bio' | 'projects' | 'stack' | 'experience'>('bio');
  const [accent, setAccent] = useState<string>(profile?.accentColor ?? 'indigo');
  const [projectFormKey, setProjectFormKey] = useState(0);

  const inputClass =
    'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-zinc-500';

  return (
    <div className="min-h-screen max-w-3xl mx-auto px-6 py-10 space-y-8">
      <header className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="font-bold text-xl">Portfolio CMS</h1>
            <p className="text-xs text-zinc-500">Changes publish instantly to your portfolio</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => logoutAdmin()}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-red-500/10 hover:text-red-500 transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </header>

      <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900">
        {(['bio', 'projects', 'stack', 'experience'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`py-2 text-sm font-medium rounded-lg capitalize transition ${
              tab === t
                ? 'bg-white dark:bg-zinc-800 shadow-sm'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* TAB 1: PROFILE & APPEARANCE */}
      {tab === 'bio' && (
        <form
          action={async (fd) => {
            await updateProfile(fd);
            toast.success('Profile & theme updated!');
          }}
          className="space-y-5"
        >
          <ImageInput
            name="avatarUrl"
            label="Profile Avatar"
            defaultValue={profile?.avatarUrl}
            aspect="square"
          />

          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-500">Accent Color Theme</label>
            <input type="hidden" name="accentColor" value={accent} />
            <div className="flex flex-wrap gap-2.5">
              {(Object.keys(ACCENTS) as AccentKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAccent(key)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition ${
                    accent === key
                      ? 'border-zinc-900 dark:border-white bg-zinc-100 dark:bg-zinc-800'
                      : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                  }`}
                >
                  <span className={`w-3 h-3 rounded-full ${ACCENTS[key].swatch}`} />
                  {ACCENTS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-zinc-500">Full Name</label>
              <input name="name" defaultValue={profile?.name ?? ''} className={inputClass} required />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-zinc-500">Role / Title</label>
              <input name="role" defaultValue={profile?.role ?? ''} className={inputClass} required />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-zinc-500">Biography</label>
            <textarea
              name="bio"
              rows={4}
              defaultValue={profile?.bio ?? ''}
              className={inputClass}
              required
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-zinc-500">Email</label>
              <input name="email" type="email" defaultValue={profile?.email ?? ''} className={inputClass} required />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-zinc-500">Location (optional)</label>
              <input name="location" defaultValue={profile?.location ?? ''} placeholder="e.g., Lagos, Nigeria • Remote" className={inputClass} />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-zinc-500">GitHub URL</label>
              <input name="githubUrl" defaultValue={profile?.githubUrl ?? ''} placeholder="https://github.com/..." className={inputClass} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-zinc-500">LinkedIn URL</label>
              <input name="linkedinUrl" defaultValue={profile?.linkedinUrl ?? ''} placeholder="https://linkedin.com/in/..." className={inputClass} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-zinc-500">Resume / CV URL</label>
              <input name="resumeUrl" defaultValue={profile?.resumeUrl ?? ''} placeholder="https://.../resume.pdf" className={inputClass} />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm cursor-pointer pt-1">
            <input
              type="checkbox"
              name="availableForWork"
              defaultChecked={profile?.availableForWork ?? true}
              className="rounded"
            />
            Show "Available for new opportunities" badge
          </label>

          <button className="px-5 py-2.5 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium hover:opacity-90">
            Save Changes
          </button>
        </form>
      )}

      {/* TAB 2: PROJECTS */}
      {tab === 'projects' && (
        <div className="space-y-8">
          <form
            key={projectFormKey}
            action={async (fd) => {
              await addProject(fd);
              setProjectFormKey((k) => k + 1);
              toast.success('Project added!');
            }}
            className="space-y-4 p-5 rounded-xl border border-zinc-200 dark:border-zinc-800"
          >
            <h2 className="text-sm font-semibold">Add Project</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <input name="title" placeholder="Project Title" className={inputClass} required />
              <input name="tags" placeholder="Tags (comma separated: Next.js, Postgres, Python)" className={inputClass} />
            </div>
            <textarea
              name="description"
              rows={3}
              placeholder="What does it do? What impact did it have?"
              className={inputClass}
              required
            />
            <ImageInput
              name="imageUrl"
              label="Cover Screenshot (optional)"
              aspect="wide"
            />
            <div className="grid sm:grid-cols-2 gap-3">
              <input name="liveUrl" placeholder="Live Demo URL (optional)" className={inputClass} />
              <input name="repoUrl" placeholder="GitHub Repo URL (optional)" className={inputClass} />
            </div>
            <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium">
              <Plus className="w-4 h-4" /> Add Project
            </button>
          </form>

          <div className="space-y-3">
            {projects.length === 0 && (
              <p className="text-sm text-zinc-500">No projects added yet.</p>
            )}
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex items-start justify-between gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800"
              >
                <div className="flex gap-4">
                  {p.imageUrl && (
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="w-24 h-16 object-cover rounded-lg border border-zinc-200 dark:border-zinc-800 shrink-0"
                    />
                  )}
                  <div className="space-y-1">
                    <div className="font-semibold text-sm flex items-center gap-2">
                      {p.title}
                      {p.liveUrl && (
                        <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-zinc-200">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 line-clamp-2">{p.description}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {p.tags.map((t) => (
                        <span key={t} className="text-[11px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <button
                  onClick={async () => {
                    await deleteProject(p.id);
                    toast.success('Project deleted');
                  }}
                  className="p-1.5 text-zinc-400 hover:text-red-500 transition shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: TECH STACK */}
      {tab === 'stack' && (
        <div className="space-y-6">
          <form
            action={async (fd) => {
              await addTechStack(fd);
              toast.success('Added to stack!');
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input name="name" placeholder="e.g., Next.js, Python, PowerBI..." className={inputClass} required />
            <select name="category" className={`${inputClass} sm:w-56`}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="dark:bg-zinc-900">
                  {c}
                </option>
              ))}
            </select>
            <button className="inline-flex items-center justify-center gap-1 px-4 py-2 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium shrink-0">
              <Plus className="w-4 h-4" /> Add
            </button>
          </form>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-xl">
            {stacks.length === 0 && (
              <p className="p-4 text-sm text-zinc-500">No stack items yet.</p>
            )}
            {stacks.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3.5">
                <div>
                  <span className="font-medium text-sm">{item.name}</span>
                  <span className="ml-2 text-xs px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                    {item.category}
                  </span>
                </div>
                <button
                  onClick={async () => {
                    await deleteTechStack(item.id);
                    toast.success('Removed item');
                  }}
                  className="p-1.5 text-zinc-400 hover:text-red-500 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: WORK EXPERIENCE */}
      {tab === 'experience' && (
        <div className="space-y-8">
          <form
            action={async (fd) => {
              await addExperience(fd);
              toast.success('Work experience added!');
            }}
            className="space-y-3 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800"
          >
            <h2 className="text-sm font-semibold">Add Work Experience</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              <input name="company" placeholder="Company" className={inputClass} required />
              <input name="role" placeholder="Role / Position" className={inputClass} required />
              <input name="period" placeholder="e.g., 2022 - Present" className={inputClass} required />
            </div>
            <textarea
              name="description"
              rows={3}
              placeholder="Key achievements & responsibilities..."
              className={inputClass}
              required
            />
            <button className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium">
              <Plus className="w-4 h-4" /> Add Experience
            </button>
          </form>

          <div className="space-y-3">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="flex items-start justify-between gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800"
              >
                <div className="space-y-1">
                  <div className="font-medium text-sm">
                    {exp.role} <span className="text-zinc-500">@ {exp.company}</span>
                  </div>
                  <div className="text-xs font-mono text-zinc-500">{exp.period}</div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{exp.description}</p>
                </div>
                <button
                  onClick={async () => {
                    await deleteExperience(exp.id);
                    toast.success('Experience deleted');
                  }}
                  className="p-1.5 text-zinc-400 hover:text-red-500 transition shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
