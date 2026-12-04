import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SmartImageProps {
  src: string;
  fallbackSrc?: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

function inferFallbackSrc(src: string): string {
  if (!src.endsWith('.webp')) return src;
  if (src.includes('hero-nook-')) {
    return src.replace(/-768w\.webp$|\.webp$/, '.png');
  }
  return src.replace(/\.webp$/, '.jpg');
}

export function SmartImage({
  src,
  fallbackSrc,
  srcSet,
  sizes,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  fallbackLabel,
  loading = 'lazy',
  fetchPriority,
  width,
  height,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F1EFE9] text-[#555B64] p-6 text-center ${containerClassName}`}
      >
        <ImageOff className="w-6 h-6 mb-2 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  const isWebp = src.endsWith('.webp');
  const resolvedFallback = fallbackSrc || (isWebp ? inferFallbackSrc(src) : src);

  const imgProps: React.ImgHTMLAttributes<HTMLImageElement> & {
    fetchpriority?: 'high' | 'low' | 'auto';
  } = {
    src: isWebp ? resolvedFallback : src,
    alt,
    loading,
    decoding: 'async',
    width,
    height,
    onError: () => setHasError(true),
    className,
    ...(fetchPriority ? { fetchpriority: fetchPriority } : {}),
  };

  if (isWebp) {
    return (
      <picture className="block h-full w-full">
        <source type="image/webp" srcSet={srcSet || src} sizes={sizes} />
        <img {...imgProps} />
      </picture>
    );
  }

  return <img {...imgProps} />;
}
