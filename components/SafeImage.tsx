'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  ariaHidden?: boolean;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  className = '',
  ariaHidden = false,
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-hidden={ariaHidden || undefined}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-soft-linen via-warm-white to-dusty-rose/25 text-rich-plum/70 p-4 text-center ${
          fill ? 'absolute inset-0 w-full h-full' : 'w-full h-full'
        }`}
      >
        <Sparkles className="w-5 h-5 text-soft-gold" aria-hidden="true" />
        {(fallbackLabel || alt) && !ariaHidden ? (
          <span className="font-headline italic text-body-md text-rich-plum/80 max-w-xs">
            {fallbackLabel || alt}
          </span>
        ) : null}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={ariaHidden ? '' : alt}
      fill={fill}
      width={fill ? undefined : width ?? 1200}
      height={fill ? undefined : height ?? 900}
      sizes={sizes}
      priority={priority}
      unoptimized
      aria-hidden={ariaHidden || undefined}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
