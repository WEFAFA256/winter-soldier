import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const name = (slug || "")
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
  const title = name && name !== " " ? `${name} - Escort Profile` : "Escort Profile";
  const description = `View ${name}'s profile, photos, videos and availability at The Serenity Spa, Kampala. Enquire privately via WhatsApp.`;
  const canonicalPath = `/escorts/${slug}`;

  return {
    title: `${title} | The Serenity Spa`,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "profile",
      url: canonicalPath,
      title: `${title} | The Serenity Spa`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | The Serenity Spa`,
      description,
    },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
