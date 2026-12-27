'use client';

import React, { useEffect, useRef, useState } from 'react';

export const loadedImageCache = new Set();

export function markImageLoaded(src) {
  if (src) loadedImageCache.add(src);
}

export default function SmoothImage({ src, alt, className = '' }) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(() => loadedImageCache.has(src));

  useEffect(() => {
    if (loadedImageCache.has(src)) {
      setLoaded(true);
      return;
    }
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      loadedImageCache.add(src);
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      decoding="async"
      onLoad={() => {
        loadedImageCache.add(src);
        setLoaded(true);
      }}
      className={`transition-opacity duration-300 ease-out ${
        loaded ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  );
}
