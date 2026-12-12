import React from 'react';
import {
  CATEGORY_TILES,
  IMAGE_URLS,
  POPULAR_LOCATIONS,
  formatPKR,
} from '../data/listings';
import type {
  CategoryFilter,
  CityFilter,
  Listing,
  QuickFilter,
  ViewMode,
} from '../types/marketplace';
import { ListingCard } from './ListingCard';
import { ListingImage } from './ListingImage';
import { MaterialIcon } from './MaterialIcon';

interface HomeViewProps {
  listings: Listing[];
  filteredListings: Listing[];
  activeCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  activeQuickFilter: QuickFilter;
  onQuickFilterChange: (qf: QuickFilter) => void;
  onCityFilter: (city: CityFilter) => void;
  onResetFilters: () => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onBuyNow: (listing: Listing) => void;
  onViewDetail: (listing: Listing) => void;
  livePayoutTotal: number;
  onNavigate: (view: ViewMode) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  listings,
  filteredListings,
  activeCategory,
  onSelectCategory,
  activeQuickFilter,
  onQuickFilterChange,
  onCityFilter,
  onResetFilters,
  favorites,
  onToggleFavorite,
  onBuyNow,
  onViewDetail,
  livePayoutTotal,
  onNavigate,
}) => {
  const mobileListings = filteredListings.filter((l) => l.category === 'mobiles');
  const vehicleListings = filteredListings.filter((l) => l.category === 'vehicles');
  const propertyListings = filteredListings.filter((l) => l.category === 'property');
  const heroListing = listings.find((l) => l.id === 'iphone-15-pro-max') ?? listings[0];

  const hasActiveFilter = activeCategory !== 'all' || activeQuickFilter !== 'all';

  return (
    <div className="flex flex-col gap-section">
      {/* Hero Promo Banner */}
      <section
        aria-label="Promotional Marketplace Banner"
        className="rounded-md bg-light-primary-container text-light-on-primary p-gutter-lg md:px-gutter-xl md:py-gutter-lg overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-lg">
          {/* Left Brand & Headline */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-sm py-gutter-xs rounded-sm bg-accent-gold text-light-on-secondary-container">
              <MaterialIcon name="verified" className="text-[16px]" />
              <span className="font-label text-label-md uppercase tracking-wide">
                MASTER_SELL.PK PRO
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              PASAND KARO
            </h1>
            <div className="inline-block self-start px-gutter-md py-gutter-xs rounded bg-accent-gold text-light-on-secondary-container">
              <span className="font-headline text-headline-md">GHAR MANGWAO</span>
            </div>
            <p className="font-body text-body-md text-light-on-primary-container text-pretty">
              Buy and sell verified mobiles, cars, and property across Pakistan. 100% of item
              price goes straight to the seller with only 0.001% web tax.
            </p>
          </div>

          {/* Center Mini Preview Card */}
          {heroListing && (
            <div className="lg:col-span-3 hidden md:flex justify-center">
              <button
                type="button"
                onClick={() => onViewDetail(heroListing)}
                className="w-56 rounded-lg bg-light-surface-container-lowest text-light-on-surface p-gutter-sm border border-light-outline-variant flex flex-col gap-gutter-xs text-left hover:border-accent-gold transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-headline text-label-md text-light-primary">
                    MASTER_SELL.PK
                  </span>
                  <span className="font-label text-label-md text-light-secondary">LIVE</span>
                </div>
                <div className="w-full h-24 rounded-sm overflow-hidden bg-light-surface-container-low">
                  <ListingImage
                    src={IMAGE_URLS.iphone15}
                    alt="Featured iPhone 15 Pro Max listing"
                    category="mobiles"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between w-full">
                  <span className="font-headline text-label-lg tabular-nums">
                    {formatPKR(heroListing.price)}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {heroListing.city}
                  </span>
                </div>
              </button>
            </div>
          )}

          {/* Right Trust Badges & Helpline */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md lg:items-end">
            <div className="grid grid-cols-2 gap-gutter-sm w-full">
              <div className="rounded bg-light-primary p-gutter-sm flex items-center gap-gutter-sm border border-light-on-primary-container/20">
                <MaterialIcon name="payments" className="text-accent-gold text-[24px]" />
                <span className="font-label text-label-md text-light-on-primary">
                  100% To Seller
                </span>
              </div>
              <div className="rounded bg-light-primary p-gutter-sm flex items-center gap-gutter-sm border border-light-on-primary-container/20">
                <MaterialIcon name="percent" className="text-accent-gold text-[24px]" />
                <span className="font-label text-label-md text-light-on-primary">
                  0.001% Web Tax
                </span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-sm text-light-on-primary">
              <MaterialIcon name="call" className="text-accent-gold text-[22px]" />
              <span className="font-headline text-title-lg tabular-nums">0800-10101</span>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Specs Strip */}
      <section
        aria-label="MASTER_SELL.PK Platform Specifications"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md"
      >
        <div className="rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md">
          <span className="w-11 h-11 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
            <MaterialIcon name="account_balance_wallet" className="text-[24px]" />
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface">
              Direct Seller Payout
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              100% payment goes directly to seller
            </span>
          </div>
        </div>

        <div className="rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md">
          <span className="w-11 h-11 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
            <MaterialIcon name="receipt_long" className="text-[24px]" />
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface tabular-nums">
              0.001% Web Tax
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Only Rs 1 per Rs 100,000 order
            </span>
          </div>
        </div>

        <div className="rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md">
          <span className="w-11 h-11 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
            <MaterialIcon name="fact_check" className="text-[24px]" />
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface">
              Verified Item Specs
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              PTA, mileage &amp; condition upfront
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="rounded bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary p-gutter-md flex items-center gap-gutter-md text-left transition-colors cursor-pointer"
        >
          <span className="w-11 h-11 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
            <MaterialIcon name="bolt" className="text-[24px]" />
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface">
              Instant Buy &amp; Sell
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Live orders &amp; seller ledger
            </span>
          </div>
        </button>
      </section>

      {/* All Categories Grid */}
      <section aria-label="Browse by category" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface">All categories</h2>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="font-label text-label-lg text-light-primary hover:underline cursor-pointer"
            >
              Show all ads
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-gutter-md">
          {CATEGORY_TILES.map((tile) => (
            <button
              key={tile.label}
              type="button"
              onClick={() => onSelectCategory(tile.category)}
              className="flex flex-col items-center gap-gutter-sm p-gutter-sm rounded hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change text-center cursor-pointer"
            >
              <span className="w-16 h-16 rounded-md bg-light-surface-variant flex items-center justify-center text-light-primary">
                <MaterialIcon name={tile.icon} className="text-[30px]" />
              </span>
              <span className="font-label text-label-md text-light-on-surface">{tile.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Quick Filter Chips & Live Seller Payout Tracker */}
      <section
        aria-label="Quick marketplace filters"
        className="flex flex-wrap items-center justify-between gap-gutter-md py-gutter-sm px-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant"
      >
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="font-headline text-label-md text-light-on-surface-variant">
            Quick Filters:
          </span>
          {(
            [
              { id: 'all', label: 'All Ads' },
              { id: 'under250k', label: 'Under Rs 250,000' },
              { id: 'pta', label: 'PTA Approved' },
              { id: 'featured', label: 'Featured Only' },
            ] as const
          ).map((chip) => {
            const active = activeQuickFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => onQuickFilterChange(chip.id)}
                className={`px-gutter-md py-gutter-xs rounded-full text-label-md font-label transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-gutter-sm cursor-pointer hover:opacity-85 transition-opacity"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-accent-mint" aria-hidden="true" />
          <span className="font-label text-label-md text-light-on-surface">
            Live Seller Payouts:{' '}
            <strong className="font-headline text-light-primary tabular-nums">
              {formatPKR(livePayoutTotal)}
            </strong>
          </span>
        </button>
      </section>

      {/* Section 1: Mobile Phones & Laptops */}
      {mobileListings.length > 0 && (
        <section id="mobiles-section" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Mobile Phones &amp; Laptops
            </h2>
            <button
              type="button"
              onClick={() => onSelectCategory('mobiles')}
              className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-light-primary hover:underline cursor-pointer"
            >
              <span>View more</span>
              <MaterialIcon name="chevron_right" className="text-[18px]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {mobileListings.map((item) => (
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

      {/* Section 2: Cars & Motorcycles */}
      {vehicleListings.length > 0 && (
        <section id="vehicles-section" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Cars &amp; Motorcycles
            </h2>
            <button
              type="button"
              onClick={() => onSelectCategory('vehicles')}
              className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-light-primary hover:underline cursor-pointer"
            >
              <span>View more</span>
              <MaterialIcon name="chevron_right" className="text-[18px]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {vehicleListings.map((item) => (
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

      {/* Section 3: Property For Sale */}
      {propertyListings.length > 0 && (
        <section id="property-section" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Property For Sale
            </h2>
            <button
              type="button"
              onClick={() => onSelectCategory('property')}
              className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-light-primary hover:underline cursor-pointer"
            >
              <span>View more</span>
              <MaterialIcon name="chevron_right" className="text-[18px]" />
            </button>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {propertyListings.map((prop) => {
              const isFav = favorites.includes(prop.id);
              const tags = prop.tags ?? prop.specs.split('•').map((s) => s.trim());
              return (
                <article
                  key={prop.id}
                  className="listing-card rounded bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change ease-state-change overflow-hidden grid grid-cols-1 md:grid-cols-12"
                >
                  <button
                    type="button"
                    onClick={() => onViewDetail(prop)}
                    className="md:col-span-5 h-64 md:h-auto bg-light-surface-container-low relative block text-left cursor-pointer overflow-hidden"
                  >
                    <ListingImage
                      src={prop.imageUrl}
                      alt={prop.title}
                      category="property"
                      className="w-full h-full object-cover"
                    />
                    {prop.badge && (
                      <span
                        role="status"
                        className="absolute top-3 left-3 inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm bg-light-secondary-container text-light-on-secondary-container"
                      >
                        <span className="font-label text-label-md uppercase tracking-wide">
                          {prop.badge}
                        </span>
                      </span>
                    )}
                  </button>

                  <div className="md:col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                          {formatPKR(prop.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(prop.id)}
                          aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
                          className={`transition-colors cursor-pointer ${
                            isFav
                              ? 'text-light-secondary'
                              : 'text-light-on-surface-variant hover:text-light-secondary'
                          }`}
                        >
                          <MaterialIcon
                            name={isFav ? 'favorite' : 'favorite_border'}
                            filled={isFav}
                            className="text-[22px]"
                          />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onViewDetail(prop)}
                        className="text-left hover:text-light-primary transition-colors cursor-pointer"
                      >
                        <h3 className="font-headline text-title-lg text-light-on-surface">
                          {prop.title}
                        </h3>
                      </button>

                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {prop.description}
                      </p>

                      <div className="flex flex-wrap gap-gutter-sm">
                        {tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="font-label text-label-md bg-light-surface-container-low text-light-on-surface px-gutter-sm py-gutter-xs rounded-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {prop.locationDetail} • {prop.postedAgo}
                      </span>
                      <button
                        type="button"
                        onClick={() => onBuyNow(prop)}
                        className="px-gutter-lg py-gutter-xs rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
                      >
                        <span className="font-label text-label-lg">Buy / Book Token</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Empty Search State */}
      {filteredListings.length === 0 && (
        <div className="rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
          <MaterialIcon name="search_off" className="text-[40px] text-light-on-surface-variant" />
          <h3 className="font-headline text-title-lg text-light-on-surface">
            No matching ads found
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Try clearing your city filter or searching for another item.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <span className="font-label text-label-lg">Reset Filters</span>
          </button>
        </div>
      )}

      {/* Popular Locations in Pakistan */}
      <section
        aria-label="Popular Locations in Pakistan"
        className="rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Popular Locations Across Pakistan
          </h2>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Click any city to filter live ads
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-sm">
          {POPULAR_LOCATIONS.map((loc) => (
            <button
              key={loc.label}
              type="button"
              onClick={() => {
                onCityFilter(loc.city);
                window.scrollTo({ top: 320, behavior: 'smooth' });
              }}
              className="p-gutter-sm rounded bg-light-surface-container-low hover:bg-light-surface-variant text-left transition-colors cursor-pointer"
            >
              <span className="block font-headline text-label-lg text-light-primary">
                {loc.label}
              </span>
              <span className="block font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {loc.count}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
