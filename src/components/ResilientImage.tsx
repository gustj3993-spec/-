import { useEffect, useState } from 'react';
import { Shirt } from 'lucide-react';
import { resolveAssetUrl } from '../data/fashionData';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  titleFallback?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  titleFallback,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#18181f] via-[#121217] to-[#1e1b2e] text-zinc-400 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Shirt className="w-7 h-7 text-violet-400/80 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-zinc-300 line-clamp-2">
          {titleFallback || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
