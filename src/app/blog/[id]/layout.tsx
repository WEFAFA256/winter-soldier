import type { Metadata } from "next";
import { readBlogPosts } from "@/lib/blog-store";

function truncateAtWord(text: string, maxLen = 155): string {
  const clean = text.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim() + "…";
}

// Article pages delegate rendering to BlogPostClient while the server layout
// supplies SEO metadata, canonical URL, and Open Graph tags.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const posts = await readBlogPosts();
  const post = posts.find((p: any) => String(p?.id) === String(id));

  if (!post) {
    return {
      title: "Article not found | The Serenity Spa",
      robots: { index: false, follow: true },
    };
  }

  const title = String(post.title || "Wellness Article");
  const rawExcerpt = String(post.excerpt || post.description || "").trim();
  const rawContent = String(post.content || "").trim();
  const combined =
    rawExcerpt.length >= 60
      ? rawExcerpt
      : rawContent.length > rawExcerpt.length
        ? rawContent
        : `${rawExcerpt} — Wellness insights from The Serenity Spa in Kampala, Uganda.`;
  const description = truncateAtWord(combined, 155);
  const canonicalPath = `/blog/${encodeURIComponent(String(post.id))}`;
  const ogImage = post.coverImage || post.image;

  return {
    title: `${title} | The Serenity Spa`,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "article",
      url: canonicalPath,
      title: `${title} | The Serenity Spa`,
      description,
      images: ogImage ? [{ url: String(ogImage) }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | The Serenity Spa`,
      description,
    },
  };
}

export default function Layout({
  children,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  return children;
}
