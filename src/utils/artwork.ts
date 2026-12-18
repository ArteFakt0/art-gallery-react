import type { Artwork } from '../types/artwork';

export function getArtistName(artist: string | null): string {
  if (!artist) return 'Невідомий автор';

  return artist.split('\n')[0].split('(')[0].trim();
}

export function getAltText(artwork: Artwork): string {
  return artwork.title;
}
