/* Starts the browser runtime once per page load: content data, the community store (window.BPC) and the shared
   helpers for careers, learning, posts, CV scoring and checklists. Every page script receives the same BPC object. */
import { D } from '@/lib/data/data';
import { AG } from '@/lib/data/agency';
import { artSvg } from '@/lib/data/art';
import { PAGES } from '@/lib/pages/registry';
import { route } from '@/lib/routes';
import { installRuntime } from './runtime';
import { install as careers } from './careers';
import { install as learn } from './learn';
import { install as social } from './social';
import { install as cvscore } from './cvscore';
import { install as checklist } from './checklist';

declare global {
  interface Window { BPC: any; BPC_DATA: any; BPC_AGENCY: any; BPC_ART: any; BPC_PAGES: [string, string, string][]; BPC_PARAMS: Record<string, string>; BIM3D?: any }
}

let started: Promise<any> | null = null;
export function boot(): Promise<any> {
  if (started) return started;
  started = Promise.resolve().then(() => {
    window.BPC_DATA = D;
    window.BPC_AGENCY = AG;
    window.BPC_ART = artSvg;
    /* site search lists every page that makes sense on its own */
    window.BPC_PAGES = PAGES.filter(p => p.path && !p.detail && !['member', 'scope', '404'].includes(p.name)).map(p => [p.title.split(' | ')[0], p.path!, p.desc]);
    installRuntime();
    window.BPC.route = route;
    for (const install of [careers, learn, social, cvscore, checklist]) install();
    return window.BPC;
  });
  return started;
}
