import React from 'react';
import { formatPKR, formatPKRDecimal } from '../data/listings';
import type { Listing, PayoutOrder, UserAccount, ViewMode } from '../types/marketplace';
import { ListingImage } from './ListingImage';
import { MaterialIcon } from './MaterialIcon';

interface SellerDashboardViewProps {
  user: UserAccount | null;
  listings: Listing[];
  orders: PayoutOrder[];
  favorites: string[];
  livePayoutTotal: number;
  onNavigate: (view: ViewMode) => void;
  onViewDetail: (listing: Listing) => void;
  onDeleteListing: (id: string) => void;
  onOpenAuth: () => void;
}

export const SellerDashboardView: React.FC<SellerDashboardViewProps> = ({
  user,
  listings,
  orders,
  favorites,
  livePayoutTotal,
  onNavigate,
  onViewDetail,
  onDeleteListing,
  onOpenAuth,
}) => {
  const userListings = listings.filter((l) => l.isUserCreated);
  const savedListings = listings.filter((l) => favorites.includes(l.id));
  const totalWebTax = orders.reduce((sum, o) => sum + o.webTax, 0);

  return (
    <div className="flex flex-col gap-section">
      {/* Header Banner */}
      <div className="rounded-md bg-light-primary-container text-light-on-primary p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-accent-gold uppercase tracking-wide">
            Seller Center &amp; Direct Payout Ledger
          </span>
          <h1 className="font-headline text-headline-lg text-light-on-primary">
            {user ? `Welcome, ${user.name}` : 'MASTER_SELL.PK Seller Center'}
          </h1>
          <p className="font-body text-body-md text-light-on-primary-container">
            Track your published ads, saved items, and real-time 100% direct seller payouts.
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm">
          {!user && (
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-gutter-md py-gutter-xs min-h-10 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-surface-variant transition-colors cursor-pointer"
            >
              Login / Sign Up
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('sell')}
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-xs min-h-10 rounded bg-accent-gold text-light-on-secondary-container font-headline text-label-lg hover:opacity-95 transition-opacity cursor-pointer"
          >
            <MaterialIcon name="add" className="text-[20px]" />
            <span>Post New Ad</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <div className="rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Live Seller Payouts
          </span>
          <span className="font-headline text-headline-md text-light-primary tabular-nums">
            {formatPKR(livePayoutTotal)}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            100% routed directly to sellers
          </span>
        </div>

        <div className="rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            0.001% Web Tax Collected
          </span>
          <span className="font-headline text-headline-md text-light-secondary tabular-nums">
            {formatPKRDecimal(totalWebTax)}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Across {orders.length} completed {orders.length === 1 ? 'order' : 'orders'}
          </span>
        </div>

        <div className="rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Your Published Ads
          </span>
          <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
            {userListings.length}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            {listings.length} total marketplace ads
          </span>
        </div>

        <div className="rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Saved Favorites
          </span>
          <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
            {savedListings.length}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Bookmarked for quick purchase
          </span>
        </div>
      </section>

      {/* Live Payout Ledger */}
      <section className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Direct Seller Payout Ledger
          </h2>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Updates instantaneously on every purchase
          </span>
        </div>

        {orders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant text-label-md font-label text-light-on-surface-variant">
                  <th className="py-gutter-sm pr-gutter-md">Order ID</th>
                  <th className="py-gutter-sm pr-gutter-md">Item</th>
                  <th className="py-gutter-sm pr-gutter-md">Seller</th>
                  <th className="py-gutter-sm pr-gutter-md">Method</th>
                  <th className="py-gutter-sm pr-gutter-md text-right">Seller Payout (100%)</th>
                  <th className="py-gutter-sm text-right">Web Tax (0.001%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant text-body-md">
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td className="py-gutter-sm pr-gutter-md font-mono text-body-sm text-light-on-surface-variant">
                      {order.id}
                    </td>
                    <td className="py-gutter-sm pr-gutter-md font-body text-light-on-surface">
                      {order.listingTitle}
                    </td>
                    <td className="py-gutter-sm pr-gutter-md text-light-on-surface-variant">
                      {order.sellerName}
                    </td>
                    <td className="py-gutter-sm pr-gutter-md text-light-on-surface-variant">
                      {order.paymentMethod}
                    </td>
                    <td className="py-gutter-sm pr-gutter-md text-right font-headline text-light-primary tabular-nums">
                      {formatPKR(order.itemPrice)}
                    </td>
                    <td className="py-gutter-sm text-right font-mono text-light-secondary tabular-nums">
                      {formatPKRDecimal(order.webTax)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded bg-light-surface-container-low p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
            <MaterialIcon name="receipt_long" className="text-[32px] text-light-on-surface-variant" />
            <p className="font-body text-body-md text-light-on-surface-variant">
              No completed orders yet. Click Buy Now on any listing to test an instant direct
              seller payout.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('buy')}
              className="px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              Browse Ads
            </button>
          </div>
        )}
      </section>

      {/* User Published Ads */}
      <section className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-light-on-surface">Your Published Ads</h2>
          <button
            type="button"
            onClick={() => onNavigate('sell')}
            className="font-label text-label-lg text-light-primary hover:underline cursor-pointer"
          >
            + Post another ad
          </button>
        </div>

        {userListings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {userListings.map((item) => (
              <div
                key={item.id}
                className="rounded border border-light-outline-variant p-gutter-sm flex items-center justify-between gap-gutter-md"
              >
                <button
                  type="button"
                  onClick={() => onViewDetail(item)}
                  className="flex items-center gap-gutter-md text-left min-w-0 flex-1 cursor-pointer"
                >
                  <div className="w-20 h-16 rounded-sm overflow-hidden bg-light-surface-container-low shrink-0">
                    <ListingImage
                      src={item.imageUrl}
                      alt={item.title}
                      category={item.category}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-headline text-title-md text-light-on-surface truncate">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-primary tabular-nums">
                      {formatPKR(item.price)} • {item.city}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteListing(item.id)}
                  aria-label="Delete ad"
                  className="p-gutter-xs text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer shrink-0"
                >
                  <MaterialIcon name="delete_outline" className="text-[20px]" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="font-body text-body-md text-light-on-surface-variant">
            You haven&apos;t posted an ad in this session yet. Click &ldquo;+ SELL&rdquo; in the
            header to publish a listing.
          </p>
        )}
      </section>
    </div>
  );
};
