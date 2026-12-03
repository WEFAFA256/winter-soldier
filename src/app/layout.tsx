import type { Metadata } from "next";
import "./globals.css";
import FloatingContactButtons from "@/components/FloatingContactButtons";
import AppShell from "@/components/AppShell";
import { ContactProvider } from "@/components/ContactProvider";
import JsonLd from "@/components/JsonLd";

// Production origin is the safe fallback so canonical/OG URLs are correct even
// if the platform env var is momentarily missing. Never emit localhost in HTML.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "The Serenity Spa | Luxury Massage & Wellness Center",
  description:
    "The Serenity Spa is a premier luxury wellness center in Kampala offering hydrotherapy, relaxing massages, and holistic treatments.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_UG",
    siteName: "The Serenity Spa",
    url: SITE_URL,
    title: "The Serenity Spa | Luxury Massage & Wellness Center",
    description: "Luxury massage and wellness treatments in Kampala, Uganda.",
    // Search / social results show the actual site logo, not a placeholder.
    images: [
      {
        url: "/assets/logo.jpg",
        width: 320,
        height: 320,
        alt: "The Serenity Spa",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/assets/images/favicons/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/assets/images/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/images/favicons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: { url: "/assets/images/favicons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  manifest: "/assets/images/favicons/site.webmanifest",
  verification: {
    google: "GZ6isS8hesxm0StwVaoEs09tOAi6g0fAcDjRnkOKKJo",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cormorant:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700;1,800&display=swap"
          rel="stylesheet"
        />

        {/* Vendor CSS must be discovered in <head> so the first paint is already
            the dark themed page instead of a white/8px-margin browser default. */}
        <link rel="stylesheet" href="/assets/vendors/bootstrap/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/vendors/bootstrap-select/bootstrap-select.min.css" />
        <link rel="stylesheet" href="/assets/vendors/animate/animate.min.css" />
        <link rel="stylesheet" href="/assets/vendors/fontawesome/css/all.min.css" />
        <link rel="stylesheet" href="/assets/vendors/jquery-ui/jquery-ui.css" />
        <link rel="stylesheet" href="/assets/vendors/jarallax/jarallax.css" />
        <link rel="stylesheet" href="/assets/vendors/jquery-magnific-popup/jquery.magnific-popup.css" />
        <link rel="stylesheet" href="/assets/vendors/nouislider/nouislider.min.css" />
        <link rel="stylesheet" href="/assets/vendors/nouislider/nouislider.pips.css" />
        <link rel="stylesheet" href="/assets/vendors/tiny-slider/tiny-slider.css" />
        <link rel="stylesheet" href="/assets/vendors/solox-icons/style.css" />
        <link rel="stylesheet" href="/assets/vendors/owl-carousel/css/owl.carousel.min.css" />
        <link rel="stylesheet" href="/assets/vendors/owl-carousel/css/owl.theme.default.min.css" />
        <link rel="stylesheet" href="/assets/css/solox.css" />
        <link rel="stylesheet" href="/assets/css/solox-dark.css" />

        <style>{`html, body { margin: 0; padding: 0; background: #141216; color-scheme: dark; }`}</style>
      </head>
      <body className="custom-cursor">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "DaySpa",
            "@id": `${SITE_URL}/#organization`,
            name: "The Serenity Spa",
            url: SITE_URL,
            logo: `${SITE_URL}/assets/logo.jpg`,
            image: `${SITE_URL}/assets/images/about/about-massage.jpg`,
            email: "theserenitybookings@gmail.com",
            priceRange: "UGX 100,000 - UGX 1,200,000",
            currenciesAccepted: "UGX",
            paymentAccepted: "MTN MoMo, Airtel Money, Cash",
            address: [
              {
                "@type": "PostalAddress",
                streetAddress: "Sir Apollo Kaggwa Road",
                addressLocality: "Kampala",
                addressCountry: "UG",
              },
              {
                "@type": "PostalAddress",
                streetAddress: "Mengo, Opposite Mengo Hospital",
                addressLocality: "Kampala",
                addressCountry: "UG",
              },
            ],
            areaServed: {
              "@type": "City",
              name: "Kampala",
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ],
                opens: "00:00",
                closes: "23:59",
              },
            ],
          }}
        />
        <ContactProvider>
          <AppShell>
            {children}
          </AppShell>
          <FloatingContactButtons />
        </ContactProvider>
      </body>
    </html>
  );
}
