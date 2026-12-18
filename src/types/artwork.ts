export interface Artwork {
  id: number;
  title: string;
  artist: string | null;
  date: string | null;
  imageUrl: string | null;
  type?: string | null;
  department?: string | null;
  culture?: string | null;
  technique?: string | null;
  measurements?: string | null;
  description?: string | null;
  museumUrl?: string | null;
}

export interface ArtworkList {
  items: Artwork[];
  total: number;
  page: number;
  totalPages: number;
}
