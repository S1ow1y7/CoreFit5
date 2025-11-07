"use client";

import { useState } from 'react';
import Image from 'next/image';

interface RotatingImageProps {
  src: string;
  alt: string;
  className?: string;
  initialRotation: number;
  priority?: boolean;
}

export function RotatingImage({ 
  src, 
  alt, 
  className = "", 
  initialRotation, 
  priority = false 
}: RotatingImageProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 ${className}`}
      style={{
        transform: `rotate3d(0, 0, 1, ${isHovered ? 0 : initialRotation}deg)`,
        willChange: 'transform',
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        priority={priority}
        style={{
          imageRendering: 'high-quality',
          WebkitImageRendering: 'high-quality'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
    </div>
  );
}


