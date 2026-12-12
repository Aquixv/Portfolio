import { prisma } from '@/lib/prisma';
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
