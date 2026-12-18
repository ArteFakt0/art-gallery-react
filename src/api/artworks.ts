import type { Artwork, ArtworkList } from '../types/artwork';

const BASE_URL = 'https://openaccess-api.clevelandart.org/api';
const LIST_FIELDS = 'id,title,creation_date,creators,images,type';

export interface ListParams {
  query?: string;
  page?: number;
  limit?: number;
  type?: string;
  hasImage?: boolean;
}

export interface RawArtwork {
  id: number;
  title: string;
  creation_date?: string | null;
  creators?: { description?: string | null }[] | null;
  images?: { web?: { url?: string | null } | null } | null;
  type?: string | null;
  department?: string | null;
  culture?: string[] | null;
  technique?: string | null;
  measurements?: string | null;
  description?: string | null;
  url?: string | null;
}

interface RawListResponse {
  info: { total: number };
  data: RawArtwork[];
}

interface RawItemResponse {
  data: RawArtwork;
}

async function request<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Помилка сервера: ${response.status}`);
  }
  return (await response.json()) as T;
}

export function toArtwork(raw: RawArtwork): Artwork {
  return {
    id: raw.id,
    title: raw.title,
    artist: raw.creators?.[0]?.description ?? null,
    date: raw.creation_date ?? null,
    imageUrl: raw.images?.web?.url ?? null,
    type: raw.type ?? null,
    department: raw.department ?? null,
    culture: raw.culture?.join(', ') || null,
    technique: raw.technique ?? null,
    measurements: raw.measurements ?? null,
    description: raw.description ?? null,
    museumUrl: raw.url ?? null,
  };
}

export function buildListUrl(options: ListParams = {}): string {
  const page = options.page ?? 1;
  const limit = options.limit ?? 12;
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String((page - 1) * limit),
    fields: LIST_FIELDS,
  });

  if (options.query) params.set('q', options.query);
  if (options.type) params.set('type', options.type);
  if (options.hasImage) params.set('has_image', '1');

  return `${BASE_URL}/artworks?${params}`;
}

export async function listArtworks(
  options: ListParams = {},
  signal?: AbortSignal,
): Promise<ArtworkList> {
  const limit = options.limit ?? 12;
  const response = await request<RawListResponse>(buildListUrl(options), signal);

  return {
    items: response.data.map(toArtwork),
    total: response.info.total,
    page: options.page ?? 1,
    totalPages: Math.max(1, Math.ceil(response.info.total / limit)),
  };
}

export async function getArtwork(id: number, signal?: AbortSignal): Promise<Artwork> {
  const response = await request<RawItemResponse>(`${BASE_URL}/artworks/${id}`, signal);
  return toArtwork(response.data);
}
