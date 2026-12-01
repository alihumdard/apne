"use client";

import { useEffect } from "react";

/**
 * Marks the document once the reader has scrolled, so the header can fold its
 * contact strip away and keep only the navigation in view.
 *
 * A data attribute on <html> rather than React state: the header itself is a
 * Server Component in the static shell, and this keeps it that way. The
 * listener is passive and only writes when the state actually changes, so it
 * does not fight the scroller.
 */
export function HeaderShrink({ threshold = 40 }: { threshold?: number }) {
  useEffect(() => {
    const root = document.documentElement;
    let scrolled = false;

    const sync = () => {
      const next = window.scrollY > threshold;
      if (next === scrolled) return;
      scrolled = next;
      root.dataset.scrolled = next ? "true" : "false";
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });

    return () => {
      window.removeEventListener("scroll", sync);
      delete root.dataset.scrolled;
    };
  }, [threshold]);

  return null;
}
