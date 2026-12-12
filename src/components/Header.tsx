import React from 'react';
import type { CategoryFilter, CityFilter, UserAccount, ViewMode } from '../types/marketplace';
import { MaterialIcon } from './MaterialIcon';

interface HeaderProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  cityFilter: CityFilter;
  onCityChange: (city: CityFilter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  user: UserAccount | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  onSelectFeaturedAd: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  cityFilter,
  onCityChange,
  searchQuery,
  onSearchChange,
  activeCategory,
  onSelectCategory,
  user,
  onOpenAuth,
  onLogout,
  onSelectFeaturedAd,
}) => {
  const handleVerticalClick = (cat: CategoryFilter) => {
    onSelectCategory(cat);
    if (currentView !== 'home' && currentView !== 'buy') {
      onNavigate('home');
    }
  };

  const handleCategoryQuickClick = (cat: CategoryFilter) => {
    onSelectCategory(cat);
    if (currentView !== 'home' && currentView !== 'buy') {
      onNavigate('home');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin">
        {/* Top Row: Brand, Motors/Property Switcher, Login, BUY & + SELL */}
        <div className="flex items-center justify-between py-gutter-sm gap-gutter-md">
          <div className="flex items-center gap-gutter-lg min-w-0">
            {/* Brand Mark */}
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onNavigate('home');
              }}
              className="flex items-center gap-gutter-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded shrink-0 cursor-pointer"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-primary text-light-on-primary font-headline text-title-lg tracking-tight">
                M
              </span>
              <span className="font-headline text-title-lg text-light-primary tracking-tight whitespace-nowrap">
                <span>MASTER_SELL</span>
                <span className="text-light-secondary">.PK</span>
              </span>
            </button>

            {/* Verticals & Pages Navigation */}
            <nav aria-label="Primary verticals" className="hidden sm:flex items-center gap-gutter-lg">
              <button
                type="button"
                onClick={() => handleVerticalClick('vehicles')}
                className={`flex items-center gap-gutter-sm transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === 'vehicles' && currentView === 'home'
                    ? 'text-light-primary font-semibold'
                    : 'text-light-on-surface hover:text-light-primary'
                }`}
              >
                <span className="w-8 h-8 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary">
                  <MaterialIcon name="directions_car" className="text-[18px]" />
                </span>
                <span className="font-headline text-label-lg">Motors</span>
              </button>

              <button
                type="button"
                onClick={() => handleVerticalClick('property')}
                className={`flex items-center gap-gutter-sm transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === 'property' && currentView === 'home'
                    ? 'text-light-primary font-semibold'
                    : 'text-light-on-surface hover:text-light-primary'
                }`}
              >
                <span className="w-8 h-8 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary">
                  <MaterialIcon name="home_work" className="text-[18px]" />
                </span>
                <span className="font-headline text-label-lg">Property</span>
              </button>

              <button
                type="button"
                onClick={onSelectFeaturedAd}
                className={`hidden lg:inline-flex items-center gap-gutter-xs transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'detail'
                    ? 'text-light-primary underline underline-offset-4'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                <span className="font-headline text-label-lg">Ad Detail</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className={`hidden lg:inline-flex items-center gap-gutter-xs transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'dashboard'
                    ? 'text-light-primary underline underline-offset-4'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                <span className="font-headline text-label-lg">Seller Center</span>
              </button>
            </nav>
          </div>

          {/* Right Auth, BUY & + SELL CTA */}
          <div className="flex items-center gap-gutter-sm sm:gap-gutter-md shrink-0">
            {user ? (
              <div className="inline-flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="inline-flex items-center gap-gutter-sm cursor-pointer"
                  title="Open Seller Center"
                >
                  <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary font-headline text-label-md inline-flex items-center justify-center">
                    {user.initials}
                  </span>
                  <span className="font-headline text-label-md text-light-on-surface whitespace-nowrap hidden sm:inline">
                    {user.name}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  aria-label="Logout"
                  className="text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer"
                >
                  <MaterialIcon name="logout" className="text-[18px]" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="font-headline text-label-lg text-light-primary underline underline-offset-4 hover:text-light-primary-container transition-colors duration-state-change ease-state-change px-gutter-sm py-gutter-xs whitespace-nowrap cursor-pointer"
              >
                Login / Sign Up
              </button>
            )}

            {/* BUY Page CTA */}
            <button
              type="button"
              onClick={() => onNavigate('buy')}
              className={`inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-10 rounded-full transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer ${
                currentView === 'buy'
                  ? 'bg-light-primary-container text-light-on-primary ring-2 ring-accent-gold'
                  : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
              }`}
            >
              <MaterialIcon name="shopping_bag" className="text-[18px]" />
              <span className="font-headline text-label-lg tracking-wide">BUY</span>
            </button>

            {/* + SELL CTA */}
            <button
              type="button"
              onClick={() => onNavigate('sell')}
              className={`inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-xs min-h-10 rounded-full bg-light-surface-container-lowest text-light-primary border-4 border-accent-gold hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer ${
                currentView === 'sell' ? 'bg-light-surface-variant' : ''
              }`}
            >
              <MaterialIcon name="add" className="text-[20px]" />
              <span className="font-headline text-label-lg tracking-wide">SELL</span>
            </button>
          </div>
        </div>

        {/* Second Row: Location Dropdown + Searchbar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-gutter-md pb-gutter-md pt-gutter-xs">
          {/* Location Picker */}
          <div className="relative md:w-64 shrink-0">
            <MaterialIcon
              name="location_on"
              className="text-light-primary text-[20px] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <select
              aria-label="Select city in Pakistan"
              value={cityFilter}
              onChange={(e) => {
                onCityChange(e.target.value as CityFilter);
                if (currentView !== 'home' && currentView !== 'buy') {
                  onNavigate('home');
                }
              }}
              className="w-full h-12 pl-10 pr-8 rounded bg-light-surface-container-lowest border border-light-outline text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            >
              <option value="all">Pakistan (All Cities)</option>
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
            </select>
          </div>

          {/* Searchbar */}
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              if (currentView !== 'home' && currentView !== 'buy') {
                onNavigate('home');
              }
            }}
            className="flex items-stretch flex-1 h-12 rounded bg-light-surface-container-lowest border border-light-outline overflow-hidden focus-within:border-light-primary focus-within:ring-1 focus-within:ring-light-primary"
          >
            <input
              type="search"
              aria-label="Search marketplace"
              placeholder="Find Cars, Mobile Phones and more..."
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (currentView !== 'home' && currentView !== 'buy') {
                  onNavigate('home');
                }
              }}
              className="flex-1 border-0 bg-transparent px-gutter-md py-gutter-sm text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="inline-flex items-center gap-gutter-xs px-gutter-lg bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change shrink-0 cursor-pointer"
            >
              <MaterialIcon name="search" className="text-[20px]" />
              <span className="font-label text-label-lg">Search</span>
            </button>
          </form>
        </div>

        {/* Third Row: Category Quick Links */}
        <nav
          aria-label="Marketplace categories"
          className="flex items-center gap-gutter-lg overflow-x-auto py-gutter-sm border-t border-light-outline-variant"
        >
          <button
            type="button"
            onClick={() => handleCategoryQuickClick('all')}
            className={`inline-flex items-center gap-gutter-xs font-headline text-label-lg shrink-0 whitespace-nowrap cursor-pointer ${
              activeCategory === 'all'
                ? 'text-light-primary'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            <span>All Categories</span>
            <MaterialIcon name="expand_more" className="text-[18px]" />
          </button>

          <div className="flex items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={() => handleCategoryQuickClick('mobiles')}
              className="text-body-md text-light-on-surface hover:text-light-primary whitespace-nowrap cursor-pointer"
            >
              Mobile Phones
            </button>
            <button
              type="button"
              onClick={() => handleCategoryQuickClick('vehicles')}
              className="text-body-md text-light-on-surface hover:text-light-primary whitespace-nowrap cursor-pointer"
            >
              Cars
            </button>
            <button
              type="button"
              onClick={() => handleCategoryQuickClick('vehicles')}
              className="text-body-md text-light-on-surface hover:text-light-primary whitespace-nowrap cursor-pointer"
            >
              Motorcycles
            </button>
            <button
              type="button"
              onClick={() => handleCategoryQuickClick('property')}
              className="text-body-md text-light-on-surface hover:text-light-primary whitespace-nowrap cursor-pointer"
            >
              Houses
            </button>
            <button
              type="button"
              onClick={() => handleCategoryQuickClick('mobiles')}
              className="text-body-md text-light-on-surface hover:text-light-primary whitespace-nowrap cursor-pointer"
            >
              Laptops &amp; Tablets
            </button>
            <button
              type="button"
              onClick={() => handleCategoryQuickClick('property')}
              className="text-body-md text-light-on-surface hover:text-light-primary whitespace-nowrap cursor-pointer"
            >
              Land &amp; Plots
            </button>
          </div>

          {/* Mobile quick access to Ad Detail / Seller Center */}
          <div className="flex lg:hidden items-center gap-gutter-md ml-auto shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="text-label-md font-headline text-light-primary whitespace-nowrap cursor-pointer"
            >
              Seller Center
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};
