import type { Metadata } from "next";
import React from "react";
import JsonLd from "@/components/JsonLd";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Spa Gallery & Treatment Suites | The Serenity Spa",
  description:
    "A look inside The Serenity Spa in Kampala — private treatment rooms, relaxation suites, therapists, and luxury wellness experiences.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    type: "website",
    url: "/gallery",
    title: "Spa Gallery & Treatment Suites | The Serenity Spa",
    description:
      "A look inside The Serenity Spa in Kampala — private treatment rooms, therapists, and luxury wellness experiences.",
    images: [{ url: "/assets/images/gallery/gallery-1-1.jpg", alt: "The Serenity Spa Gallery" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spa Gallery | The Serenity Spa",
    description: "A look inside The Serenity Spa — treatment rooms, therapists and experiences.",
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
