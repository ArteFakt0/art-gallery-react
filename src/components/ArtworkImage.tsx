import { useState } from 'react';
import { getImageUrl } from '../api/artworks';
import type { Artwork } from '../types/artwork';
import { getAltText } from '../utils/artwork';

interface ArtworkImageProps {
  artwork: Artwork;
  iiifUrl: string;
  width?: number;
  placeholderText?: string;
  lazy?: boolean;
}

export default function ArtworkImage({
  artwork,
  iiifUrl,
  width = 843,
  placeholderText = 'Без зображення',
  lazy = false,
}: ArtworkImageProps) {
  const [failed, setFailed] = useState(false);
  const preview = artwork.thumbnail?.lqip ?? undefined;

  if (!artwork.image_id || (failed && !preview)) {
    return <div className="artwork-card__placeholder">{placeholderText}</div>;
  }

  const src = failed && preview ? preview : getImageUrl(iiifUrl, artwork.image_id, width);

  return (
    <img
      src={src}
      alt={getAltText(artwork)}
      loading={lazy ? 'lazy' : undefined}
      referrerPolicy="no-referrer"
      width={width}
      height={Math.round(width * 0.75)}
      style={
        preview ? { backgroundImage: `url("${preview}")`, backgroundSize: 'cover' } : undefined
      }
      onError={() => setFailed(true)}
    />
  );
}
