export default function CommentsSkeleton() {
  return (
    <section className="comments">
      <h3 className="comments__title">Comments</h3>

      {[1, 2, 3].map((i) => (
        <div key={i} className="comments__item">
          <div className="skeleton skeleton-avatar" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line short" />
        </div>
      ))}
    </section>
  );
}
