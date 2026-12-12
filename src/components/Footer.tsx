import React from 'react';
import type { CategoryFilter, ViewMode } from '../types/marketplace';

interface FooterProps {
  onSelectCategory: (cat: CategoryFilter) => void;
  onNavigate: (view: ViewMode) => void;
  onSearchPreset: (term: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onNavigate,
  onSearchPreset,
}) => {
  const jumpToCategory = (cat: CategoryFilter) => {
    onSelectCategory(cat);
    onNavigate('home');
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  return (
    <footer className="bg-light-surface-container border-t border-light-outline-variant mt-auto">
      <div className="max-w-[1440px] mx-auto px-page-margin py-gutter-xl grid grid-cols-2 md:grid-cols-4 gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <h4 className="font-headline text-label-lg text-light-on-surface uppercase">
            Popular Categories
          </h4>
          <ul className="flex flex-col gap-gutter-xs text-body-sm text-light-on-surface-variant">
            <li>
              <button
                type="button"
                onClick={() => jumpToCategory('vehicles')}
                className="hover:text-light-primary cursor-pointer"
              >
                Cars
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => jumpToCategory('property')}
                className="hover:text-light-primary cursor-pointer"
              >
                Flats for rent
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => jumpToCategory('mobiles')}
                className="hover:text-light-primary cursor-pointer"
              >
                Mobile Phones
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => jumpToCategory('mobiles')}
                className="hover:text-light-primary cursor-pointer"
              >
                Laptops
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h4 className="font-headline text-label-lg text-light-on-surface uppercase">
            Trending Searches
          </h4>
          <ul className="flex flex-col gap-gutter-xs text-body-sm text-light-on-surface-variant">
            <li>
              <button
                type="button"
                onClick={() => onSearchPreset('Honda CG 125')}
                className="hover:text-light-primary cursor-pointer"
              >
                Bikes
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSearchPreset('iPhone 15 Pro')}
                className="hover:text-light-primary cursor-pointer"
              >
                iPhone 15 Pro
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSearchPreset('Honda Civic')}
                className="hover:text-light-primary cursor-pointer"
              >
                Honda Civic
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSearchPreset('DHA')}
                className="hover:text-light-primary cursor-pointer"
              >
                DHA Houses
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h4 className="font-headline text-label-lg text-light-on-surface uppercase">
            Marketplace
          </h4>
          <ul className="flex flex-col gap-gutter-xs text-body-sm text-light-on-surface-variant">
            <li>
              <button
                type="button"
                onClick={() => {
                  onNavigate('buy');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-light-primary cursor-pointer"
              >
                Browse All Ads
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  onNavigate('sell');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-light-primary cursor-pointer"
              >
                Post an Ad Free
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  onNavigate('dashboard');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-light-primary cursor-pointer"
              >
                Seller Center
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h4 className="font-headline text-label-lg text-light-on-surface uppercase">
            MASTER_SELL.PK
          </h4>
          <ul className="flex flex-col gap-gutter-xs text-body-sm text-light-on-surface-variant">
            <li>
              <button
                type="button"
                onClick={() => {
                  onNavigate('dashboard');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-light-primary cursor-pointer"
              >
                0.001% Web Tax Policy
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  onNavigate('dashboard');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-light-primary cursor-pointer"
              >
                Direct Seller Payouts
              </button>
            </li>
            <li>
              <span className="text-light-on-surface-variant">Helpline: 0800-10101</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-light-primary text-light-on-primary py-gutter-md">
        <div className="max-w-[1440px] mx-auto px-page-margin flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-body text-body-sm">
            Free Classifieds in Pakistan • 100% Direct Seller Payout • 0.001% Web Tax
          </span>
          <span className="font-body text-body-sm">© 2026 MASTER_SELL.PK</span>
        </div>
      </div>
    </footer>
  );
};
