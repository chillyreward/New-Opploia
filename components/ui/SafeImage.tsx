"use client";

import React, { useState } from 'react';
import { categoryImages } from '@/lib/data/image-maps/categoryImages';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  category?: string;
}

export function SafeImage({ 
  src, 
  alt, 
  className, 
  fallbackSrc,
  category,
  ...props 
}: SafeImageProps) {
  const defaultFallback = categoryImages.getFallback(category);
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc || defaultFallback);

  const handleError = () => {
    const fallback = fallbackSrc || defaultFallback;
    if (imgSrc !== fallback) {
      setImgSrc(fallback);
    }
  };

  return (
    <img
      {...props}
      src={imgSrc}
      alt={alt || "Oppolia Premium Interior"}
      className={className}
      onError={handleError}
    />
  );
}
