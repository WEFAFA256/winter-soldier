import type { Metadata } from "next";
import React from "react";
import JsonLd from "@/components/JsonLd";
import { workerApi } from "@/lib/r2-media";
import { parseServicePrice, isRealServiceTitle } from "@/lib/service-order";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Mobile Massage & Hotel Outcall Spa in Kampala | The Serenity Spa",
  description:
    "24/7 professional mobile massage delivered to your hotel or home in Kololo, Nakasero, Bugolobi, Muyenga, Ntinda, Munyonyo, and Greater Kampala.",
  keywords: [
    "mobile massage Kampala",
    "outcall massage Kampala",
    "home massage service Kampala",
    "hotel massage Kololo Nakasero",
    "24 hour mobile massage Uganda",
  ],
  alternates: { canonical: "/mobile-massage" },
  openGraph: {
    type: "website",
    url: "/mobile-massage",
    title: "Mobile Massage & Outcall Spa in Kampala | The Serenity Spa",
    description:
      "Professional mobile massage delivered to your hotel, residence, or executive apartment anywhere in Kampala, 24/7.",
    images: [{ url: "/assets/images/about/about-massage.jpg", alt: "The Serenity Spa Mobile Massage" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile Massage in Kampala | The Serenity Spa",
    description: "Professional mobile massage delivered to your hotel or home in Kampala.",
  },
};

export default async function Layout({ children }: { children: React.ReactNode }) {
  let mobileItems: Record<string, unknown>[] = [];
  try {
    const res = await workerApi<{ ok?: boolean; content?: any }>("/api/content", {}, { admin: false });
    const raw = res.response.ok ? res.data?.content?.mobileMassage : null;
    if (Array.isArray(raw)) {
      mobileItems = raw
        .filter((s: any) => isRealServiceTitle(s?.title))
        .map((s: any, i: number) => {
          const price = parseServicePrice(s?.price);
          return {
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: `${String(s.title).trim()} (Mobile Massage)`,
              provider: { "@id": `${SITE_URL}/#organization` },
              areaServed: "Kampala, Uganda",
              ...(Number.isFinite(price) && price > 0
                ? {
                    offers: {
                      "@type": "Offer",
                      priceCurrency: "UGX",
                      price: Math.round(price),
                      url: `${SITE_URL}/booking?service=${encodeURIComponent(String(s.title).trim())}`,
                    },
                  }
                : {}),
            },
          };
        });
    }
  } catch {
    // omit dynamic items if offline
  }

  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Mobile Massage", item: `${SITE_URL}/mobile-massage` },
      ],
    },
  ];
  if (mobileItems.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Mobile Massage Services",
      itemListElement: mobileItems,
    });
  }

  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
