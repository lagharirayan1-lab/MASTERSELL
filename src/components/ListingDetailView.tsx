import React from 'react';
import {
  computeWebTax,
  formatPKR,
  formatPKRDecimal,
} from '../data/listings';
import type { Listing, ViewMode } from '../types/marketplace';
import { ListingCard } from './ListingCard';
import { ListingImage } from './ListingImage';
import { MaterialIcon } from './MaterialIcon';

interface ListingDetailViewProps {
  listing: Listing;
  relatedListings: Listing[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onBuyNow: (listing: Listing) => void;
  onViewDetail: (listing: Listing) => void;
  onNavigate: (view: ViewMode) => void;
}

export const ListingDetailView: React.FC<ListingDetailViewProps> = ({
  listing,
  relatedListings,
  favorites,
  onToggleFavorite,
  onBuyNow,
  onViewDetail,
  onNavigate,
}) => {
  const isFav = favorites.includes(listing.id);
  const webTax = computeWebTax(listing.price);
  const totalPayable = listing.price + webTax;
  const specItems = listing.tags ?? listing.specs.split('•').map((s) => s.trim());

  return (
    <div className="flex flex-col gap-section">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm font-label text-label-md text-light-on-surface-variant">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-gutter-xs text-light-primary hover:underline cursor-pointer"
          >
            <MaterialIcon name="arrow_back" className="text-[18px]" />
            <span>Back to Home</span>
          </button>
          <span aria-hidden="true">/</span>
          <span className="capitalize">{listing.category}</span>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface truncate max-w-xs sm:max-w-md">
            {listing.title}
          </span>
        </div>

        <span className="font-body text-body-sm text-light-on-surface-variant">
          Ad ID: <span className="font-mono">{listing.id}</span>
        </span>
      </div>

      {/* Main Two-Column Listing Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left: Photo + Description */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden relative aspect-[4/3]">
            <ListingImage
              src={listing.imageUrl}
              alt={listing.title}
              category={listing.category}
              className="w-full h-full object-cover"
            />
            {listing.badge && (
              <span
                role="status"
                className="absolute top-4 left-4 inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm bg-light-secondary-container text-light-on-secondary-container"
              >
                <span className="font-label text-label-md uppercase tracking-wide">
                  {listing.badge}
                </span>
              </span>
            )}
          </div>

          {/* Details & Description */}
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Verified Specifications &amp; Description
            </h2>
            <div className="flex flex-wrap gap-gutter-sm">
              {specItems.map((spec) => (
                <span
                  key={spec}
                  className="font-label text-label-md bg-light-surface-container-low text-light-on-surface px-gutter-sm py-gutter-xs rounded-sm border border-light-outline-variant"
                >
                  {spec}
                </span>
              ))}
            </div>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty leading-relaxed">
              {listing.description}
            </p>
            <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm text-body-sm text-light-on-surface-variant">
              <span>Location: {listing.locationDetail}</span>
              <span>Posted {listing.postedAgo}</span>
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase & Direct Payout Module */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md lg:sticky lg:top-44">
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-display-lg-mobile text-light-primary tabular-nums">
                  {formatPKR(listing.price)}
                </span>
                <h1 className="font-headline text-title-lg text-light-on-surface">
                  {listing.title}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => onToggleFavorite(listing.id)}
                aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
                className={`p-gutter-sm rounded border border-light-outline-variant hover:border-light-primary transition-colors cursor-pointer ${
                  isFav ? 'text-light-secondary' : 'text-light-on-surface-variant'
                }`}
              >
                <MaterialIcon
                  name={isFav ? 'favorite' : 'favorite_border'}
                  filled={isFav}
                  className="text-[22px]"
                />
              </button>
            </div>

            <div className="flex items-center gap-gutter-sm text-body-md text-light-on-surface-variant">
              <MaterialIcon name="location_on" className="text-[18px] text-light-primary" />
              <span>{listing.locationDetail}</span>
            </div>

            {/* 100% Direct Payout & 0.001% Web Tax Breakdown */}
            <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Seller Payout (100%)
                </span>
                <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                  {formatPKR(listing.price)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Web Tax (0.001%)
                </span>
                <span className="font-headline text-label-lg text-light-secondary tabular-nums">
                  {formatPKRDecimal(webTax)}
                </span>
              </div>
              <div className="border-t border-light-outline-variant pt-gutter-sm flex items-center justify-between">
                <span className="font-headline text-title-md text-light-on-surface">
                  Total Payable
                </span>
                <span className="font-headline text-title-lg text-light-primary tabular-nums">
                  {formatPKRDecimal(totalPayable)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onBuyNow(listing)}
              className="w-full py-gutter-sm px-gutter-lg rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors flex items-center justify-center gap-gutter-sm cursor-pointer"
            >
              <MaterialIcon name="payments" className="text-[20px]" />
              <span className="font-label text-label-lg">
                {listing.category === 'property'
                  ? 'Buy / Book Token Directly'
                  : 'Buy Now — Pay Directly to Seller'}
              </span>
            </button>
          </div>

          {/* Seller Card */}
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-gutter-md">
                <span className="w-11 h-11 rounded-full bg-light-primary text-light-on-primary font-headline text-title-md flex items-center justify-center shrink-0">
                  {listing.sellerName
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </span>
                <div className="flex flex-col">
                  <span className="font-headline text-title-md text-light-on-surface">
                    {listing.sellerName}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {listing.city}, Pakistan
                  </span>
                </div>
              </div>
              {listing.sellerVerified && (
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary">
                  <MaterialIcon name="verified" className="text-[18px]" />
                  <span>Verified</span>
                </span>
              )}
            </div>

            <div className="mt-gutter-xs rounded bg-light-surface-container-low p-gutter-sm flex items-center justify-between">
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Direct Contact
              </span>
              <span className="font-mono text-body-md text-light-on-surface tabular-nums">
                {listing.sellerPhone}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Listings */}
      {relatedListings.length > 0 && (
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            More in this category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {relatedListings.slice(0, 4).map((item) => (
              <ListingCard
                key={item.id}
                listing={item}
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={onToggleFavorite}
                onBuyNow={onBuyNow}
                onViewDetail={onViewDetail}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
