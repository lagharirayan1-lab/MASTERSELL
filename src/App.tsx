import { useEffect, useMemo, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { BuyModal } from './components/BuyModal';
import { BuyPageView } from './components/BuyPageView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ListingDetailView } from './components/ListingDetailView';
import { SellPageView } from './components/SellPageView';
import { SellerDashboardView } from './components/SellerDashboardView';
import { INITIAL_LISTINGS } from './data/listings';
import type {
  CategoryFilter,
  CityFilter,
  Listing,
  PayoutOrder,
  QuickFilter,
  UserAccount,
  ViewMode,
} from './types/marketplace';

const STORAGE_KEYS = {
  listings: 'master_sell_pk_listings_v1',
  favorites: 'master_sell_pk_favorites_v1',
  orders: 'master_sell_pk_orders_v1',
  user: 'master_sell_pk_user_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [listings, setListings] = useState<Listing[]>(() =>
    readStorage<Listing[]>(STORAGE_KEYS.listings, INITIAL_LISTINGS),
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favorites, []),
  );
  const [orders, setOrders] = useState<PayoutOrder[]>(() =>
    readStorage<PayoutOrder[]>(STORAGE_KEYS.orders, []),
  );
  const [user, setUser] = useState<UserAccount | null>(() =>
    readStorage<UserAccount | null>(STORAGE_KEYS.user, null),
  );

  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [selectedListingId, setSelectedListingId] = useState<string>(INITIAL_LISTINGS[0].id);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [cityFilter, setCityFilter] = useState<CityFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeQuickFilter, setActiveQuickFilter] = useState<QuickFilter>('all');

  const [buyModalListing, setBuyModalListing] = useState<Listing | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.listings, JSON.stringify(listings));
    } catch {
      // Ignore storage quota issues
    }
  }, [listings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // Ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.user);
      }
    } catch {
      // Ignore
    }
  }, [user]);

  const livePayoutTotal = useMemo(
    () => orders.reduce((sum, order) => sum + order.itemPrice, 0),
    [orders],
  );

  const filteredListings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return listings.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchCity = cityFilter === 'all' || item.city === cityFilter;
      const haystack = `${item.title} ${item.city} ${item.locationDetail} ${item.specs} ${item.description}`.toLowerCase();
      const matchQuery = !query || haystack.includes(query);

      let matchQuick = true;
      if (activeQuickFilter === 'under250k') {
        matchQuick = item.price > 0 && item.price <= 250000;
      } else if (activeQuickFilter === 'pta') {
        matchQuick = haystack.includes('pta');
      } else if (activeQuickFilter === 'featured') {
        matchQuick =
          item.badge === 'Featured' || item.badge === 'Verified Property';
      }

      return matchCat && matchCity && matchQuery && matchQuick;
    });
  }, [listings, activeCategory, cityFilter, searchQuery, activeQuickFilter]);

  const selectedListing = useMemo(
    () => listings.find((item) => item.id === selectedListingId) ?? listings[0],
    [listings, selectedListingId],
  );

  const relatedListings = useMemo(() => {
    if (!selectedListing) return [];
    return listings.filter(
      (item) => item.id !== selectedListing.id && item.category === selectedListing.category,
    );
  }, [listings, selectedListing]);

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setCityFilter('all');
    setSearchQuery('');
    setActiveQuickFilter('all');
  };

  const handleViewDetail = (listing: Listing) => {
    setSelectedListingId(listing.id);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: ViewMode) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmOrder = (order: PayoutOrder) => {
    setOrders((prev) => [order, ...prev]);
    setListings((prev) =>
      prev.map((item) => (item.id === order.listingId ? { ...item, sold: true } : item)),
    );
  };

  const handlePublishAd = (newListing: Listing) => {
    setListings((prev) => [newListing, ...prev]);
    setSelectedListingId(newListing.id);
    setActiveCategory('all');
    setCityFilter('all');
    setSearchQuery('');
    setActiveQuickFilter('all');
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteListing = (id: string) => {
    setListings((prev) => prev.filter((item) => item.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
  };

  const handleSearchPreset = (term: string) => {
    setSearchQuery(term);
    setActiveCategory('all');
    setCityFilter('all');
    setActiveQuickFilter('all');
    setCurrentView('home');
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  return (
    <div className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col">
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        cityFilter={cityFilter}
        onCityChange={setCityFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={() => setUser(null)}
        onSelectFeaturedAd={() => {
          setSelectedListingId(listings[0]?.id ?? INITIAL_LISTINGS[0].id);
          handleNavigate('detail');
        }}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-page-margin py-gutter-lg">
        {currentView === 'home' && (
          <HomeView
            listings={listings}
            filteredListings={filteredListings}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            activeQuickFilter={activeQuickFilter}
            onQuickFilterChange={setActiveQuickFilter}
            onCityFilter={setCityFilter}
            onResetFilters={handleResetFilters}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onBuyNow={(item) => setBuyModalListing(item)}
            onViewDetail={handleViewDetail}
            livePayoutTotal={livePayoutTotal}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'buy' && (
          <BuyPageView
            filteredListings={filteredListings}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            activeQuickFilter={activeQuickFilter}
            onQuickFilterChange={setActiveQuickFilter}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onBuyNow={(item) => setBuyModalListing(item)}
            onViewDetail={handleViewDetail}
            onResetFilters={handleResetFilters}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'detail' && selectedListing && (
          <ListingDetailView
            listing={selectedListing}
            relatedListings={relatedListings}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onBuyNow={(item) => setBuyModalListing(item)}
            onViewDetail={handleViewDetail}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'sell' && (
          <SellPageView
            user={user}
            onPublishAd={handlePublishAd}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'dashboard' && (
          <SellerDashboardView
            user={user}
            listings={listings}
            orders={orders}
            favorites={favorites}
            livePayoutTotal={livePayoutTotal}
            onNavigate={handleNavigate}
            onViewDetail={handleViewDetail}
            onDeleteListing={handleDeleteListing}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}
      </main>

      <Footer
        onSelectCategory={setActiveCategory}
        onNavigate={handleNavigate}
        onSearchPreset={handleSearchPreset}
      />

      <BuyModal
        key={buyModalListing?.id ?? 'closed'}
        listing={buyModalListing}
        user={user}
        onClose={() => setBuyModalListing(null)}
        onConfirmOrder={handleConfirmOrder}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={(account) => setUser(account)}
      />
    </div>
  );
}
