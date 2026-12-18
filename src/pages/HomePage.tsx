import { useCallback } from 'react';
import { useNavigate } from 'react-router';
import { listArtworks } from '../api/artworks';
import ArtworkCard from '../components/ArtworkCard';
import SearchForm from '../components/SearchForm';
import { ErrorBox, Loading, Message } from '../components/Status';
import { useApi, useDocumentTitle } from '../hooks';
import { catalogPath } from '../utils/catalog';

export default function HomePage() {
  useDocumentTitle('Віртуальна галерея мистецтва');
  const navigate = useNavigate();

  const load = useCallback(
    (signal: AbortSignal) =>
      listArtworks({ query: 'impressionism', page: 1, limit: 8, hasImage: true }, signal),
    [],
  );
  const { data, error, loading, retry } = useApi(load);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Віртуальна галерея мистецтва</h1>
        <p>
          Досліджуйте колекцію Art Institute of Chicago: картини, скульптури та фотографії з усього
          світу.
        </p>
        <SearchForm
          onSearch={(query) =>
            navigate(catalogPath({ query, page: 1, sort: 'title', type: '', hasImage: false }))
          }
        />
      </section>

      <section className="featured" aria-labelledby="featured-title">
        <h2 id="featured-title">Добірка творів</h2>
        <div className="artwork-grid" aria-live="polite" aria-busy={loading}>
          {loading && <Loading />}
          {error && (
            <ErrorBox
              message="Не вдалося завантажити твори. Перевірте зʼєднання."
              onRetry={retry}
            />
          )}
          {data && data.data.length === 0 && <Message>Творів не знайдено.</Message>}
          {data?.data.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} iiifUrl={data.config.iiif_url} />
          ))}
        </div>
      </section>
    </>
  );
}
