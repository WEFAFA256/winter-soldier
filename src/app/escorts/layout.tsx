import type { Metadata } from "next";
import React from "react";
import JsonLd from "@/components/JsonLd";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Escort & Companion Services in Kampala | The Serenity Spa",
  description:
    "Discreet, curated escort and companion services in Kampala. Enquire privately via WhatsApp or book online with The Serenity Spa.",
  alternates: { canonical: "/escorts" },
  openGraph: {
    type: "website",
    url: "/escorts",
    title: "Escort & Companion Services in Kampala | The Serenity Spa",
    description:
      "Discreet, curated escort and companion services in Kampala. Enquire privately via WhatsApp or book online with The Serenity Spa.",
    images: [{ url: "/assets/logo.jpg", alt: "The Serenity Spa Companions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Escort & Companion Services in Kampala | The Serenity Spa",
    description: "Discreet, curated escort and companion services in Kampala.",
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
            { "@type": "ListItem", position: 2, name: "Escorts", item: `${SITE_URL}/escorts` },
          ],
        }}
      />
      {children}
    </>
  );
}
