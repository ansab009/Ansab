import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface DishImageProps {
  src: string;
  alt: string;
  className?: string;
  label?: string;
  priority?: boolean;
}

export function DishImage({
  src,
  alt,
  className = '',
  label,
  priority = false,
}: DishImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F4E5D9] text-[#651F1D] ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="h-7 w-7 opacity-70" strokeWidth={1.5} />
        <span className="mt-2 px-4 text-center font-serif text-sm text-[#321B18]/80">
          {label || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
