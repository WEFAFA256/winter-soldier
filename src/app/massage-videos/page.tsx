import type { Metadata } from "next";
import { workerApi } from "@/lib/r2-media";
import { normalizeSiteVideos, type SiteVideo } from "@/lib/site-videos";
import JsonLd from "@/components/JsonLd";
import MassageVideosClient from "./MassageVideosClient";

export const revalidate = 30;

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Massage Videos & Spa Sessions | The Serenity Spa",
  description:
    "Watch real massage sessions, therapeutic techniques, and luxury spa treatments from our therapists at The Serenity Spa in Kampala.",
  alternates: { canonical: "/massage-videos" },
  openGraph: {
    type: "website",
    url: "/massage-videos",
    title: "Massage Videos & Spa Sessions | The Serenity Spa",
    description:
      "Watch real massage sessions, therapeutic techniques, and luxury spa treatments from our therapists at The Serenity Spa in Kampala.",
    images: [{ url: "/assets/images/backgrounds/video-bg-1-1.jpg", alt: "The Serenity Spa Massage Videos" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Massage Videos & Spa Sessions | The Serenity Spa",
    description:
      "Watch real massage sessions and treatments from The Serenity Spa in Kampala.",
  },
};

async function getInitialMassageVideos(): Promise<SiteVideo[] | undefined> {
  try {
    const contentRes = await workerApi<{ ok?: boolean; content?: any }>(
      "/api/content",
      {},
      { admin: false }
    );
    if (contentRes.response.ok && contentRes.data?.content) {
      return normalizeSiteVideos(contentRes.data.content.massageVideos);
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export default async function MassageVideosPage() {
  const initialVideos = await getInitialMassageVideos();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Massage Videos", item: `${SITE_URL}/massage-videos` },
    ],
  };

  const videoSchemas = (initialVideos || []).slice(0, 12).map((v) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.description || `${v.title} at The Serenity Spa in Kampala.`,
    thumbnailUrl: v.poster
      ? [v.poster]
      : v.youtubeId
        ? [`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`]
        : [`${SITE_URL}/assets/images/backgrounds/video-bg-1-1.jpg`],
    ...(v.videoUrl ? { contentUrl: v.videoUrl } : {}),
    ...(v.youtubeId ? { embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtubeId}` } : {}),
  }));

  return (
    <>
      <JsonLd data={[breadcrumbSchema, ...videoSchemas]} />
      <MassageVideosClient initialVideos={initialVideos} />
    </>
  );
}
