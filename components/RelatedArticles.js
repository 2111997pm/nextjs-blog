import Image from "next/image";
import Link from "next/link";
import "../css/RelatedArticles.css";
import { articles } from "@/data/articles";

export default function RelatedArticles() {
  return (
    <section className="related">
      <h2 className="related__title">Related articles</h2>
      <div className="related__grid">
        {articles?.map((article) => (
          <Link key={article.id} href="#" className="related__card">
            <div className="related__image">
              <Image src={article.image} alt={article.title} fill unoptimized />
            </div>
            <h3 className="related__card-title">{article.title}</h3>
            <p className="related__description">{article.description}</p>
            <p className="related__author">By {article.author}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
