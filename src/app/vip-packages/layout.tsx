import type { Metadata } from "next";
import React from "react";
import JsonLd from "@/components/JsonLd";
import { workerApi } from "@/lib/r2-media";
import { splitServiceCatalog, parseServicePrice, isRealServiceTitle } from "@/lib/service-order";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "VIP Spa Packages in Kampala | Executive Serenity Spa",
  description:
    "Luxury VIP spa packages, 4-hands & 6-hands massage rituals, and private executive suites in Kampala. Open 24/7 — book online or pay at the spa.",
  keywords: [
    "VIP spa packages Kampala",
    "4 hands massage Kampala",
    "6 hands massage Kampala",
    "luxury private spa Kampala",
    "couples VIP spa Uganda",
    "executive spa Kampala",
  ],
  alternates: { canonical: "/vip-packages" },
  openGraph: {
    type: "website",
    url: "/vip-packages",
    title: "VIP Spa Packages in Kampala | Executive Serenity Spa",
    description:
      "Luxury VIP spa packages, 4-hands & 6-hands massage rituals, and private executive suites in Kampala.",
    images: [{ url: "/assets/images/backgrounds/slider-2-2.jpg", alt: "Executive Serenity Spa VIP Packages" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VIP Spa Packages in Kampala | Executive Serenity Spa",
    description: "Premium VIP spa packages and private sessions in Kampala.",
  },
};

export default async function Layout({ children }: { children: React.ReactNode }) {
  let vipItems: Record<string, unknown>[] = [];
  try {
    const res = await workerApi<{ ok?: boolean; content?: any }>("/api/content", {}, { admin: false });
    if (res.response.ok && res.data?.content) {
      const { vipServices } = splitServiceCatalog(res.data.content);
      vipItems = vipServices
        .filter((s: any) => isRealServiceTitle(s?.title))
        .map((s: any, i: number) => {
          const price = parseServicePrice(s?.price);
          return {
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: String(s.title).trim(),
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
        { "@type": "ListItem", position: 2, name: "VIP Packages", item: `${SITE_URL}/vip-packages` },
      ],
    },
  ];
  if (vipItems.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "VIP Spa Packages",
      itemListElement: vipItems,
    });
  }

  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
