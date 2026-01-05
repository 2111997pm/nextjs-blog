"use client";

import { useState } from "react";
import "../css/AddCommentSection.css";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export default function AddCommentSection({ onAddComment }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState("good");

  const isMobile = useMediaQuery("(max-width: 767px)");

  const ratingMap = {
    bad: 1,
    poor: 2,
    average: 3,
    happy: 4,
    good: 5,
  };

  const ratings = [
    { key: "bad", label: "😡" },
    { key: "poor", label: "😕" },
    { key: "average", label: "😐" },
    { key: "happy", label: "🙂" },
    { key: "good", label: "😄" },
  ];

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !email || !comment) return;

    const newComment = {
      id: Date.now(),
      name,
      email,
      avatar: "/images/comment_1.png",
      text: comment,
      rating: ratingMap[rating],
      date: new Date().toDateString(),
    };

    onAddComment(newComment);

    setName("");
    setEmail("");
    setComment("");
    setRating("good");
  }

  return (
    <section className="add-comment">
      <h3 className="add-comment__title">Add A Comment</h3>
      <form className="add-comment__form" onSubmit={handleSubmit}>
        <div className="add-comment__left">
          <div className="add-comment__field">
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="add-comment__field">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="add-comment__right">
          <label>Comment</label>
          <textarea
            placeholder="Comment Anything..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          />
        </div>
        <div className="add-comment__rating-strip">
          <span className="add-comment__rating-text">
            Rate The Usefulness Of The Article
          </span>

          <div className="add-comment__rating-actions">
            {ratings.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setRating(r.key)}
                className={`emoji ${rating === r.key ? "active" : ""}`}
              >
                {r.label}
              </button>
            ))}

            <span className="rating-badge">
              {rating.charAt(0).toUpperCase() + rating.slice(1)}
            </span>

            {!isMobile && (
              <button type="submit" className="send-btn">
                💬 Send
              </button>
            )}
          </div>
          {isMobile && (
            <button type="submit" className="send-btn">
              💬 Send
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
