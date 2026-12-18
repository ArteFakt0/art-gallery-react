import { useCallback } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { getArtwork } from '../api/artworks';
import ArtworkImage from '../components/ArtworkImage';
import { ErrorBox, Loading } from '../components/Status';
import { useApi, useDocumentTitle } from '../hooks';
import { getArtistName } from '../utils/artwork';
import { catalogPath, parseCatalogState } from '../utils/catalog';
import { stripHtml } from '../utils/html';
import NotFoundPage from './NotFoundPage';

function MetaRow({ term, value }: { term: string; value: string | null | undefined }) {
  if (!value) return null;
  return (
    <>
      <dt>{term}</dt>
      <dd>{value}</dd>
    </>
  );
}

export default function ArtworkPage() {
  const { id: rawId } = useParams();
  const [searchParams] = useSearchParams();
  const id = Number(rawId);
  const validId = Number.isInteger(id) && id > 0;
  const backTo = catalogPath(parseCatalogState(searchParams));

  const load = useCallback((signal: AbortSignal) => getArtwork(id, signal), [id]);
  const { data: artwork, error, loading, retry } = useApi(load);

  useDocumentTitle(
    artwork
      ? `${artwork.title} — Віртуальна галерея мистецтва`
      : 'Твір — Віртуальна галерея мистецтва',
  );

  // Некоректний id у адресі (наприклад /artwork/abc) — це 404.
  if (!validId) return <NotFoundPage />;

  const description = stripHtml(artwork?.description);

  return (
    <div className="artwork-page">
      <p>
        <Link className="back-link" to={backTo}>
          ← До каталогу
        </Link>
      </p>

      <div aria-live="polite" aria-busy={loading}>
        {loading && <Loading />}
        {error && (
          <ErrorBox
            message="Не вдалося завантажити твір. Можливо, його немає в API."
            onRetry={retry}
          />
        )}
        {artwork && (
          <article className="artwork-meta" aria-labelledby="artwork-title">
            <figure className="artwork-hero">
              <ArtworkImage
                key={artwork.id}
                artwork={artwork}
                placeholderText="Зображення недоступне"
              />
            </figure>
            <h1 id="artwork-title">{artwork.title}</h1>
            <p>{getArtistName(artwork.artist)}</p>
            <dl>
              <MetaRow term="Дата" value={artwork.date} />
              <MetaRow term="Культура" value={artwork.culture} />
              <MetaRow term="Техніка" value={artwork.technique} />
              <MetaRow term="Розмір" value={artwork.measurements} />
              <MetaRow term="Відділ" value={artwork.department} />
              <MetaRow term="Тип" value={artwork.type} />
            </dl>
            {artwork.museumUrl && (
              <p>
                <a href={artwork.museumUrl} target="_blank" rel="noopener noreferrer">
                  Сторінка в музеї
                </a>
              </p>
            )}
            {description && <p>{description}</p>}
          </article>
        )}
      </div>
    </div>
  );
}
