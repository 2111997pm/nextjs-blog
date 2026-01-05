"use client";

import Image from "next/image";
import "../css/CommentsList.css";

export default function CommentsList({ comments }) {
  return (
    <section className="comments">
      <h3 className="comments__title">Comments</h3>

      <div className="comments__list">
        {comments?.map((comment, index) => (
          <div key={comment.id} className="comments__item">
            <div className="comments__row">
              <div className="comments__avatar">
                <Image
                  src={comment.avatar}
                  alt={comment.name}
                  width={56}
                  height={56}
                />
              </div>
              <div className="comments__content">
                <div className="comments__header">
                  <div className="comments__author">
                    <span className="comments__name">{comment.name}</span>
                  </div>
                </div>
                <div className="comments__rating">
                  <span className="comments__stars">
                    {"★".repeat(comment.rating)}
                  </span>
                  <span className="comments__score">({comment.rating}.0)</span>
                </div>
                <span className="comments__date">{comment?.date}</span>

                <p className="comments__text">{comment.text}</p>
              </div>
            </div>

            {index !== comments.length - 1 && (
              <hr className="comments__divider" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
