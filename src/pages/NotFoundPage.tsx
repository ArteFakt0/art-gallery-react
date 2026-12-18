import { Link } from 'react-router';
import { useDocumentTitle } from '../hooks';

export default function NotFoundPage() {
  useDocumentTitle('Сторінку не знайдено — Віртуальна галерея мистецтва');

  return (
    <section className="page-head" aria-labelledby="not-found-title">
      <h1 id="not-found-title">404 — сторінку не знайдено</h1>
      <p>Такої сторінки не існує. Перевірте адресу або поверніться на головну.</p>
      <p>
        <Link to="/">На головну</Link> · <Link to="/catalog">До каталогу</Link>
      </p>
    </section>
  );
}
