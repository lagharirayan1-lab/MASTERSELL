import React from 'react';
import { formatPKR } from '../data/listings';
import type { Listing } from '../types/marketplace';
import { ListingImage } from './ListingImage';
import { MaterialIcon } from './MaterialIcon';

interface ListingCardProps {
  listing: Listing;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onBuyNow: (listing: Listing) => void;
  onViewDetail: (listing: Listing) => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  isFavorite,
  onToggleFavorite,
  onBuyNow,
  onViewDetail,
}) => {
  return (
    <article className="listing-card h-full rounded bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change ease-state-change overflow-hidden flex flex-col">
      <button
        type="button"
        onClick={() => onViewDetail(listing)}
        className="relative h-48 w-full bg-light-surface-container-low shrink-0 block text-left cursor-pointer group overflow-hidden"
      >
        <ListingImage
          src={listing.imageUrl}
          alt={listing.title}
          category={listing.category}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
        />
        {listing.badge && (
          <span
            role="status"
            className="absolute top-2.5 left-2.5 inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm bg-light-secondary-container text-light-on-secondary-container"
          >
            <span className="font-label text-label-md uppercase tracking-wide">
              {listing.badge}
            </span>
          </span>
        )}
        {listing.sold && (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm bg-light-primary text-light-on-primary">
            <span className="font-label text-label-md uppercase tracking-wide">Sold</span>
          </span>
        )}
      </button>

      <div className="p-gutter-md flex-1 flex flex-col justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
              {formatPKR(listing.price)}
            </span>
            <button
              type="button"
              onClick={() => onToggleFavorite(listing.id)}
              aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
              className={`transition-colors cursor-pointer ${
                isFavorite
                  ? 'text-light-secondary'
                  : 'text-light-on-surface-variant hover:text-light-secondary'
              }`}
            >
              <MaterialIcon
                name={isFavorite ? 'favorite' : 'favorite_border'}
                filled={isFavorite}
                className="text-[20px]"
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onViewDetail(listing)}
            className="text-left cursor-pointer hover:text-light-primary transition-colors"
          >
            <h3 className="font-body text-body-md text-light-on-surface line-clamp-2">
              {listing.title}
            </h3>
          </button>

          <p className="font-body text-body-sm text-light-on-surface-variant bg-light-surface-container-low px-gutter-sm py-gutter-xs rounded-sm">
            {listing.specs}
          </p>
        </div>

        <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant">
          <p className="font-body text-body-sm text-light-on-surface-variant truncate">
            {listing.locationDetail}
          </p>
          <button
            type="button"
            onClick={() => onBuyNow(listing)}
            className="px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors shrink-0 whitespace-nowrap cursor-pointer"
          >
            <span className="font-label text-label-md">Buy Now</span>
          </button>
        </div>
      </div>
    </article>
  );
};
