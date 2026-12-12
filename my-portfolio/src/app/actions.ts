'use server';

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
