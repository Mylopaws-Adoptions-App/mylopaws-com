'use client';

import { useState } from 'react';
import { ShopImg } from './ShopImg';

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  if (!images.length) return <div className="gal-main empty-img" aria-hidden="true" />;
  return (
    <div className="gal">
      <div className="gal-main">
        <ShopImg key={images[i]} src={images[i]} alt={alt} size={640} sizes="(max-width: 860px) calc(100vw - 32px), 560px" main />
      </div>
      {images.length > 1 && (
        <div className="gal-thumbs">
          {images.map((src, n) => (
            <button key={src} type="button" aria-label={`Image ${n + 1}`} aria-pressed={n === i} onClick={() => setI(n)}>
              <ShopImg src={src} alt="" size={72} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
