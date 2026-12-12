import React, { useState } from 'react';
import {
  computeWebTax,
  formatPKR,
  formatPKRDecimal,
} from '../data/listings';
import type { Listing, PayoutOrder, UserAccount } from '../types/marketplace';
import { ListingImage } from './ListingImage';
import { MaterialIcon } from './MaterialIcon';

interface BuyModalProps {
  listing: Listing | null;
  user: UserAccount | null;
  onClose: () => void;
  onConfirmOrder: (order: PayoutOrder) => void;
}

const PAYMENT_METHODS = [
  'Credit / Debit Card',
  'JazzCash',
  'Easypaisa',
  'Bank IBFT',
] as const;

export const BuyModal: React.FC<BuyModalProps> = ({
  listing,
  user,
  onClose,
  onConfirmOrder,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<string>('Credit / Debit Card');
  const [cardName, setCardName] = useState(user?.name ?? '');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [walletAccount, setWalletAccount] = useState('');
  const [saveCard, setSaveCard] = useState(true);
  const [completedOrder, setCompletedOrder] = useState<PayoutOrder | null>(null);

  if (!listing) return null;

  const webTax = computeWebTax(listing.price);
  const totalPayable = listing.price + webTax;
  const isCard = paymentMethod === 'Credit / Debit Card';

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const order: PayoutOrder = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      listingId: listing.id,
      listingTitle: listing.title,
      sellerName: listing.sellerName,
      city: listing.city,
      itemPrice: listing.price,
      webTax,
      totalPaid: totalPayable,
      paymentMethod,
      buyerName: user?.name || cardName.trim() || 'Verified Buyer',
      timestamp: new Date().toLocaleTimeString('en-PK', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    onConfirmOrder(order);
    setCompletedOrder(order);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="buy-modal-title"
      className="fixed inset-0 z-50 bg-light-scrim/50 flex items-center justify-center p-gutter-md overflow-y-auto"
    >
      <div className="w-full max-w-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md my-auto">
        <div className="flex items-center justify-between">
          <h3 id="buy-modal-title" className="font-headline text-title-lg text-light-on-surface">
            Instant Buy — Direct to Seller
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
          >
            <MaterialIcon name="close" className="text-[22px]" />
          </button>
        </div>

        {/* Item Summary */}
        <div className="flex items-center gap-gutter-md p-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant">
          <div className="w-20 h-16 rounded-sm overflow-hidden shrink-0 bg-light-surface-container">
            <ListingImage
              src={listing.imageUrl}
              alt={listing.title}
              category={listing.category}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <h4 className="font-headline text-title-md text-light-on-surface truncate">
              {listing.title}
            </h4>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">
              {listing.specs}
            </p>
            <p className="font-label text-label-md text-light-primary">
              Seller: {listing.sellerName} ({listing.city})
            </p>
          </div>
        </div>

        {!completedOrder ? (
          <form onSubmit={handleConfirm} className="flex flex-col gap-gutter-md">
            {/* Payout & 0.001% Web Tax Breakdown */}
            <div className="rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Item Price (Goes 100% to Seller)
                </span>
                <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                  {formatPKR(listing.price)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  MASTER_SELL.PK Web Tax (0.001%)
                </span>
                <span className="font-headline text-label-lg text-light-secondary tabular-nums">
                  {formatPKRDecimal(webTax)}
                </span>
              </div>
              <div className="border-t border-light-outline-variant pt-gutter-sm flex items-center justify-between gap-gutter-sm">
                <span className="font-headline text-title-md text-light-on-surface">
                  Total Payable
                </span>
                <span className="font-headline text-title-lg text-light-primary tabular-nums">
                  {formatPKRDecimal(totalPayable)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="payment-method"
                className="font-label text-label-md text-light-on-surface"
              >
                Pay Seller Via
              </label>
              <select
                id="payment-method"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="h-11 px-gutter-sm rounded border border-light-outline bg-light-surface-container-lowest text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              >
                <option value={PAYMENT_METHODS[0]}>
                  Credit / Debit Card (Visa / Mastercard / PayPak)
                </option>
                <option value={PAYMENT_METHODS[1]}>JazzCash (Instant Seller Transfer)</option>
                <option value={PAYMENT_METHODS[2]}>Easypaisa (Instant Seller Transfer)</option>
                <option value={PAYMENT_METHODS[3]}>
                  Bank Transfer / IBFT (Direct to Seller)
                </option>
              </select>
            </div>

            {isCard ? (
              <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-headline text-label-md text-light-on-surface">
                    Card Details
                  </span>
                  <div className="flex items-center gap-gutter-xs">
                    <span className="font-mono text-label-sm px-gutter-xs py-0.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-primary">
                      VISA
                    </span>
                    <span className="font-mono text-label-sm px-gutter-xs py-0.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-secondary">
                      MC
                    </span>
                    <span className="font-mono text-label-sm px-gutter-xs py-0.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-primary">
                      PayPak
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="card-name"
                    className="font-label text-label-sm text-light-on-surface-variant"
                  >
                    Cardholder Name
                  </label>
                  <input
                    id="card-name"
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="Ali Hamza"
                    className="h-10 px-gutter-sm rounded border border-light-outline bg-light-surface-container-lowest text-body-md focus:border-light-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="card-number"
                    className="font-label text-label-sm text-light-on-surface-variant"
                  >
                    Card Number
                  </label>
                  <input
                    id="card-number"
                    type="text"
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4242 •••• •••• 4242"
                    className="h-10 px-gutter-sm rounded border border-light-outline bg-light-surface-container-lowest font-mono text-body-md tabular-nums focus:border-light-primary focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="card-expiry"
                      className="font-label text-label-sm text-light-on-surface-variant"
                    >
                      Expiry (MM / YY)
                    </label>
                    <input
                      id="card-expiry"
                      type="text"
                      maxLength={7}
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="08 / 28"
                      className="h-10 px-gutter-sm rounded border border-light-outline bg-light-surface-container-lowest font-mono text-body-md tabular-nums focus:border-light-primary focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="card-cvv"
                      className="font-label text-label-sm text-light-on-surface-variant"
                    >
                      CVV
                    </label>
                    <input
                      id="card-cvv"
                      type="password"
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="•••"
                      className="h-10 px-gutter-sm rounded border border-light-outline bg-light-surface-container-lowest font-mono text-body-md tabular-nums focus:border-light-primary focus:outline-none"
                    />
                  </div>
                </div>

                <label className="inline-flex items-center gap-gutter-xs text-body-sm text-light-on-surface-variant cursor-pointer">
                  <input
                    type="checkbox"
                    checked={saveCard}
                    onChange={(e) => setSaveCard(e.target.checked)}
                    className="rounded border-light-outline text-light-primary focus:ring-light-primary"
                  />
                  <span>Save card securely (256-bit SSL encrypted)</span>
                </label>
              </div>
            ) : (
              <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                <label
                  htmlFor="wallet-account"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  Mobile Account / IBAN Number
                </label>
                <input
                  id="wallet-account"
                  type="text"
                  value={walletAccount}
                  onChange={(e) => setWalletAccount(e.target.value)}
                  placeholder="0300-1234567 or PK36MEZN..."
                  className="h-10 px-gutter-sm rounded border border-light-outline bg-light-surface-container-lowest text-body-md focus:border-light-primary focus:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span className="font-label text-label-lg">
                Confirm &amp; Pay Directly to Seller
              </span>
            </button>
          </form>
        ) : (
          <div className="rounded bg-light-surface-variant p-gutter-md flex flex-col items-center text-center gap-gutter-sm">
            <MaterialIcon name="check_circle" className="text-[36px] text-light-primary" />
            <h4 className="font-headline text-title-lg text-light-primary">
              Payment Sent Directly to Seller!
            </h4>
            <p className="font-body text-body-md text-light-on-surface">
              {formatPKR(completedOrder.itemPrice)} sent directly to {completedOrder.sellerName}{' '}
              via {completedOrder.paymentMethod}. Web tax (0.001%):{' '}
              {formatPKRDecimal(completedOrder.webTax)}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-gutter-xs px-gutter-lg py-gutter-xs rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span className="font-label text-label-lg">Done</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
