"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = "[data-reveal], .cf-words, [data-watch]";

/**
 * Drives the New UI motion system: toggles `data-inview` on [data-reveal] / .cf-words
 * elements as they enter and leave the viewport (and `data-from="above"` when they
 * leave upwards, so they re-enter from the right direction). Watches the DOM so
 * content that mounts later (tabs, route changes) animates too.
 */
export function MotionProvider() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("cf-motion");
      return;
    }
    root.classList.add("cf-motion");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) {
            el.dataset.inview = "true";
            el.removeAttribute("data-from");
          } else if (el.dataset.inview === "true") {
            el.dataset.inview = "false";
            if (e.boundingClientRect.top < 0) el.dataset.from = "above";
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const seen = new WeakSet<Element>();
    const scan = (node: ParentNode) => {
      node.querySelectorAll(SELECTOR).forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          io.observe(el);
        }
      });
    };
    scan(document);
    const mo = new MutationObserver((muts) => {
      for (const m of muts) m.addedNodes.forEach((n) => n instanceof Element && (n.matches?.(SELECTOR) ? (seen.add(n), io.observe(n)) : null, scan(n)));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
  return null;
}

/** Inline script for <head>: enable motion before first paint to avoid a flash of un-animated content. */
export const motionBootScript = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('cf-motion')}catch(e){}`;
