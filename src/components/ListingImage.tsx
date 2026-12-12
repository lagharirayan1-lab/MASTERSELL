import React, { useState } from 'react';
import type { ListingCategory } from '../types/marketplace';
import { MaterialIcon } from './MaterialIcon';

interface ListingImageProps {
  src: string;
  alt: string;
  category?: ListingCategory;
  className?: string;
}

const CATEGORY_ICON: Record<ListingCategory, string> = {
  mobiles: 'smartphone',
  vehicles: 'directions_car',
  property: 'home_work',
};

export const ListingImage: React.FC<ListingImageProps> = ({
  src,
  alt,
  category = 'mobiles',
  className = 'w-full h-full object-cover',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div className="w-full h-full bg-light-surface-variant flex flex-col items-center justify-center gap-gutter-xs p-gutter-md text-center">
        <MaterialIcon name={CATEGORY_ICON[category]} className="text-[32px] text-light-primary" />
        <span className="font-label text-label-sm text-light-on-surface-variant line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
