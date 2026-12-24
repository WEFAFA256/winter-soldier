import type { Metadata } from "next";
import React from "react";
import JsonLd from "@/components/JsonLd";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Spa Gallery in Kampala | Executive Serenity Spa",
  description:
    "Explore private treatment suites, massage rooms, and luxury wellness spaces at Executive Serenity Spa in Kampala, Uganda.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    type: "website",
    url: "/gallery",
    title: "Spa Gallery in Kampala | Executive Serenity Spa",
    description:
      "Private treatment suites, massage rooms, and luxury wellness spaces at Executive Serenity Spa in Kampala.",
    images: [{ url: "/assets/images/gallery/gallery-1-1.jpg", alt: "Executive Serenity Spa Gallery" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spa Gallery | Executive Serenity Spa",
    description: "A look inside Executive Serenity Spa — treatment rooms, suites and experiences.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Gallery", item: `${SITE_URL}/gallery` },
          ],
        }}
      />
      {children}
    </>
  );
}
