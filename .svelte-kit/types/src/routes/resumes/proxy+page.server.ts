// @ts-nocheck
import type { PageServerLoad } from './$types';
import prisma from '../../lib/db';

export const load = async (event: Parameters<PageServerLoad>[0]) => {
  const session = await event.locals.auth();

  if (!session?.user?.id) {
    return { resumes: [] };
  }

  const profiles = await prisma.profile.findMany({
    where: { userId: session.user.id },
    include: { resumes: true },
    orderBy: { createdAt: 'desc' }
  });

  const allResumes = profiles.flatMap(p => p.resumes);

  return {
    resumes: allResumes.map(r => ({
      id: r.id,
      name: r.name,
      createdAt: r.createdAt
    }))
  };
};