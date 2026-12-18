import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { listArtworks } from '../api/artworks';
import ArtworkCard from '../components/ArtworkCard';
import Pagination from '../components/Pagination';
import SearchForm from '../components/SearchForm';
import { ErrorBox, Loading, Message } from '../components/Status';
import { useApi, useDocumentTitle } from '../hooks';
import { ARTWORK_TYPES } from '../utils/artworkTypes';
import { catalogSearch, parseCatalogState, type CatalogState } from '../utils/catalog';
import { isSortKey, sortArtworks } from '../utils/sort';

export default function CatalogPage() {
  useDocumentTitle('Каталог — Віртуальна галерея мистецтва');

  const [searchParams, setSearchParams] = useSearchParams();
  const state = parseCatalogState(searchParams);
  const { query, page, sort, type, hasImage } = state;

  function update(overrides: Partial<CatalogState>) {
    setSearchParams(catalogSearch({ ...state, page: 1, ...overrides }));
  }

  const load = useCallback(
    (signal: AbortSignal) =>
      listArtworks(
        {
          query: query || undefined,
          page,
          limit: 12,
          type: type || undefined,
          hasImage,
        },
        signal,
      ),
    [query, page, type, hasImage],
  );
  const { data, error, loading, retry } = useApi(load);

  // Сортуємо лише поточну сторінку; sort не впливає на запит до API.
  const artworks = useMemo(() => (data ? sortArtworks(data.data, sort) : []), [data, sort]);

  return (
    <>
      <section className="page-head" aria-labelledby="catalog-title">
        <h1 id="catalog-title">Каталог творів</h1>
        <p>Шукайте роботи за назвою чи автором, фільтруйте за типом і відкривайте деталі.</p>
        {}
        <SearchForm
          key={query}
          initialQuery={query}
          onSearch={(value) => update({ query: value })}
        />
      </section>

      <section className="featured catalog" aria-labelledby="results-title">
        <div className="catalog-toolbar">
          <h2 id="results-title">Результати</h2>
          <form className="filters" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="type-select">
              Тип твору
              <select
                id="type-select"
                value={type}
                onChange={(e) => update({ type: e.target.value })}
              >
                <option value="">Усі типи</option>
                {ARTWORK_TYPES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="filters__check" htmlFor="has-image">
              <input
                id="has-image"
                type="checkbox"
                checked={hasImage}
                onChange={(e) => update({ hasImage: e.target.checked })}
              />
              Лише з зображенням
            </label>
            <label htmlFor="sort-select">
              Сортування
              <select
                id="sort-select"
                value={sort}
                onChange={(e) => {
                  const value = e.target.value;
                  update({ sort: isSortKey(value) ? value : 'title', page });
                }}
              >
                <option value="title">За назвою</option>
                <option value="artist">За автором</option>
                <option value="date">За датою</option>
              </select>
            </label>
          </form>
        </div>

        <p className="results-meta">
          {data &&
            (query
              ? `Знайдено ${data.pagination.total.toLocaleString('uk-UA')} творів за запитом «${query}».`
              : `У добірці ${data.pagination.total.toLocaleString('uk-UA')} творів.`)}
        </p>

        <div className="artwork-grid" aria-live="polite" aria-busy={loading}>
          {loading && <Loading />}
          {error && (
            <ErrorBox
              message="Не вдалося завантажити каталог. Перевірте зʼєднання."
              onRetry={retry}
            />
          )}
          {data && artworks.length === 0 && (
            <Message>Нічого не знайдено. Спробуйте інший запит або зніміть фільтри.</Message>
          )}
          {data &&
            artworks.map((artwork) => (
              <ArtworkCard
                key={artwork.id}
                artwork={artwork}
                iiifUrl={data.config.iiif_url}
                catalogState={state}
              />
            ))}
        </div>

        {data && (
          <Pagination
            current={data.pagination.current_page}
            total={data.pagination.total_pages}
            state={state}
          />
        )}
      </section>
    </>
  );
}
