"use client";

import { usePathname } from "next/navigation";
import React from "react";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return (
      <>
        <style jsx global>{`
          html, body, *, *::before, *::after {
            cursor: auto !important;
          }
          .custom-cursor__cursor,
          .custom-cursor__cursor-two,
          .luxury-cursor__ring,
          .luxury-cursor__dot {
            display: none !important;
          }
        `}</style>
        {children}
      </>
    );
  }

  return (
    <>
      {children}

      {/* Core scripts only (unused vendor bundles removed for faster mobile load) */}
      <script defer src="/assets/vendors/jquery/jquery-3.7.0.min.js"></script>
      <script defer src="/assets/vendors/bootstrap/js/bootstrap.bundle.min.js"></script>
      <script defer src="/assets/vendors/jarallax/jarallax.min.js"></script>
      <script defer src="/assets/vendors/owl-carousel/js/owl.carousel.min.js"></script>
      <script defer src="/assets/vendors/wow/wow.js"></script>
      <script defer src="/assets/js/solox.js"></script>
    </>
  );
}
