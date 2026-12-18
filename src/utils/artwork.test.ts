import { describe, expect, it } from 'vitest';
import { getAltText, getArtistName } from './artwork';

describe('getArtistName', () => {
  it('бере перший рядок і відкидає дужки', () => {
    expect(getArtistName('Vincent van Gogh\nDutch, 1853-1890')).toBe('Vincent van Gogh');
    expect(getArtistName('Claude Monet (French, 1840–1926)')).toBe('Claude Monet');
  });

  it('повертає запасний текст, якщо автора немає', () => {
    expect(getArtistName(null)).toBe('Невідомий автор');
  });
});

describe('getAltText', () => {
  it('використовує назву твору', () => {
    expect(
      getAltText({ id: 1, title: 'Water Lilies', artist: null, date: null, imageUrl: null }),
    ).toBe('Water Lilies');
  });
});
