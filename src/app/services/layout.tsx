import type { Metadata } from "next";
import React from "react";
import JsonLd from "@/components/JsonLd";
import { workerApi } from "@/lib/r2-media";
import { splitServiceCatalog, parseServicePrice, isRealServiceTitle } from "@/lib/service-order";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Massage & Wellness Services in Kampala | The Serenity Spa",
  description:
    "Explore Swedish, deep tissue, hot stone, aromatherapy, body scrub, and couples massage packages at The Serenity Spa in Kampala.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "/services",
    title: "Massage & Wellness Services in Kampala | The Serenity Spa",
    description:
      "Explore Swedish, deep tissue, hot stone, aromatherapy, body scrub, and couples massage packages at The Serenity Spa in Kampala.",
    images: [{ url: "/assets/images/backgrounds/services-header-bg.jpg", alt: "The Serenity Spa Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Massage & Wellness Services in Kampala | The Serenity Spa",
    description: "Explore massage, body care and spa packages at The Serenity Spa in Kampala.",
  },
};

export default async function Layout({ children }: { children: React.ReactNode }) {
  let serviceItems: Record<string, unknown>[] = [];
  try {
    const res = await workerApi<{ ok?: boolean; content?: any }>("/api/content", {}, { admin: false });
    if (res.response.ok && res.data?.content) {
      const { services } = splitServiceCatalog(res.data.content);
      serviceItems = services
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
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
      ],
    },
  ];
  if (serviceItems.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Massage & Wellness Services",
      itemListElement: serviceItems,
    });
  }

  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
