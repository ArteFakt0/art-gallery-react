import { describe, expect, it } from 'vitest';
import type { Artwork } from '../types/artwork';
import { isSortKey, sortArtworks } from './sort';

function artwork(overrides: Partial<Artwork>): Artwork {
  return {
    id: 1,
    title: 'Untitled',
    artist: 'Unknown',
    date: '1900',
    imageUrl: null,
    ...overrides,
  };
}

describe('isSortKey', () => {
  it('приймає лише відомі ключі', () => {
    expect(isSortKey('title')).toBe(true);
    expect(isSortKey('artist')).toBe(true);
    expect(isSortKey('date')).toBe(true);
    expect(isSortKey('color')).toBe(false);
    expect(isSortKey(null)).toBe(false);
  });
});

describe('sortArtworks', () => {
  const items = [
    artwork({
      id: 1,
      title: 'Water Lilies',
      artist: 'Monet\n1840-1926',
      date: '1906',
    }),
    artwork({
      id: 2,
      title: 'The Bedroom',
      artist: 'Van Gogh (1853–1890)',
      date: '1889',
    }),
    artwork({
      id: 3,
      title: 'American Gothic',
      artist: 'Grant Wood',
      date: '1930',
    }),
  ];

  it('сортує за назвою без мутації вхідного масиву', () => {
    const original = [...items];
    const sorted = sortArtworks(items, 'title');
    expect(sorted.map((item) => item.title)).toEqual([
      'American Gothic',
      'The Bedroom',
      'Water Lilies',
    ]);
    expect(items).toEqual(original);
  });

  it('сортує за коротким іменем автора', () => {
    const sorted = sortArtworks(items, 'artist');
    expect(sorted.map((item) => item.id)).toEqual([3, 1, 2]);
  });

  it('сортує за датою як за рядком', () => {
    const sorted = sortArtworks(items, 'date');
    expect(sorted.map((item) => item.date)).toEqual(['1889', '1906', '1930']);
  });
});
