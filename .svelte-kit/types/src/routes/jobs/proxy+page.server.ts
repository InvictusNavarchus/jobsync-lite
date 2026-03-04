// @ts-nocheck
import type { PageServerLoad } from './$types';
import prisma from '../../lib/db';

export const load = async (event: Parameters<PageServerLoad>[0]) => {
  const session = await event.locals.auth();

  if (!session?.user?.id) {
    return { jobs: [] };
  }

  const jobs = await prisma.job.findMany({
    where: { userId: session.user.id },
    include: {
      Company: true,
      JobTitle: true,
      Status: true,
    },
    orderBy: { createdAt: 'desc' }
  });

  return {
    jobs: jobs.map(job => ({
      id: job.id,
      title: job.JobTitle.label,
      company: job.Company.label,
      status: job.Status.label,
      url: job.jobUrl
    }))
  };
};