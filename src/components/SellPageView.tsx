import React, { useState } from 'react';
import {
  IMAGE_URLS,
  computeWebTax,
  formatPKR,
  formatPKRDecimal,
} from '../data/listings';
import type {
  Listing,
  ListingCategory,
  UserAccount,
  ViewMode,
} from '../types/marketplace';
import { ListingImage } from './ListingImage';
import { MaterialIcon } from './MaterialIcon';

interface SellPageViewProps {
  user: UserAccount | null;
  onPublishAd: (newListing: Listing) => void;
  onNavigate: (view: ViewMode) => void;
}

const PHOTO_PRESETS: Record<ListingCategory, { label: string; url: string }[]> = {
  mobiles: [
    { label: 'iPhone 15 Pro Max', url: IMAGE_URLS.iphone15 },
    { label: 'Samsung S24 Ultra', url: IMAGE_URLS.samsungS24 },
    { label: 'Google Pixel 8 Pro', url: IMAGE_URLS.pixel8 },
    { label: 'MacBook Pro M3', url: IMAGE_URLS.macbookPro },
  ],
  vehicles: [
    { label: 'Honda Civic Oriel', url: IMAGE_URLS.hondaCivic },
    { label: 'Toyota Corolla Grande', url: IMAGE_URLS.toyotaCorolla },
    { label: 'Suzuki Alto VXR', url: IMAGE_URLS.suzukiAlto },
    { label: 'Honda CG 125', url: IMAGE_URLS.hondaBike },
  ],
  property: [{ label: 'DHA Designer House', url: IMAGE_URLS.dhaHouse }],
};

export const SellPageView: React.FC<SellPageViewProps> = ({
  user,
  onPublishAd,
  onNavigate,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ListingCategory>('mobiles');
  const [city, setCity] = useState<'Lahore' | 'Karachi' | 'Islamabad' | 'Rawalpindi'>(
    user?.city ?? 'Lahore',
  );
  const [area, setArea] = useState('DHA Phase 6');
  const [specs, setSpecs] = useState('');
  const [description, setDescription] = useState('');
  const [priceInput, setPriceInput] = useState('');
  const [selectedPhotoUrl, setSelectedPhotoUrl] = useState(IMAGE_URLS.iphone15);

  const numericPrice = Math.max(0, parseInt(priceInput, 10) || 0);
  const webTax = computeWebTax(numericPrice);

  const handleCategoryChange = (nextCategory: ListingCategory) => {
    setCategory(nextCategory);
    setSelectedPhotoUrl(PHOTO_PRESETS[nextCategory][0].url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !specs.trim() || numericPrice <= 0) return;

    const locationDetail = area.trim() ? `${area.trim()}, ${city}` : city;
    const newListing: Listing = {
      id: `ad-${Date.now()}`,
      title: title.trim(),
      price: numericPrice,
      category,
      city,
      locationDetail,
      specs: specs.trim(),
      description:
        description.trim() ||
        `${title.trim()} available in ${locationDetail}. Key specifications: ${specs.trim()}. Verified listing with 100% direct seller payout.`,
      sellerName: user?.name ?? 'You (Verified Seller)',
      sellerVerified: true,
      sellerPhone: user?.contact ?? '+92 300 1234567',
      postedAgo: 'Just now',
      imageUrl: selectedPhotoUrl,
      badge: 'New Ad',
      tags: specs
        .split('•')
        .map((s) => s.trim())
        .filter(Boolean),
      isUserCreated: true,
    };

    onPublishAd(newListing);
  };

  return (
    <div className="max-w-4xl mx-auto w-full flex flex-col gap-gutter-lg">
      <div className="flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline self-start cursor-pointer"
          >
            <MaterialIcon name="arrow_back" className="text-[18px]" />
            <span>Back to Marketplace</span>
          </button>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Sell on MASTER_SELL.PK
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Publish your ad for free. You receive 100% of the item price directly — buyer pays
            only 0.001% web tax.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
      >
        {/* Main Form */}
        <div className="lg:col-span-7 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="sell-title" className="font-label text-label-md text-light-on-surface">
              Ad Title
            </label>
            <input
              id="sell-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. iPhone 14 Pro 128GB Official PTA"
              className="h-11 px-gutter-md rounded border border-light-outline bg-light-surface-container-lowest text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="sell-category"
                className="font-label text-label-md text-light-on-surface"
              >
                Category
              </label>
              <select
                id="sell-category"
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value as ListingCategory)}
                className="h-11 px-gutter-sm rounded border border-light-outline bg-light-surface-container-lowest text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              >
                <option value="mobiles">Mobiles &amp; Laptops</option>
                <option value="vehicles">Cars &amp; Bikes</option>
                <option value="property">Property For Sale</option>
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="sell-city" className="font-label text-label-md text-light-on-surface">
                City
              </label>
              <select
                id="sell-city"
                value={city}
                onChange={(e) =>
                  setCity(
                    e.target.value as 'Lahore' | 'Karachi' | 'Islamabad' | 'Rawalpindi',
                  )
                }
                className="h-11 px-gutter-sm rounded border border-light-outline bg-light-surface-container-lowest text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              >
                <option value="Lahore">Lahore</option>
                <option value="Karachi">Karachi</option>
                <option value="Islamabad">Islamabad</option>
                <option value="Rawalpindi">Rawalpindi</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="sell-area" className="font-label text-label-md text-light-on-surface">
                Neighborhood / Sector
              </label>
              <input
                id="sell-area"
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Gulberg III or F-10 Markaz"
                className="h-11 px-gutter-md rounded border border-light-outline bg-light-surface-container-lowest text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="sell-price"
                className="font-label text-label-md text-light-on-surface"
              >
                Price (PKR)
              </label>
              <input
                id="sell-price"
                type="number"
                min="1"
                required
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                placeholder="e.g. 210000"
                className="h-11 px-gutter-md rounded border border-light-outline bg-light-surface-container-lowest text-body-md tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="sell-specs" className="font-label text-label-md text-light-on-surface">
              Key Specs
            </label>
            <input
              id="sell-specs"
              type="text"
              required
              value={specs}
              onChange={(e) => setSpecs(e.target.value)}
              placeholder="e.g. 128GB • PTA Approved • Box Pack"
              className="h-11 px-gutter-md rounded border border-light-outline bg-light-surface-container-lowest text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="sell-desc" className="font-label text-label-md text-light-on-surface">
              Condition &amp; Details
            </label>
            <textarea
              id="sell-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe warranty, service history, or accessories included..."
              className="p-gutter-md rounded border border-light-outline bg-light-surface-container-lowest text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </div>

          {/* Photo Preset Selector */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">Select Photo</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
              {PHOTO_PRESETS[category].map((preset) => {
                const active = selectedPhotoUrl === preset.url;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setSelectedPhotoUrl(preset.url)}
                    className={`rounded overflow-hidden border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-light-primary ring-2 ring-light-primary'
                        : 'border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <div className="h-16 bg-light-surface-container-low">
                      <ListingImage
                        src={preset.url}
                        alt={preset.label}
                        category={category}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="block px-gutter-xs py-1 font-label text-label-sm text-light-on-surface truncate">
                      {preset.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Payout Preview & Publish CTA */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Live Payout Summary
            </h2>

            <div className="h-44 rounded overflow-hidden bg-light-surface-container-low border border-light-outline-variant">
              <ListingImage
                src={selectedPhotoUrl}
                alt={title || 'Ad preview'}
                category={category}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="rounded bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  You Receive (100%)
                </span>
                <span className="font-headline text-title-md text-light-primary tabular-nums">
                  {formatPKR(numericPrice)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Buyer Pays 0.001% Web Tax
                </span>
                <span className="font-headline text-label-md text-light-secondary tabular-nums">
                  {formatPKRDecimal(webTax)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors flex items-center justify-center gap-gutter-xs cursor-pointer"
            >
              <MaterialIcon name="publish" className="text-[20px]" />
              <span className="font-label text-label-lg">Publish Ad Live</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
