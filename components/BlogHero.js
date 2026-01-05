import Image from "next/image";
import "../css/BlogHero.css";

export default function BlogHero() {
  return (
    <section className="hero">
      <p className="hero__breadcrumb">HOME / ARTICLES /</p>
      <h1 className="hero__title">The Ultimate Guide to Full-Body Workouts</h1>
      <div className="hero__image">
        <Image src="/images/blog_hero.jpg" alt="Hero" fill priority />
      </div>
    </section>
  );
}
