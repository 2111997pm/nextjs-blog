"use client";

import AddCommentSection from "@/components/AddCommentSection";
import BlogContent from "@/components/BlogContent";
import BlogHero from "@/components/BlogHero";
import CommentsList from "@/components/CommentsList";
import RelatedArticles from "@/components/RelatedArticles";
import Sidebar from "@/components/Sidebar";
import { useState, useEffect } from "react";
import AuthorCarousel from "@/components/AuthorCarousel";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import Link from "next/link";
import { posts } from "@/data/posts";
import CommentsSkeleton from "@/components/CommentsSkeleton";
import CommentsError from "@/components/CommentsError";

export default function HomePage() {
  const [comments, setComments] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isTabletOrMobile = useMediaQuery("(max-width: 1024px)");

  useEffect(() => {
    async function fetchComments() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("https://dummyjson.com/comments");

        if (!res.ok) {
          throw new Error("Failed to fetch comments");
        }

        const data = await res.json();

        const formatted = data.comments.slice(0, 5).map((c) => ({
          id: c.id,
          name: c.user.username,
          text: c.body,
          rating: Math.floor(Math.random() * 2) + 4,
          date: "22 Jul 2022",
          avatar: "/images/comment_1.png",
        }));

        setComments(formatted);
      } catch (err) {
        setError("Unable to load comments. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchComments();
  }, []);

  function handleAddComment(newComment) {
    setComments((prev) => [newComment, ...prev]);
  }

  return (
    <>
      <BlogHero />
      <main className="container section">
        <h2>Latest Articles</h2>

        <div className="posts-grid">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="post-card"
            >
              <p className="post-card__date">{post.date}</p>
              <h3 className="post-card__title">{post.title}</h3>
              <p className="post-card__excerpt">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </main>

      <section className="container section grid-main">
        <BlogContent />
        <Sidebar />
      </section>

      {isTabletOrMobile && <AuthorCarousel />}

      {loading && <CommentsSkeleton />}
      {error && <CommentsError message={error} />}
      {!loading && !error && <CommentsList comments={comments} />}

      <AddCommentSection onAddComment={handleAddComment} />
      <RelatedArticles />
    </>
  );
}
