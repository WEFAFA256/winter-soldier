import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site-url";
import { readBlogPosts } from "@/lib/blog-store";
import { workerApi } from "@/lib/r2-media";
import { escortSlug } from "@/lib/escorts";
import { normalizeSiteVideos } from "@/lib/site-videos";
import { splitServiceCatalog, isRealServiceTitle } from "@/lib/service-order";

export const dynamic = "force-dynamic";

const STATIC_LASTMOD = new Date("2026-12-03T00:00:00.000Z");

function toAbsUrl(raw: unknown, origin: string): string | null {
  const s = String(raw || "").trim();
  if (!s || /^data:/i.test(s)) return null;
  if (/^https?:\/\//i.test(s)) return s;
  if (s.startsWith("/")) return `${origin}${s}`;
  return null;
}

function collectImages(items: unknown[], origin: string, limit = 50): string[] {
  const seen = new Set<string>();
  for (const raw of items) {
    const abs = toAbsUrl(raw, origin);
    if (abs) {
      seen.add(abs);
      if (seen.size >= limit) break;
    }
  }
  return [...seen];
}

function postDate(post: any): Date {
  const raw = post?.updatedAt ?? post?.date ?? post?.createdAt ?? post?.publishedAt ?? post?.id;
  if (raw === undefined || raw === null || raw === "") return STATIC_LASTMOD;
  const d = raw instanceof Date ? raw : new Date(raw);
  return Number.isNaN(d.getTime()) ? STATIC_LASTMOD : d;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await siteOrigin();

  const [contentResult, galleryResult] = await Promise.allSettled([
    workerApi<{ ok?: boolean; content?: any }>("/api/content", {}, { admin: false }),
    workerApi<{ ok?: boolean; images?: any[] }>("/api/gallery", {}, { admin: false }),
  ]);

  const content =
    contentResult.status === "fulfilled" && contentResult.value.response.ok
      ? contentResult.value.data?.content || {}
      : {};

  const galleryImagesRaw =
    galleryResult.status === "fulfilled" && galleryResult.value.response.ok
      ? galleryResult.value.data?.images || []
      : [];

  const posts =
    Array.isArray(content?.blogs) && content.blogs.length > 0
      ? content.blogs
      : await readBlogPosts();

  const { services, vipServices } = splitServiceCatalog(content);
  const mobileServices = Array.isArray(content?.mobileMassage) ? content.mobileMassage : [];

  const serviceImages = collectImages(
    services.filter((s: any) => isRealServiceTitle(s?.title)).map((s: any) => s?.image || s?.img),
    origin
  );
  const vipImages = collectImages(
    vipServices.filter((s: any) => isRealServiceTitle(s?.title)).map((s: any) => s?.image || s?.img),
    origin
  );
  const mobileImages = collectImages(
    mobileServices.filter((s: any) => isRealServiceTitle(s?.title)).map((s: any) => s?.image || s?.img),
    origin
  );
  const galleryImages = collectImages(
    Array.isArray(galleryImagesRaw) ? galleryImagesRaw.map((g: any) => g?.src || g?.url) : [],
    origin,
    100
  );

  const escortsList = Array.isArray(content?.escorts) ? content.escorts : [];
  const escortImages = collectImages(
    escortsList.map((e: any) => e?.image),
    origin
  );

  const massageVideos = normalizeSiteVideos(content?.massageVideos)
    .map((v) => {
      const thumb =
        toAbsUrl(v.poster, origin) ||
        (v.youtubeId ? `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg` : null) ||
        `${origin}/assets/images/backgrounds/video-bg-1-1.jpg`;
      const contentLoc = toAbsUrl(v.videoUrl, origin) || undefined;
      const playerLoc = v.youtubeId
        ? `https://www.youtube-nocookie.com/embed/${v.youtubeId}`
        : undefined;
      if (!contentLoc && !playerLoc) return null;
      return {
        title: v.title || "The Serenity Spa Massage Video",
        thumbnail_loc: thumb,
        description: (v.description || `${v.title} at The Serenity Spa in Kampala.`).slice(0, 2000),
        ...(contentLoc ? { content_loc: contentLoc } : {}),
        ...(playerLoc ? { player_loc: playerLoc } : {}),
      };
    })
    .filter((v): v is NonNullable<typeof v> => v !== null);

  const postList: any[] = Array.isArray(posts) ? posts : [];
  const latestPostDate = postList.reduce((latest: Date, p: any) => {
    const d = postDate(p);
    return d > latest ? d : latest;
  }, STATIC_LASTMOD);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${origin}/`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "daily",
      priority: 1.0,
      images: collectImages(
        [
          "/assets/images/backgrounds/slider-2-1.jpg",
          "/assets/images/about/about-massage.jpg",
        ],
        origin
      ),
    },
    {
      url: `${origin}/services`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.9,
      ...(serviceImages.length ? { images: serviceImages } : {}),
    },
    {
      url: `${origin}/vip-packages`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.9,
      ...(vipImages.length ? { images: vipImages } : {}),
    },
    {
      url: `${origin}/mobile-massage`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.9,
      ...(mobileImages.length ? { images: mobileImages } : {}),
    },
    {
      url: `${origin}/booking`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${origin}/massage-videos`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.8,
      ...(massageVideos.length ? { videos: massageVideos } : {}),
    },
    {
      url: `${origin}/gallery`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.7,
      ...(galleryImages.length ? { images: galleryImages } : {}),
    },
    {
      url: `${origin}/blog`,
      lastModified: latestPostDate,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${origin}/escorts`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.7,
      ...(escortImages.length ? { images: escortImages } : {}),
    },
  ];

  const articleEntries: MetadataRoute.Sitemap = posts
    .filter((p: any) => p && p.id !== undefined && p.id !== null && p.id !== "")
    .map((p: any) => {
      const imgs = collectImages([p.coverImage, p.image], origin);
      return {
        url: `${origin}/blog/${encodeURIComponent(String(p.id))}`,
        lastModified: postDate(p),
        changeFrequency: "monthly" as const,
        priority: 0.7,
        ...(imgs.length ? { images: imgs } : {}),
      };
    });

  const seenEscortSlugs = new Set<string>();
  const escortEntries: MetadataRoute.Sitemap = [];
  for (const e of escortsList) {
    const slug = String(e?.slug || "").trim() || escortSlug(String(e?.name || ""));
    if (!slug || seenEscortSlugs.has(slug)) continue;
    seenEscortSlugs.add(slug);
    const imgs = collectImages([e?.image, ...(Array.isArray(e?.gallery) ? e.gallery : [])], origin, 20);
    escortEntries.push({
      url: `${origin}/escorts/${encodeURIComponent(slug)}`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.6,
      ...(imgs.length ? { images: imgs } : {}),
    });
  }

  return [...staticPages, ...articleEntries, ...escortEntries];
}
