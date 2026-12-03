"use client";

import { useEffect, useRef, useState } from "react";

/**
 * useScrollFloat — float-in animation triggered as cards enter the viewport.
 *
 * Defaults to visible (`""`, opacity: 1) on SSR and for automated crawlers
 * (Googlebot / GSC Live Test) so cards are never hidden in crawler screenshots.
 */
export function useScrollFloat<T extends HTMLElement>(options?: {
  /** Stagger delay in seconds (default 0) */
  delay?: number;
  /** Fraction of the element that must be visible before triggering (default 0.1) */
  threshold?: number;
  /** Bottom rootMargin offset to trigger a bit earlier (default "-40px") */
  rootMargin?: string;
}) {
  const ref = useRef<T>(null);
  const [floatClass, setFloatClass] = useState<"" | "sf-in" | "sf-out">("");

  const delay = options?.delay ?? 0;
  const threshold = options?.threshold ?? 0.1;
  const rootMargin = options?.rootMargin ?? "0px 0px -40px 0px";

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    // Never hide cards from search-engine / headless screenshot crawlers.
    if (/bot|google|crawl|spider|lighthouse|headless/i.test(navigator.userAgent || "")) {
      setFloatClass("sf-in");
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setFloatClass("sf-in");
    } else {
      setFloatClass("sf-out");
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFloatClass("sf-in");
        } else {
          setFloatClass("sf-out");
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return {
    ref,
    floatClass,
    style: { "--sf-delay": `${delay}s` } as React.CSSProperties,
  };
}
