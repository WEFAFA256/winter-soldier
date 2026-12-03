import React from "react";
import { readBlogPosts } from "@/lib/blog-store";
import JsonLd from "@/components/JsonLd";
import BlogPostClient, { type BlogPostData } from "./BlogPostClient";

export const revalidate = 60;

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.executiveserenityspa.com").replace(/\/$/, "");

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const posts = await readBlogPosts();
  const post = (posts.find((p: any) => String(p?.id) === String(id)) || null) as BlogPostData | null;

  const postUrl = `${SITE_URL}/blog/${encodeURIComponent(String(post?.id ?? id))}`;
  const coverImg = post?.coverImage || post?.image;
  const parsedDate = post?.date ? new Date(post.date) : null;
  const isoDate = parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate.toISOString() : undefined;

  const schemas = post
    ? [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: String(post.title || "Wellness Article"),
          description: String(post.excerpt || post.description || post.content || "")
            .replace(/<[^>]*>/g, "")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 160),
          author: {
            "@type": "Organization",
            name: String(post.author || "The Serenity Spa"),
          },
          publisher: {
            "@type": "Organization",
            name: "The Serenity Spa",
            logo: {
              "@type": "ImageObject",
              url: `${SITE_URL}/assets/logo.jpg`,
            },
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": postUrl,
          },
          ...(coverImg ? { image: [String(coverImg)] } : {}),
          ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
            { "@type": "ListItem", position: 3, name: String(post.title || "Article"), item: postUrl },
          ],
        },
      ]
    : null;

  return (
    <>
      {schemas && <JsonLd data={schemas} />}
      <BlogPostClient id={id} initialPost={post} />
    </>
  );
}
