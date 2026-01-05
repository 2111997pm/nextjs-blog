import { posts } from "@/data/posts";
import BlogClient from "./BlogClient";

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}
export default async function BlogPage({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return <h1>Post not found</h1>;
  }

  return <BlogClient post={post} />;
}
