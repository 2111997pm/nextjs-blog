"use client";

import { useState } from "react";
import Image from "next/image";
import "../css/AuthorCarousel.css";
import { authors } from "@/data/authors";

export default function AuthorCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("next");

  const prev = () => {
    setDirection("prev");
    setIndex((i) => (i === 0 ? authors.length - 1 : i - 1));
  };

  const next = () => {
    setDirection("next");
    setIndex((i) => (i === authors.length - 1 ? 0 : i + 1));
  };

  return (
    <section className="author-carousel">
      <div className="carousel-divider" />
      <div className="author-carousel__viewport">
        <div
          className={`author-carousel__track ${
            direction === "next" ? "slide-next" : "slide-prev"
          }`}
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {authors?.map((author, i) => (
            <div className="author-carousel__slide" key={i}>
              <h3 className="author-carousel__title">About {author.name}</h3>

              <div className="author-carousel__avatar">
                <Image
                  src={author.image}
                  alt={author.name}
                  width={96}
                  height={96}
                />
              </div>

              <p className="author-carousel__text">{author.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-divider" />
      <div className="carousel-nav">
        <div className="carousel-nav__item">
          <button className="nav-btn" onClick={prev}>
            ← Prev
          </button>
          <span className="nav-title">{authors[index].prevTitle}</span>
        </div>
        <div className="carousel-nav__item">
          <button className="nav-btn" onClick={next}>
            Next →
          </button>
          <span className="nav-title">{authors[index].nextTitle}</span>
        </div>
      </div>
    </section>
  );
}
