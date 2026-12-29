import { useState } from 'react';
import { Home } from 'lucide-react';

interface PropertyImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function PropertyImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}: PropertyImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-neutral-800 via-neutral-700 to-neutral-900 flex flex-col items-center justify-center p-6 text-center text-white/80"
      >
        <Home className="w-8 h-8 text-[#16E616] mb-2" strokeWidth={1.75} />
        <span className="text-xs font-medium tracking-wide">{alt}</span>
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
      className={className}
    />
  );
}
