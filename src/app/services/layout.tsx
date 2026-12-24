import type { Metadata } from "next";
import React from "react";
import JsonLd from "@/components/JsonLd";
import { workerApi } from "@/lib/r2-media";
import { splitServiceCatalog, parseServicePrice, isRealServiceTitle } from "@/lib/service-order";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Massage & Spa Services in Kampala | Executive Serenity Spa",
  description:
    "Swedish, deep tissue, hot stone, aromatherapy, body scrubs & couples massage in Mengo and Sir Apollo Kaggwa Rd, Kampala. Open 24/7.",
  keywords: [
    "massage services Kampala",
    "Swedish massage Kampala",
    "deep tissue massage Kampala",
    "hot stone massage Uganda",
    "aromatherapy spa Kampala",
    "body scrub Kampala",
    "couples massage Kampala",
    "sports massage Kampala",
    "best spa in Kampala",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "/services",
    title: "Massage & Spa Services in Kampala | Executive Serenity Spa",
    description:
      "Swedish, deep tissue, hot stone, aromatherapy, body scrubs & couples massage in Kampala. Open 24/7.",
    images: [{ url: "/assets/images/backgrounds/services-header-bg.jpg", alt: "Executive Serenity Spa Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Massage & Spa Services in Kampala | Executive Serenity Spa",
    description: "Explore massage, body care and spa packages at Executive Serenity Spa in Kampala.",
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

  schemas.push({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What massage and spa services does The Serenity Spa offer in Kampala?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Serenity Spa offers Swedish massage, deep tissue massage, hot stone therapy, aromatherapy, body scrubs, sports massage, signature relaxation massages, couples massages, and luxury VIP packages.",
        },
      },
      {
        "@type": "Question",
        name: "Where is The Serenity Spa located in Kampala and what are your opening hours?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We operate two branches in Kampala: Sir Apollo Kaggwa Road and Mengo (opposite Mengo Hospital). Both branches are open 24 hours a day, 7 days a week.",
        },
      },
      {
        "@type": "Question",
        name: "How can I book and pay for a massage at Executive Serenity Spa?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can book online at executiveserenityspa.com/booking and choose Pay at Spa or pay online via MTN MoMo or Airtel Money. You can also call or message us on Telegram.",
        },
      },
      {
        "@type": "Question",
        name: "Do you offer mobile or hotel outcall massage in Kampala?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Our mobile massage therapists deliver full spa treatments to hotels, apartments, and residences across Kololo, Nakasero, Bugolobi, Muyenga, Ntinda, Munyonyo, and Greater Kampala.",
        },
      },
    ],
  });

  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
