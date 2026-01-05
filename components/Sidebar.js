"use client";
import Image from "next/image";
import "../css/Sidebar.css";
import { sidebarItems, tourGuides } from "@/data/sidebarItems";
import { useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export default function Sidebar() {
  const [index, setIndex] = useState(0);

  const isMobile = useMediaQuery("(max-width: 767px)");

  const prev = () =>
    setIndex((i) => (i === 0 ? sidebarItems.length - 1 : i - 1));

  const next = () =>
    setIndex((i) => (i === sidebarItems.length - 1 ? 0 : i + 1));

  return (
    <aside className="sidebar">
      <h3 className="sidebar__heading">Explore more</h3>
      {!isMobile &&
        sidebarItems?.map((item) => (
          <div key={item.id} className="sidebar__item">
            <div className="sidebar__image">
              <Image src={item.image} alt={item.title} fill />
            </div>
            <p className="sidebar__meta">
              {item.category} | {item.date}
            </p>
            <p className="sidebar__title">{item.title}</p>
          </div>
        ))}

      {/* MOBILE SLIDER */}
      {isMobile && (
        <div className="sidebar-slider">
          <div className="sidebar-slider__viewport">
            <div
              className="sidebar-slider__track"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {sidebarItems.map((item) => (
                <div key={item.id} className="sidebar-slider__slide">
                  <div className="sidebar__image">
                    <Image src={item.image} alt={item.title} fill />
                  </div>
                  <p className="sidebar__meta">
                    {item.category} | {item.date}
                  </p>
                  <p className="sidebar__title">{item.title}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-slider__nav">
            <button onClick={prev}>← Previous</button>
            <button onClick={next}>Next →</button>
          </div>
        </div>
      )}
      <h3 className="sidebar__heading sidebar__heading--space">Tour Guides</h3>

      <div className="tour-guides">
        {tourGuides?.map((guide) => (
          <div key={guide.id} className="tour-guide">
            <Image
              src={guide.image}
              alt={guide.name}
              width={48}
              height={48}
              className="tour-guide__avatar"
            />

            <div className="tour-guide__info">
              <p className="tour-guide__name">{guide.name}</p>
              <p className="tour-guide__location">📍 {guide.location}</p>
              <div className="tour-guide__rating">
                {"★".repeat(guide.stars)}
                {"☆".repeat(5 - guide.stars)}
                <span>({guide.rating})</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
