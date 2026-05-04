"use client";

import React, { useState } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export function SafeImage({ 
  src, 
  alt, 
  className, 
  fallbackSrc = "/images/fallback/opolia-placeholder.webp",
  ...props 
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc);

  const handleError = () => {
    if (imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <img
      {...props}
      src={imgSrc}
      alt={alt || "Oppolia Placeholder"}
      className={className}
      onError={handleError}
    />
  );
}
