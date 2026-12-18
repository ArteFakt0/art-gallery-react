import { describe, expect, it } from 'vitest';
import { buildListUrl, toArtwork } from './artworks';

describe('buildListUrl', () => {
  it('кодує пошук, фільтри та зсув у параметри', () => {
    const url = new URL(
      buildListUrl({ query: 'monet', page: 3, limit: 12, type: 'Painting', hasImage: true }),
    );

    expect(url.origin + url.pathname).toBe('https://openaccess-api.clevelandart.org/api/artworks');
    expect(url.searchParams.get('q')).toBe('monet');
    expect(url.searchParams.get('type')).toBe('Painting');
    expect(url.searchParams.get('has_image')).toBe('1');
    expect(url.searchParams.get('limit')).toBe('12');
    expect(url.searchParams.get('skip')).toBe('24');
  });

  it('не додає порожні фільтри', () => {
    const url = new URL(buildListUrl());

    expect(url.searchParams.has('q')).toBe(false);
    expect(url.searchParams.has('type')).toBe(false);
    expect(url.searchParams.has('has_image')).toBe(false);
    expect(url.searchParams.get('skip')).toBe('0');
  });
});

describe('toArtwork', () => {
  it('перетворює відповідь API у наш тип', () => {
    expect(
      toArtwork({
        id: 1,
        title: 'Water Lilies',
        creation_date: '1906',
        creators: [{ description: 'Claude Monet (French, 1840–1926)' }],
        images: { web: { url: 'https://example.org/1.jpg' } },
        culture: ['France', 'Paris'],
        url: 'https://clevelandart.org/art/1',
      }),
    ).toMatchObject({
      id: 1,
      title: 'Water Lilies',
      artist: 'Claude Monet (French, 1840–1926)',
      date: '1906',
      imageUrl: 'https://example.org/1.jpg',
      culture: 'France, Paris',
      museumUrl: 'https://clevelandart.org/art/1',
    });
  });

  it('підставляє null, якщо даних немає', () => {
    expect(toArtwork({ id: 2, title: 'Untitled' })).toMatchObject({
      artist: null,
      date: null,
      imageUrl: null,
      culture: null,
    });
  });
});
