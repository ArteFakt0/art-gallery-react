import { useState } from 'react';
import type { Artwork } from '../types/artwork';
import { getAltText } from '../utils/artwork';

interface ArtworkImageProps {
  artwork: Artwork;
  placeholderText?: string;
  lazy?: boolean;
}

export default function ArtworkImage({
  artwork,
  placeholderText = 'Без зображення',
  lazy = false,
}: ArtworkImageProps) {
  const [failed, setFailed] = useState(false);

  if (!artwork.imageUrl || failed) {
    return <div className="artwork-card__placeholder">{placeholderText}</div>;
  }

  return (
    <img
      src={artwork.imageUrl}
      alt={getAltText(artwork)}
      loading={lazy ? 'lazy' : undefined}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
