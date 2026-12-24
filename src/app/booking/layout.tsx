import type { Metadata } from "next";
import React from "react";
import JsonLd from "@/components/JsonLd";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Book a Massage in Kampala | Executive Serenity Spa",
  description:
    "Book a massage, VIP package, or mobile spa session in Kampala. Choose Sir Apollo Kaggwa Rd or Mengo branch — Pay at Spa or online via MTN/Airtel MoMo.",
  keywords: [
    "book massage Kampala",
    "spa appointment Kampala",
    "MTN MoMo spa booking",
    "Airtel Money massage booking",
    "Executive Serenity Spa booking",
  ],
  alternates: { canonical: "/booking" },
  openGraph: {
    type: "website",
    url: "/booking",
    title: "Book a Massage in Kampala | Executive Serenity Spa",
    description:
      "Reserve your appointment 24/7 at Sir Apollo Kaggwa Rd or Mengo — pay at the spa or online with MTN MoMo / Airtel Money.",
    images: [{ url: "/assets/images/about/about-massage.jpg", alt: "Book at Executive Serenity Spa" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Massage in Kampala | Executive Serenity Spa",
    description: "Book a massage in Kampala — Pay at Spa or online via MTN MoMo / Airtel Money.",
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
            { "@type": "ListItem", position: 2, name: "Book Appointment", item: `${SITE_URL}/booking` },
          ],
        }}
      />
      {children}
    </>
  );
}
