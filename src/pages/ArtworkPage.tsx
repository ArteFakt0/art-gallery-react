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
  const { data, error, loading, retry } = useApi(load);

  useDocumentTitle(
    data
      ? `${data.data.title} — Віртуальна галерея мистецтва`
      : 'Твір — Віртуальна галерея мистецтва',
  );

  if (!validId) return <NotFoundPage />;

  const artwork = data?.data;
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
        {artwork && data && (
          <article className="artwork-meta" aria-labelledby="artwork-title">
            <figure className="artwork-hero">
              <ArtworkImage
                artwork={artwork}
                iiifUrl={data.config.iiif_url}
                width={1686}
                placeholderText="Зображення недоступне"
              />
            </figure>
            <h1 id="artwork-title">{artwork.title}</h1>
            <p>{getArtistName(artwork.artist_display)}</p>
            <dl>
              <MetaRow term="Дата" value={artwork.date_display} />
              <MetaRow term="Походження" value={artwork.place_of_origin} />
              <MetaRow term="Матеріал" value={artwork.medium_display} />
              <MetaRow term="Розмір" value={artwork.dimensions} />
              <MetaRow term="Відділ" value={artwork.department_title} />
              <MetaRow term="Тип" value={artwork.artwork_type_title} />
            </dl>
            <p>
              <a
                href={`https://www.artic.edu/artworks/${artwork.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Сторінка в музеї
              </a>
            </p>
            {description && <p>{description}</p>}
          </article>
        )}
      </div>
    </div>
  );
}
