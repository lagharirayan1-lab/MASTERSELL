import React, { useMemo, useState } from 'react';
import type { CategoryFilter, Listing, QuickFilter, ViewMode } from '../types/marketplace';
import { ListingCard } from './ListingCard';
import { MaterialIcon } from './MaterialIcon';

interface BuyPageViewProps {
  filteredListings: Listing[];
  activeCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  activeQuickFilter: QuickFilter;
  onQuickFilterChange: (qf: QuickFilter) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onBuyNow: (listing: Listing) => void;
  onViewDetail: (listing: Listing) => void;
  onResetFilters: () => void;
  onNavigate: (view: ViewMode) => void;
}

type SortOption = 'newest' | 'price-asc' | 'price-desc';

export const BuyPageView: React.FC<BuyPageViewProps> = ({
  filteredListings,
  activeCategory,
  onSelectCategory,
  activeQuickFilter,
  onQuickFilterChange,
  favorites,
  onToggleFavorite,
  onBuyNow,
  onViewDetail,
  onResetFilters,
  onNavigate,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const displayedListings = useMemo(() => {
    const base = favoritesOnly
      ? filteredListings.filter((item) => favorites.includes(item.id))
      : filteredListings;

    const sorted = [...base];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  }, [filteredListings, favoritesOnly, favorites, sortBy]);

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Top Header Strip */}
      <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              <MaterialIcon name="arrow_back" className="text-[18px]" />
              <span>Home</span>
            </button>
            <span className="text-light-on-surface-variant" aria-hidden="true">
              /
            </span>
            <span className="font-label text-label-md text-light-on-surface-variant">
              Buy Marketplace
            </span>
          </div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Browse Verified Ads Across Pakistan
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            100% of the item price goes directly to the seller. Only 0.001% platform web tax applies.
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <span className="font-headline text-title-md text-light-primary tabular-nums">
            {displayedListings.length} {displayedListings.length === 1 ? 'ad' : 'ads'} available
          </span>
        </div>
      </div>

      {/* Category & Sort Controls */}
      <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          {(
            [
              { id: 'all', label: 'All Categories' },
              { id: 'mobiles', label: 'Mobiles & Laptops' },
              { id: 'vehicles', label: 'Cars & Bikes' },
              { id: 'property', label: 'Property' },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`px-gutter-md py-gutter-xs rounded text-label-md font-headline transition-colors whitespace-nowrap cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setFavoritesOnly((prev) => !prev)}
            className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded text-label-md font-headline transition-colors whitespace-nowrap cursor-pointer ${
              favoritesOnly
                ? 'bg-light-secondary-container text-light-on-secondary-container'
                : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary'
            }`}
          >
            <MaterialIcon
              name={favoritesOnly ? 'favorite' : 'favorite_border'}
              filled={favoritesOnly}
              className="text-[16px]"
            />
            <span>Saved ({favorites.length})</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <select
            aria-label="Quick filter"
            value={activeQuickFilter}
            onChange={(e) => onQuickFilterChange(e.target.value as QuickFilter)}
            className="h-10 rounded border border-light-outline bg-light-surface-container-lowest px-gutter-sm text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
          >
            <option value="all">All Price &amp; Status</option>
            <option value="under250k">Under Rs 250,000</option>
            <option value="pta">PTA Approved</option>
            <option value="featured">Featured Only</option>
          </select>

          <select
            aria-label="Sort listings"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-10 rounded border border-light-outline bg-light-surface-container-lowest px-gutter-sm text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
          >
            <option value="newest">Sort: Latest Listed</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {displayedListings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {displayedListings.map((item) => (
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
      ) : (
        <div className="rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
          <MaterialIcon name="search_off" className="text-[40px] text-light-on-surface-variant" />
          <h3 className="font-headline text-title-lg text-light-on-surface">
            No matching listings found
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Adjust your filters or clear saved-only mode to explore all active ads.
          </p>
          <button
            type="button"
            onClick={() => {
              setFavoritesOnly(false);
              onResetFilters();
            }}
            className="mt-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <span className="font-label text-label-lg">Reset All Filters</span>
          </button>
        </div>
      )}
    </div>
  );
};
