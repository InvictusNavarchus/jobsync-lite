// @ts-nocheck
import type { PageServerLoad } from './$types';

export const load = async (event: Parameters<PageServerLoad>[0]) => {
  return {
    session: await event.locals.auth()
  };
};
