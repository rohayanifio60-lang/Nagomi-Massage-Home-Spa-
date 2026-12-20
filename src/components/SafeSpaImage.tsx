import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface SafeSpaImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeSpaImage({
  src,
  alt,
  className = '',
  objectPosition = 'object-center',
  loading = 'lazy',
}: SafeSpaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#232723] via-[#1B2420] to-[#141614] text-[#D8D7CF] p-6 ${className}`}
      >
        <Flower2 className="w-8 h-8 mb-3 opacity-70" strokeWidth={1.3} aria-hidden="true" />
        <span className="font-display text-lg tracking-wide text-center">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${objectPosition} ${className}`}
    />
  );
}
