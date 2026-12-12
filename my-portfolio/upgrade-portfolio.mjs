import fs from 'fs';
import path from 'path';

const rootDir = process.cwd();

const files = {
  'next.config.ts': `import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '4mb',
    },
  },
};

export default nextConfig;
`,

  'tailwind.config.ts': `import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
`,

  'prisma/schema.prisma': `generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Profile {
  id               Int      @id @default(1)
  name             String   @default("Your Name")
  role             String   @default("Full-Stack Developer")
  bio              String   @default("Building clean, scalable web applications.")
  email            String   @default("hello@example.com")
  location         String?
  avatarUrl        String?
  resumeUrl        String?
  githubUrl        String?
  linkedinUrl      String?
  accentColor      String   @default("indigo")
  availableForWork Boolean  @default(true)
  updatedAt        DateTime @updatedAt
}

model Project {
  id          String   @id @default(cuid())
  title       String
  description String
  imageUrl    String?
  liveUrl     String?
  repoUrl     String?
  tags        String[] @default([])
  createdAt   DateTime @default(now())
}

model TechStack {
  id        String   @id @default(cuid())
  name      String
  category  String
  createdAt DateTime @default(now())
}

model Experience {
  id          String   @id @default(cuid())
  company     String
  role        String
  period      String
  description String
  order       Int      @default(0)
  createdAt   DateTime @default(now())
}
`,

  'src/app/globals.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}

.bg-grid-pattern {
  background-size: 32px 32px;
  background-image: radial-gradient(circle, rgba(161, 161, 170, 0.18) 1px, transparent 1px);
}

.dark .bg-grid-pattern {
  background-image: radial-gradient(circle, rgba(161, 161, 170, 0.12) 1px, transparent 1px);
}
`,

  'src/lib/theme.ts': `export type AccentKey = 'indigo' | 'emerald' | 'violet' | 'rose' | 'amber' | 'cyan';

export const ACCENTS: Record<
  AccentKey,
  {
    label: string;
    swatch: string;
    glow: string;
    gradientText: string;
    ring: string;
    badge: string;
    dot: string;
    borderHover: string;
    button: string;
  }
> = {
  indigo: {
    label: 'Indigo',
    swatch: 'bg-indigo-500',
    glow: 'from-indigo-500/20 via-sky-500/10 to-transparent',
    gradientText: 'from-indigo-500 via-sky-500 to-indigo-400',
    ring: 'from-indigo-500 via-sky-500 to-violet-500',
    badge: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    dot: 'bg-indigo-500',
    borderHover: 'hover:border-indigo-500/40',
    button: 'bg-indigo-600 hover:bg-indigo-500 text-white',
  },
  emerald: {
    label: 'Emerald',
    swatch: 'bg-emerald-500',
    glow: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    gradientText: 'from-emerald-500 via-teal-400 to-cyan-400',
    ring: 'from-emerald-500 via-teal-400 to-cyan-500',
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    dot: 'bg-emerald-500',
    borderHover: 'hover:border-emerald-500/40',
    button: 'bg-emerald-600 hover:bg-emerald-500 text-white',
  },
  violet: {
    label: 'Violet',
    swatch: 'bg-violet-500',
    glow: 'from-violet-500/20 via-fuchsia-500/10 to-transparent',
    gradientText: 'from-violet-500 via-fuchsia-500 to-pink-400',
    ring: 'from-violet-500 via-fuchsia-500 to-pink-500',
    badge: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
    dot: 'bg-violet-500',
    borderHover: 'hover:border-violet-500/40',
    button: 'bg-violet-600 hover:bg-violet-500 text-white',
  },
  rose: {
    label: 'Rose',
    swatch: 'bg-rose-500',
    glow: 'from-rose-500/20 via-orange-500/10 to-transparent',
    gradientText: 'from-rose-500 via-pink-500 to-orange-400',
    ring: 'from-rose-500 via-pink-500 to-amber-500',
    badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    dot: 'bg-rose-500',
    borderHover: 'hover:border-rose-500/40',
    button: 'bg-rose-600 hover:bg-rose-500 text-white',
  },
  amber: {
    label: 'Amber',
    swatch: 'bg-amber-500',
    glow: 'from-amber-500/20 via-orange-500/10 to-transparent',
    gradientText: 'from-amber-500 via-orange-500 to-yellow-400',
    ring: 'from-amber-500 via-orange-500 to-rose-500',
    badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    dot: 'bg-amber-500',
    borderHover: 'hover:border-amber-500/40',
    button: 'bg-amber-600 hover:bg-amber-500 text-white',
  },
  cyan: {
    label: 'Cyan',
    swatch: 'bg-cyan-500',
    glow: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    gradientText: 'from-cyan-400 via-sky-500 to-blue-500',
    ring: 'from-cyan-400 via-sky-500 to-indigo-500',
    badge: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
    dot: 'bg-cyan-500',
    borderHover: 'hover:border-cyan-500/40',
    button: 'bg-cyan-600 hover:bg-cyan-500 text-white',
  },
};

export function getAccent(key?: string | null) {
  return ACCENTS[(key as AccentKey) || 'indigo'] ?? ACCENTS.indigo;
}
`,

  'src/app/actions.ts': `'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { isAuthenticated, setAdminSession, clearAdminSession } from '@/lib/auth';

export async function loginAdmin(password: string) {
  if (password !== process.env.ADMIN_PASSWORD) {
    return { error: 'Invalid password' };
  }
  await setAdminSession();
  revalidatePath('/admin');
  return { success: true };
}

export async function logoutAdmin() {
  await clearAdminSession();
  revalidatePath('/admin');
}

export async function updateProfile(formData: FormData) {
  if (!(await isAuthenticated())) throw new Error('Unauthorized');

  const data = {
    name: formData.get('name') as string,
    role: formData.get('role') as string,
    bio: formData.get('bio') as string,
    email: formData.get('email') as string,
    location: (formData.get('location') as string) || null,
    avatarUrl: (formData.get('avatarUrl') as string) || null,
    resumeUrl: (formData.get('resumeUrl') as string) || null,
    githubUrl: (formData.get('githubUrl') as string) || null,
    linkedinUrl: (formData.get('linkedinUrl') as string) || null,
    accentColor: (formData.get('accentColor') as string) || 'indigo',
    availableForWork: formData.get('availableForWork') === 'on',
  };

  await prisma.profile.upsert({
    where: { id: 1 },
    update: data,
    create: { id: 1, ...data },
  });

  revalidatePath('/');
  revalidatePath('/admin');
  return { success: true };
}

export async function addProject(formData: FormData) {
  if (!(await isAuthenticated())) throw new Error('Unauthorized');

  const rawTags = (formData.get('tags') as string) || '';
  const tags = rawTags
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  await prisma.project.create({
    data: {
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      imageUrl: (formData.get('imageUrl') as string) || null,
      liveUrl: (formData.get('liveUrl') as string) || null,
      repoUrl: (formData.get('repoUrl') as string) || null,
      tags,
    },
  });

  revalidatePath('/');
  revalidatePath('/admin');
  return { success: true };
}

export async function deleteProject(id: string) {
  if (!(await isAuthenticated())) throw new Error('Unauthorized');

  await prisma.project.delete({ where: { id } });
  revalidatePath('/');
  revalidatePath('/admin');
}

export async function addTechStack(formData: FormData) {
  if (!(await isAuthenticated())) throw new Error('Unauthorized');

  const name = (formData.get('name') as string).trim();
  const category = formData.get('category') as string;
  if (!name) return { error: 'Name is required' };

  await prisma.techStack.create({ data: { name, category } });
  revalidatePath('/');
  revalidatePath('/admin');
  return { success: true };
}

export async function deleteTechStack(id: string) {
  if (!(await isAuthenticated())) throw new Error('Unauthorized');

  await prisma.techStack.delete({ where: { id } });
  revalidatePath('/');
  revalidatePath('/admin');
}

export async function addExperience(formData: FormData) {
  if (!(await isAuthenticated())) throw new Error('Unauthorized');

  await prisma.experience.create({
    data: {
      company: formData.get('company') as string,
      role: formData.get('role') as string,
      period: formData.get('period') as string,
      description: formData.get('description') as string,
    },
  });

  revalidatePath('/');
  revalidatePath('/admin');
  return { success: true };
}

export async function deleteExperience(id: string) {
  if (!(await isAuthenticated())) throw new Error('Unauthorized');

  await prisma.experience.delete({ where: { id } });
  revalidatePath('/');
  revalidatePath('/admin');
}
`,

  'src/components/ImageInput.tsx': `'use client';

import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

type Props = {
  name: string;
  label: string;
  defaultValue?: string | null;
  placeholder?: string;
  aspect?: 'square' | 'wide';
};

export function ImageInput({
  name,
  label,
  defaultValue = '',
  placeholder = 'https://... or upload from PC',
  aspect = 'wide',
}: Props) {
  const [value, setValue] = useState(defaultValue ?? '');
  const fileRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new window.Image();
      img.onload = () => {
        const maxDim = aspect === 'square' ? 400 : 1000;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/webp', 0.82);
        setValue(compressed);
        toast.success('Image ready! Click Save/Add to apply.');
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-zinc-500">{label}</label>
      <div className="flex gap-2">
        <input
          name={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-zinc-500"
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition shrink-0"
        >
          <Upload className="w-3.5 h-3.5" /> Upload
        </button>
        {value && (
          <button
            type="button"
            onClick={() => setValue('')}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:text-red-500 transition shrink-0"
            title="Clear image"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {value ? (
        <div
          className={\`overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 \${
            aspect === 'square' ? 'w-20 h-20 rounded-full' : 'w-full max-w-xs h-32 rounded-lg'
          }\`}
        >
          <img src={value} alt="Preview" className="w-full h-full object-cover" />
        </div>
      ) : (
        <div className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
          <ImageIcon className="w-3.5 h-3.5" /> Tip: Paste a GitHub avatar URL (e.g. https://github.com/username.png) or upload a file
        </div>
      )}
    </div>
  );
}
`,

  'src/components/AdminDashboard.tsx': `'use client';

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
            className={\`py-2 text-sm font-medium rounded-lg capitalize transition \${
              tab === t
                ? 'bg-white dark:bg-zinc-800 shadow-sm'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
            }\`}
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
                  className={\`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition \${
                    accent === key
                      ? 'border-zinc-900 dark:border-white bg-zinc-100 dark:bg-zinc-800'
                      : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                  }\`}
                >
                  <span className={\`w-3 h-3 rounded-full \${ACCENTS[key].swatch}\`} />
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
            <select name="category" className={\`\${inputClass} sm:w-56\`}>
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
`,

  'src/app/admin/page.tsx': `import { prisma } from '@/lib/prisma';
import { isAuthenticated } from '@/lib/auth';
import { AdminDashboard } from '@/components/AdminDashboard';
import { AdminLogin } from '@/components/AdminLogin';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const authed = await isAuthenticated();
  if (!authed) return <AdminLogin />;

  const [profile, projects, stacks, experiences] = await Promise.all([
    prisma.profile.findUnique({ where: { id: 1 } }),
    prisma.project.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.techStack.findMany({ orderBy: { createdAt: 'asc' } }),
    prisma.experience.findMany({ orderBy: { createdAt: 'desc' } }),
  ]);

  return (
    <AdminDashboard
      profile={profile}
      projects={projects}
      stacks={stacks}
      experiences={experiences}
    />
  );
}
`,

  'src/app/page.tsx': `import Link from 'next/link';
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
    title: \`\${profile.name} — \${profile.role}\`,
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
    .split(/\\s+/)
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
        className={\`pointer-events-none fixed inset-x-0 -top-40 h-[500px] bg-gradient-to-b \${accent.glow} blur-3xl -z-10\`}
      />

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-30 border-b border-zinc-200/70 dark:border-zinc-800/70 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-mono text-sm font-semibold tracking-tight flex items-center gap-2">
            <span className={\`w-2 h-2 rounded-full \${accent.dot}\`} />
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
              <p className={\`text-xl font-medium bg-gradient-to-r \${accent.gradientText} bg-clip-text text-transparent\`}>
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
                  className={\`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition \${accent.button}\`}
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
            <div className={\`p-1 rounded-full bg-gradient-to-tr \${accent.ring} shadow-xl\`}>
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
                  className={\`group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg \${accent.borderHover}\`}
                >
                  <div className="relative h-44 overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200/70 dark:border-zinc-800/70">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className={\`w-full h-full bg-gradient-to-br \${accent.glow} flex items-center justify-center\`}>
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
                            className={\`px-2.5 py-0.5 text-xs font-medium rounded-full border \${accent.badge}\`}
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
                  className={\`p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-sm space-y-3.5 transition \${accent.borderHover}\`}
                >
                  <div className="flex items-center gap-2">
                    <span className={\`w-2 h-2 rounded-full \${accent.dot}\`} />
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
                  className={\`relative p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-sm space-y-2 transition \${accent.borderHover}\`}
                >
                  <span
                    className={\`absolute -left-[33px] top-6 h-3.5 w-3.5 rounded-full \${accent.dot} ring-4 ring-white dark:ring-zinc-950\`}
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
`,
};

for (const [relativePath, content] of Object.entries(files)) {
  const fullPath = path.join(rootDir, relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log('Updated:', relativePath);
}

console.log(`
Upgrade complete! Run these commands next:
  1. npx prisma db push
  2. npx prisma generate
  3. npm run dev
`);