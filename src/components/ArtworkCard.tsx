import { Link } from 'react-router';
import type { Artwork } from '../types/artwork';
import { getArtistName } from '../utils/artwork';
import { artworkPath, type CatalogState } from '../utils/catalog';
import ArtworkImage from './ArtworkImage';

interface ArtworkCardProps {
  artwork: Artwork;
  iiifUrl: string;
  catalogState?: CatalogState;
}

export default function ArtworkCard({ artwork, iiifUrl, catalogState }: ArtworkCardProps) {
  return (
    <article className="artwork-card">
      <ArtworkImage artwork={artwork} iiifUrl={iiifUrl} lazy />
      <div className="artwork-card__body">
        <h3>
          <Link to={artworkPath(artwork.id, catalogState)}>{artwork.title}</Link>
        </h3>
        <p>{getArtistName(artwork.artist_display)}</p>
        <p className="artwork-card__date">{artwork.date_display ?? ''}</p>
      </div>
    </article>
  );
}
