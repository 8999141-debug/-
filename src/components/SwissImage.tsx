import { useState } from 'react';
import { Home } from 'lucide-react';

interface SwissImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SwissImage({ src, alt, className = '', fallbackTitle }: SwissImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-light-surface-container-low text-light-on-surface-variant p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Home className="w-8 h-8 stroke-[1.5]" aria-hidden="true" />
        <span className="font-mono-sm text-center text-light-on-surface">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`block bg-light-surface-container-low ${className}`}
    />
  );
}
