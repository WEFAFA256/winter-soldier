import type { Metadata } from "next";
import React from "react";
import JsonLd from "@/components/JsonLd";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Book a Massage Appointment in Kampala | The Serenity Spa",
  description:
    "Book a Swedish, deep tissue, VIP, or mobile massage session in Kampala online and pay securely with MTN MoMo or Airtel Money.",
  keywords: [
    "book massage Kampala",
    "spa appointment Kampala",
    "MTN MoMo spa booking",
    "Airtel Money massage booking",
    "The Serenity Spa booking",
  ],
  alternates: { canonical: "/booking" },
  openGraph: {
    type: "website",
    url: "/booking",
    title: "Book an Appointment | The Serenity Spa",
    description:
      "Book a massage, VIP package, or mobile spa session in Kampala and pay securely online with MTN MoMo or Airtel Money.",
    images: [{ url: "/assets/images/about/about-massage.jpg", alt: "Book at The Serenity Spa" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book an Appointment | The Serenity Spa",
    description: "Book a massage or spa treatment in Kampala with MTN MoMo or Airtel Money.",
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
