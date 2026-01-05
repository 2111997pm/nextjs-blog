export default function CommentsError({ message }) {
  return (
    <section className="comments">
      <p className="comments__error">{message}</p>
    </section>
  );
}
