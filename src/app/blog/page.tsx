import React from "react";
import { readBlogPosts } from "@/lib/blog-store";
import BlogClient from "./BlogClient";

export const revalidate = 30;

export default async function BlogPage() {
  const posts = await readBlogPosts();
  return <BlogClient initialPosts={posts} />;
}
