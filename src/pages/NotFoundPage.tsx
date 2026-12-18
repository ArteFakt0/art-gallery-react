import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section className="page-head">
      <h1>404 — сторінку не знайдено</h1>
      <p>
        <Link to="/">На головну</Link>
      </p>
    </section>
  );
}
