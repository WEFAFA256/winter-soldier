import type { Metadata } from "next";
import React from "react";
import JsonLd from "@/components/JsonLd";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Massage & Wellness Blog | Executive Serenity Spa",
  description:
    "Expert massage guides, stress-relief tips, skincare advice, and wellness articles from Executive Serenity Spa in Kampala, Uganda.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: "Massage & Wellness Blog | Executive Serenity Spa",
    description:
      "Expert massage guides, stress-relief tips, skincare advice, and wellness articles from Executive Serenity Spa in Kampala.",
    images: [{ url: "/assets/images/backgrounds/blog-header-bg.jpg", alt: "Executive Serenity Spa Wellness Journal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Massage & Wellness Blog | Executive Serenity Spa",
    description: "Massage guides, wellness tips and spa news from Executive Serenity Spa.",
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
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          ],
        }}
      />
      {children}
    </>
  );
}
