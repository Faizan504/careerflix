'use client';
/* Runs a page's own behaviour after the server-rendered markup is on screen. The code for each page is a separate
   chunk (lib/pages/scripts.ts), so a page only downloads what it uses; the 3D scenes load only where they appear. */
import { useEffect } from 'react';
import { boot } from '@/lib/client/boot';
import { SCRIPTS } from '@/lib/pages/scripts';
import { pageInfo } from '@/lib/pages/registry';

export function PageScript({ name, params }: { name: string; params?: Record<string, string> }) {
  useEffect(() => {
    let alive = true;
    const info = pageInfo(name);
    window.BPC_PARAMS = params || {};
    if (info?.tool) document.body.dataset.tool = name; else delete document.body.dataset.tool;
    (async () => {
      const [B, mod] = await Promise.all([boot(), SCRIPTS[name]?.(), info?.bim3d ? import('@/lib/client/bim3d') : null]);
      if (!alive || !mod) return;
      B.ready(() => mod.default(B));
    })().catch(e => console.error('Page script failed:', name, e));
    return () => { alive = false; };
  }, [name, params]);
  return null;
}

/* pages without their own script still need the shared runtime: account menu, search, notifications */
export function Runtime() {
  useEffect(() => { boot().catch(e => console.error('Runtime failed to start', e)); }, []);
  return null;
}
