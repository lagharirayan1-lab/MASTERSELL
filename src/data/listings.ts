import type { Listing } from '../types/marketplace';

export const IMAGE_URLS = {
  iphone15:
    'https://lh3.googleusercontent.com/aida/ALJJyrDfrQ33yW_G6yrzF-_5KnVO2iKKfwhZBzp6MySeuHwnkZCueUxqrAikIjwlQ9KKViWJe8n6DES42SFXKTbz95oxNKL_sL4dNxXgyTdfTs3d1_DZEiyrNTXML9if0OyyS_h3SWp5BUGQeU8N8jlGWhJ3mH73CxFqm9mMukqYdM841BOg_X_gYQfpl3d1PNTbvpOygoDrQkgO9ng3tgc-ndfo-UuGf-TuWBwLhAxnJuzMtPdKeKR6',
  samsungS24:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbyqfjEEKsirtGkabXv92meQ-ve_IbD0ytbbnhcUCBZu-fVWwKrrdYgs74tY-IKHWhumRZwC9sk_YzMS-Fd9GgC3kdxb1mSW7H99pyBnvOkf5A-RX330mTCWJnxSEglrAj9VlhBeYsVreSGMbjIUlKGX-es6Mp2JwgyHfb9aPO5ior_33UpRPnLttE6XxsN_Rv2uUsKXsztObjaFMN4qBxTQ5IEraGc8CHwHAz9rbLJv__EaeTkMXklz8',
  pixel8:
    'https://lh3.googleusercontent.com/aida/ALJJyrAyOePaWsMa1d9JJNSdc3l404CsBUHiAfHIORwvIpZeA016Upxm6u9ikXcVeKjAN3a2klBCcwqI4btCepGVG-uiGsmH-Z0XAAcjlhKNCb_BiRL1sUQD8zh4Oghx7DgwXNkyKxmCAZEZjxb15iMNUxAczWaAO0e6q0P81WsRo4dNXfura-8MY5pKhJpLF5G6D4XPH7qrBa5Bm3UC7S2IHBUJ18OaT2V2Lgrt7kXNg2fekM_Fmg',
  macbookPro:
    'https://lh3.googleusercontent.com/aida/ALJJyrAyor6TVD7IC8PwOaCYs7icPaSytMxvBSMkTbNlnkfBesEl3HpvMFn3kc3FPU-HVpQh2iDwp4M5sFapgqw4Fll9im9KCY4v5IX2v4kyPRcq7K-VBkaAfom7BOtZ6rmk6_94WkIms7q0qGsTN7Fd49L-61yISyXOrJHJ2TbhIz51bJz-v_AgzTSPB_vvc3ZzxbXtAyEe1fenObXCb6sXm2FEMIwrSOlySyA605W7NYLVPz9IMg',
  hondaCivic:
    'https://lh3.googleusercontent.com/aida/ALJJyrDLeX3YnKazy6hMOv8IBW6MZuvlwBl1VP3DCTZEgeBMyydFX7v0ypWUGDZqZksW_oh7jp2YX3G2jp0QHSRrcMawr0mAZS2ykO9H1-0nbrYWc1F1-CyIIHiaGXOmOoEXQqm6zdFhM2L9-KmVxu_Gh3bF_rrCE1_iS3SMUhLtDOsFj9xRe7XmScuKgqPsBoAVyiWli5QoT2aobTzwqgtd6qd8C4EJ08jgGgs1z86oIcbMtgswBOY',
  toyotaCorolla:
    'https://lh3.googleusercontent.com/aida/ALJJyrAh9c-XJ6OVRoVitdM79e3YzZGNtiVXQTQ83fBegATjQ3v1jKMS2r8YnYFBjwZXNGmOLVSJCmEyJqbahOM3ak-Xg5z8KR6MaAbW9UFvywYLqQo8Rwb84b1zAgPvZ_hshTXME2Ec_CwQCNE4upBTN8UFjisBnfxdEAJ0oOoZybfvDpfhzNaMaUGjd2XlAeAMcxHHw6Hdh2zNuEVAi9C3y2KFW7A9wONbxjq4LwYfbbfkkiLkw1bwES4',
  suzukiAlto:
    'https://lh3.googleusercontent.com/aida/ALJJyrB_pOCyArCL6XMiK7wSvj2zcOST46GZDBKmWkl9nSBGzw3JIVGyLCVhXcN-koVYES-VZpqIQLYHCwmJl-LUoeZM1XL2ciSp8NCrowg546wfjUT2qLYxwWpqPhnct-atYVcWV1skasqQJmUx0LBvCDP1x07BHGnSr6wY0SqwUWSPhpuNXcq2a8p4_TQYG0oCSv1UYGI4S3Sw8wsjHXECi_yZji3WccGW7H0Y2RORcgSb0iyenw',
  hondaBike:
    'https://lh3.googleusercontent.com/aida/ALJJyrBuF4EqzhhUwRtAoCkEFjCTOAX2Y_pxphAKKh6scghO44z6HLF8T4b2tfP_ocw22weA4CjmTF5ZG3Aujy_UUYnFHNOdNLclU4iBk8AI2NU7wF6TMPAAl8oeUVy08rFZ3LTuW3xMdsuuojSXJrhOSqSQLOX2CZUNYomN7aDvNqwWsRXN8fOz6jx14FkjGh3cdBL9npGUCfc1iNVQ42l_vOnVNmP2AFS-to5zuZNsxgzC4UghAqBvehfT_Q',
  dhaHouse:
    'https://lh3.googleusercontent.com/aida/ALJJyrChwWtDWg_m5Jk1wI7tXW0F9wuZWw_Jc1mGla4WqmCuKN8C6L41YkaHjnL9jHnFVqj5rERMS9QOS_QO7NS_jn3p35n3UvHv0wM8qbxQlcGLd_wtRfD5MPjcd9SzNTQCLIx3GXDwBpNFIXyAScQhZrFsylaEaMhSiTTRfCilisQK8nLeShVvmcHUFPgbuONUl2X3_-xSJvYRmihy2_VMYS9OHtsGLvLfeURrP8JWEl0tWAss',
};

export const INITIAL_LISTINGS: Listing[] = [
  {
    id: 'iphone-15-pro-max',
    title: 'iPhone 15 Pro Max 256GB PTA Approved',
    price: 285000,
    category: 'mobiles',
    city: 'Lahore',
    locationDetail: 'DHA Phase 6, Lahore',
    specs: '256GB • 98% Battery • Box + Cable',
    description:
      'Official PTA approved iPhone 15 Pro Max 256GB in Natural Titanium. Carefully used with 98% battery health, zero scratches, original box and unused USB-C braided cable included. Face ID, True Tone, and all sensors verified 100% original.',
    sellerName: 'Hamza Tariq',
    sellerVerified: true,
    sellerPhone: '+92 300 4189231',
    postedAgo: '2 hours ago',
    imageUrl: IMAGE_URLS.iphone15,
    badge: 'Featured',
    tags: ['256GB', 'PTA Approved', '98% Battery', 'Box Included'],
  },
  {
    id: 'samsung-s24-ultra',
    title: 'Samsung Galaxy S24 Ultra 512GB Titanium',
    price: 248000,
    category: 'mobiles',
    city: 'Karachi',
    locationDetail: 'Clifton, Karachi',
    specs: '512GB • S-Pen Included • Official PTA',
    description:
      'Samsung Galaxy S24 Ultra 512GB Titanium Gray, dual SIM official PTA approved. Comes with original S-Pen, box, and fast charger. Screen protector installed since day one.',
    sellerName: 'Saad Siddiqui',
    sellerVerified: true,
    sellerPhone: '+92 321 2849102',
    postedAgo: '4 hours ago',
    imageUrl: IMAGE_URLS.samsungS24,
    tags: ['512GB', 'Official PTA', 'S-Pen', 'Titanium'],
  },
  {
    id: 'google-pixel-8-pro',
    title: 'Google Pixel 8 Pro 128GB Official PTA',
    price: 162000,
    category: 'mobiles',
    city: 'Islamabad',
    locationDetail: 'F-10 Markaz, Islamabad',
    specs: '12GB RAM • 120Hz OLED • 10/10',
    description:
      'Google Pixel 8 Pro 128GB in Obsidian Black, Official PTA tax paid. Clean 10/10 condition with original box and official Google silicone case.',
    sellerName: 'Usman Raza',
    sellerVerified: true,
    sellerPhone: '+92 333 5129044',
    postedAgo: '5 hours ago',
    imageUrl: IMAGE_URLS.pixel8,
    tags: ['128GB', 'Official PTA', '12GB RAM', '10/10'],
  },
  {
    id: 'macbook-pro-14-m3',
    title: 'MacBook Pro 14" M3 Chip 16GB / 512GB',
    price: 395000,
    category: 'mobiles',
    city: 'Lahore',
    locationDetail: 'Gulberg III, Lahore',
    specs: 'Apple M3 • Cycle Count 18 • Space Gray',
    description:
      'Apple MacBook Pro 14-inch M3 processor with 16GB unified memory and 512GB SSD. Only 18 battery cycles, 100% battery health, original MagSafe 3 charger and box.',
    sellerName: 'Bilal Ahmed',
    sellerVerified: true,
    sellerPhone: '+92 301 8472910',
    postedAgo: '6 hours ago',
    imageUrl: IMAGE_URLS.macbookPro,
    tags: ['Apple M3', '16GB RAM', '512GB SSD', '18 Cycles'],
  },
  {
    id: 'honda-civic-oriel-2021',
    title: 'Honda Civic Oriel 1.8 i-VTEC 2021',
    price: 4850000,
    category: 'vehicles',
    city: 'Lahore',
    locationDetail: 'Model Town, Lahore',
    specs: '42,000 km • Sunroof • Lahore Reg',
    description:
      'Honda Civic Oriel 1.8 i-VTEC 2021 model in Tafeta White. First owner, 42,000 km driven with complete Honda dealership maintenance record. Bumper to bumper genuine.',
    sellerName: 'Zainab Motors',
    sellerVerified: true,
    sellerPhone: '+92 322 4910283',
    postedAgo: '1 hour ago',
    imageUrl: IMAGE_URLS.hondaCivic,
    badge: 'Featured',
    tags: ['42,000 km', 'Sunroof', 'Lahore Reg', 'First Owner'],
  },
  {
    id: 'toyota-corolla-grande-2022',
    title: 'Toyota Corolla Altis Grande X 2022',
    price: 5420000,
    category: 'vehicles',
    city: 'Islamabad',
    locationDetail: 'G-11 Markaz, Islamabad',
    specs: '28,500 km • CVT Auto • Total Genuine',
    description:
      'Toyota Corolla Altis Grande X 1.8 CVT-i 2022 in Silver Metallic with beige interior. Only 28,500 km driven in Islamabad, total genuine paint, biometric on the spot.',
    sellerName: 'Capital Wheels',
    sellerVerified: true,
    sellerPhone: '+92 345 9201475',
    postedAgo: '3 hours ago',
    imageUrl: IMAGE_URLS.toyotaCorolla,
    tags: ['28,500 km', 'CVT Auto', 'Islamabad Reg', 'Total Genuine'],
  },
  {
    id: 'suzuki-alto-vxr-2023',
    title: 'Suzuki Alto VXR AGS 2023 First Owner',
    price: 2580000,
    category: 'vehicles',
    city: 'Karachi',
    locationDetail: 'Gulshan, Karachi',
    specs: '14,000 km • 660cc • Karachi Reg',
    description:
      'Suzuki Alto VXR AGS Automatic 2023 white color. Just 14,000 km driven, fuel average 20+ km/l in city, chilled AC, ABS brakes, dual airbags.',
    sellerName: 'Faisal Khan',
    sellerVerified: true,
    sellerPhone: '+92 312 2048591',
    postedAgo: '7 hours ago',
    imageUrl: IMAGE_URLS.suzukiAlto,
    tags: ['14,000 km', '660cc AGS', 'Karachi Reg', 'First Owner'],
  },
  {
    id: 'honda-cg-125-2024',
    title: 'Honda CG 125 2024 Model Mint Condition',
    price: 218000,
    category: 'vehicles',
    city: 'Rawalpindi',
    locationDetail: 'Saddar, Rawalpindi',
    specs: '3,200 km • Self Start • Smart Card',
    description:
      'Atlas Honda CG 125 Special Edition 2024 model in Red. 3,200 km driven, Islamabad/Rawalpindi smart card ready, pristine engine and body condition.',
    sellerName: 'Kamran Ali',
    sellerVerified: true,
    sellerPhone: '+92 334 5901823',
    postedAgo: '5 hours ago',
    imageUrl: IMAGE_URLS.hondaBike,
    tags: ['3,200 km', 'Self Start', 'Smart Card', '2024 Model'],
  },
  {
    id: '10-marla-dha-phase-6',
    title: '10 Marla Brand New Designer House in DHA Phase 6',
    price: 42500000,
    category: 'property',
    city: 'Lahore',
    locationDetail: 'DHA Phase 6, Lahore',
    specs: '10 Marla • 5 Bedrooms • Double Kitchen',
    description:
      '5 Bedrooms with attached baths, double kitchen, servant quarter, and spacious 2-car porch near Raya Golf Club. Imported tiles, Grohe sanitary fittings, and solid ash woodwork.',
    sellerName: 'Al-Noor Estates',
    sellerVerified: true,
    sellerPhone: '+92 300 8419200',
    postedAgo: '3 hours ago',
    imageUrl: IMAGE_URLS.dhaHouse,
    badge: 'Verified Property',
    tags: ['10 Marla', '5 Bedrooms', 'DHA Phase 6'],
  },
];

export const CATEGORY_TILES = [
  { label: 'Mobiles', icon: 'smartphone', category: 'mobiles' as const },
  { label: 'Vehicles', icon: 'directions_car', category: 'vehicles' as const },
  { label: 'Property For Sale', icon: 'home', category: 'property' as const },
  { label: 'Property For Rent', icon: 'vpn_key', category: 'property' as const },
  { label: 'Electronics', icon: 'laptop_mac', category: 'mobiles' as const },
  { label: 'Bikes', icon: 'two_wheeler', category: 'vehicles' as const },
  { label: 'Business', icon: 'precision_manufacturing', category: 'all' as const },
  { label: 'Services', icon: 'handyman', category: 'all' as const },
  { label: 'Jobs', icon: 'work', category: 'all' as const },
];

export const POPULAR_LOCATIONS = [
  { label: 'DHA & Gulberg, Lahore', city: 'Lahore' as const, count: '15,007 active ads' },
  { label: 'Clifton & Gulshan, Karachi', city: 'Karachi' as const, count: '11,420 active ads' },
  { label: 'F-10 & G-11, Islamabad', city: 'Islamabad' as const, count: '8,915 active ads' },
  { label: 'Saddar & Bahria, Pindi', city: 'Rawalpindi' as const, count: '6,340 active ads' },
  { label: 'All Pakistan', city: 'all' as const, count: '41,682+ active ads' },
];

export function formatPKR(amount: number): string {
  return 'Rs ' + Math.round(amount).toLocaleString('en-PK');
}

export function formatPKRDecimal(amount: number): string {
  return (
    'Rs ' +
    amount.toLocaleString('en-PK', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export function computeWebTax(price: number): number {
  return Number((price * 0.00001).toFixed(2));
}
