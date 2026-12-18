import { Link } from 'react-router';
import type { Artwork } from '../types/artwork';
import { getArtistName } from '../utils/artwork';
import { artworkPath, type CatalogState } from '../utils/catalog';
import ArtworkImage from './ArtworkImage';

interface ArtworkCardProps {
  artwork: Artwork;
  catalogState?: CatalogState;
}

export default function ArtworkCard({ artwork, catalogState }: ArtworkCardProps) {
  return (
    <article className="artwork-card">
      <ArtworkImage artwork={artwork} lazy />
      <div className="artwork-card__body">
        <h3>
          <Link to={artworkPath(artwork.id, catalogState)}>{artwork.title}</Link>
        </h3>
        <p>{getArtistName(artwork.artist)}</p>
        <p className="artwork-card__date">{artwork.date ?? ''}</p>
      </div>
    </article>
  );
}
