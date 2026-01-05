"use client";

import { useEffect, useState } from "react";
import EditPostClient from "@/components/EditPostClient";

export default function BlogClient({ post }) {
  const storageKey = `blog-content-${post.slug}`;

  const [content, setContent] = useState(post.body);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setContent(saved);
    }
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, content);
  }, [content, storageKey]);

  return (
    <main style={{ maxWidth: 900, margin: "40px auto" }}>
      <h1>{post.title}</h1>
      <p style={{ color: "#6b7280" }}>{post.date}</p>

      <div dangerouslySetInnerHTML={{ __html: content }} />
      <EditPostClient content={content} onSave={setContent} />
    </main>
  );
}
