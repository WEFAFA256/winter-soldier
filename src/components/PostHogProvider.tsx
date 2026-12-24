"use client";

import { useEffect, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import posthog from "posthog-js";

const POSTHOG_KEY =
  process.env.NEXT_PUBLIC_POSTHOG_KEY ||
  "phc_reMJkyDZvqEyeKfcLeqXSxWykb6QXeegjAcjmeVqCsKs";
const POSTHOG_HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

let posthogInitialized = false;

function PostHogTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!POSTHOG_KEY || pathname?.startsWith("/admin")) return;

    if (!posthogInitialized) {
      posthog.init(POSTHOG_KEY, {
        api_host: POSTHOG_HOST,
        person_profiles: "identified_only",
        capture_pageview: false,
        capture_pageleave: true,
        autocapture: true,
      });
      posthogInitialized = true;
    }

    const search = searchParams?.toString();
    const url = search ? `${window.location.origin}${pathname}?${search}` : `${window.location.origin}${pathname}`;
    posthog.capture("$pageview", { $current_url: url });
  }, [pathname, searchParams]);

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        posthog.capture("phone_call_clicked", { href, page: pathname });
      } else if (href.includes("t.me/") || href.includes("telegram")) {
        posthog.capture("telegram_clicked", { href, page: pathname });
      } else if (href.includes("wa.me") || href.includes("whatsapp")) {
        posthog.capture("whatsapp_clicked", { href, page: pathname });
      } else if (href === "/booking" || href.startsWith("/booking?")) {
        posthog.capture("booking_cta_clicked", { href, page: pathname });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);

  return null;
}

export default function PostHogProvider() {
  return (
    <Suspense fallback={null}>
      <PostHogTracker />
    </Suspense>
  );
}
