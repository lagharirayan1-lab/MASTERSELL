export type ListingCategory = 'mobiles' | 'vehicles' | 'property';

export type CityFilter = 'all' | 'Lahore' | 'Karachi' | 'Islamabad' | 'Rawalpindi';

export type CategoryFilter = 'all' | ListingCategory;

export type QuickFilter = 'all' | 'under250k' | 'pta' | 'featured';

export type ViewMode = 'home' | 'buy' | 'detail' | 'sell' | 'dashboard';

export interface Listing {
  id: string;
  title: string;
  price: number;
  category: ListingCategory;
  city: 'Lahore' | 'Karachi' | 'Islamabad' | 'Rawalpindi';
  locationDetail: string;
  specs: string;
  description: string;
  sellerName: string;
  sellerVerified: boolean;
  sellerPhone: string;
  postedAgo: string;
  imageUrl: string;
  badge?: 'Featured' | 'Verified Property' | 'New Ad';
  tags?: string[];
  isUserCreated?: boolean;
  sold?: boolean;
}

export interface PayoutOrder {
  id: string;
  listingId: string;
  listingTitle: string;
  sellerName: string;
  city: string;
  itemPrice: number;
  webTax: number;
  totalPaid: number;
  paymentMethod: string;
  buyerName: string;
  timestamp: string;
}

export interface UserAccount {
  name: string;
  initials: string;
  contact: string;
  city: 'Lahore' | 'Karachi' | 'Islamabad' | 'Rawalpindi';
}
