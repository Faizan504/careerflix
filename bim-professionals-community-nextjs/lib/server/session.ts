/* The signed-in member and the state they may see, for the first server render of a page. */
import 'server-only';
import { cookies, headers } from 'next/headers';
import { cache } from 'react';
import { state, viewer, COOKIE, type Ctx } from './api';

export const serverState = cache(async () => {
  const jar = await cookies(), h = await headers();
  const ctx: Ctx = { token: jar.get(COOKIE)?.value || null, ip: '0', https: h.get('x-forwarded-proto') === 'https' };
  const u = await viewer(ctx);
  return state(u);
});
