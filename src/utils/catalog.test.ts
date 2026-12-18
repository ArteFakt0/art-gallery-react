import { describe, expect, it } from 'vitest';
import { artworkPath, catalogPath, parseCatalogState } from './catalog';

const full = {
  query: 'cats',
  page: 2,
  sort: 'date',
  type: 'Photograph',
  hasImage: true,
} as const;

describe('parseCatalogState', () => {
  it('читає валідні параметри з URL', () => {
    const params = new URLSearchParams('q=Monet&page=3&sort=artist&type=Painting&hasImage=1');
    expect(parseCatalogState(params)).toEqual({
      query: 'Monet',
      page: 3,
      sort: 'artist',
      type: 'Painting',
      hasImage: true,
    });
  });

  it('відкидає некоректні значення', () => {
    const params = new URLSearchParams('page=-2&sort=color&type=Cars&hasImage=yes');
    expect(parseCatalogState(params)).toEqual({
      query: '',
      page: 1,
      sort: 'title',
      type: '',
      hasImage: false,
    });
  });
});

describe('catalogPath', () => {
  it('не додає параметри за замовчуванням', () => {
    expect(catalogPath({ query: '', page: 1, sort: 'title', type: '', hasImage: false })).toBe(
      '/catalog',
    );
  });

  it('збирає лише змінені фільтри', () => {
    expect(catalogPath(full)).toBe('/catalog?q=cats&page=2&sort=date&type=Photograph&hasImage=1');
  });
});

describe('artworkPath', () => {
  it('повертає лише шлях, якщо стану каталогу немає', () => {
    expect(artworkPath(42)).toBe('/artwork/42');
  });

  it('прокидає стан каталогу, щоб можна було повернутися', () => {
    expect(artworkPath(42, full)).toBe(
      '/artwork/42?q=cats&page=2&sort=date&type=Photograph&hasImage=1',
    );
  });
});
