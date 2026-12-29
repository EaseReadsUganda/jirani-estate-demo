export const BUSINESS = {
  shortName: 'Jirani Estate',
  legalName: 'Jirani Estate & Construction Company Ltd',
  location: 'Kinyerezi, Dar es Salaam, Tanzania',
  email: 'jiraniestate@gmail.com',
  mailto: 'mailto:jiraniestate@gmail.com',
  instagramHandle: '@jirani_estate_company',
  instagramUrl: 'https://instagram.com/jirani_estate_company',
  demoCredit: 'Demo concept by Logicstac Studio',
} as const;

export interface Listing {
  id: string;
  title: string;
  badge: 'Real example' | 'Illustrative listing';
  isRealExample: boolean;
  location: 'Kinyerezi, Dar es Salaam' | 'Near Kwala Dry Port' | 'Dar es Salaam';
  category: 'Residential Plot' | '10-Acre Parcel' | 'Home & Residential' | 'Architecture & Build';
  budgetTier: 'from-16-5m' | 'up-to-500m' | 'on-request';
  priceDisplay: string;
  summaryMeta: string[];
  description: string;
  details: string;
  relatedServices: string[];
  image: string;
  imagePosition?: string;
  highlightAction?: boolean;
  mailtoSubject: string;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  service: string;
  headline: string;
  description: string;
}

export interface ServiceItem {
  number: string;
  name: string;
  summary: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_havenly_estate_1798560736987.jpg';
export const HELPING_IMAGE = '/src/assets/images/home_maple_grove_1798560740295.jpg';
export const PROCESS_BG_IMAGE = '/src/assets/images/home_briarwood_sanctuary_1798560741768.jpg';

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Real estate',
    summary: 'Plots, parcels, and residential opportunities across Dar es Salaam.',
  },
  {
    number: '02',
    name: 'Land paperwork',
    summary: 'Clear documentation guidance and ownership paperwork handling.',
  },
  {
    number: '03',
    name: 'Architecture',
    summary: 'Residential and site-ready architectural design tailored to your plot.',
  },
  {
    number: '04',
    name: 'Survey',
    summary: 'Boundary checks and land survey support before you build or buy.',
  },
  {
    number: '05',
    name: 'Property management',
    summary: 'Ongoing care and oversight for residential and investment properties.',
  },
];

export const FACTUAL_STATS = [
  { value: '23K', showPlus: false, label: 'Instagram Followers' },
  { value: '2,400', showPlus: true, label: 'Instagram Posts' },
  { value: '5', showPlus: false, label: 'Core Services' },
] as const;

export const LISTINGS: Listing[] = [
  {
    id: 'plots-from-16-5m',
    title: 'Plots in Dar es Salaam',
    badge: 'Real example',
    isRealExample: true,
    location: 'Dar es Salaam',
    category: 'Residential Plot',
    budgetTier: 'from-16-5m',
    priceDisplay: 'From TSh 16.5M',
    summaryMeta: ['Dar es Salaam', 'Residential Plot', 'Real example'],
    description:
      'Real price example for land plots available through Jirani Estate, supported by land paperwork and survey services.',
    details:
      'Explore available residential plots starting from TSh 16.5M. Contact Jirani Estate & Construction Company Ltd in Kinyerezi, Dar es Salaam for current plot availability, site visits, land paperwork, and boundary survey support.',
    relatedServices: ['Real estate', 'Land paperwork', 'Survey'],
    image: '/src/assets/images/home_parkview_heights_1798560738310.jpg',
    imagePosition: 'object-center',
    mailtoSubject: 'Enquiry: Plots from TSh 16.5M — Jirani Estate',
  },
  {
    id: 'kwala-dry-port-10-acre',
    title: '10-Acre Parcel near Kwala Dry Port',
    badge: 'Real example',
    isRealExample: true,
    location: 'Near Kwala Dry Port',
    category: '10-Acre Parcel',
    budgetTier: 'up-to-500m',
    priceDisplay: 'TSh 500M',
    summaryMeta: ['Near Kwala Dry Port', '10 Acres', 'Real example'],
    description:
      'Real price example: a 10-acre parcel near Kwala Dry Port suited for large-scale development or long-term land investment.',
    details:
      'A 10-acre parcel positioned near Kwala Dry Port priced at TSh 500M. Reach out directly to Jirani Estate & Construction Company Ltd for parcel documentation, survey coordination, and site inspection details.',
    relatedServices: ['Real estate', 'Land paperwork', 'Survey'],
    image: '/src/assets/images/home_oakwood_retreat_1798560738950.jpg',
    imagePosition: 'object-center',
    highlightAction: true,
    mailtoSubject: 'Enquiry: 10-Acre Parcel near Kwala Dry Port (TSh 500M)',
  },
  {
    id: 'kinyerezi-plot-illustrative',
    title: 'Kinyerezi Residential Plot',
    badge: 'Illustrative listing',
    isRealExample: false,
    location: 'Kinyerezi, Dar es Salaam',
    category: 'Residential Plot',
    budgetTier: 'on-request',
    priceDisplay: 'Price on request',
    summaryMeta: ['Kinyerezi, Dar es Salaam', 'Residential Plot', 'Illustrative'],
    description:
      'Illustrative listing showing plot acquisition in Kinyerezi paired with boundary survey and land paperwork assistance.',
    details:
      'This is an illustrative listing to show how Jirani Estate presents residential plots in Kinyerezi, Dar es Salaam. Email jiraniestate@gmail.com for current verified plot availability and pricing.',
    relatedServices: ['Real estate', 'Survey', 'Land paperwork'],
    image: '/src/assets/images/home_maple_grove_1798560740295.jpg',
    imagePosition: 'object-[72%_50%]',
    mailtoSubject: 'Enquiry: Current Plots in Kinyerezi, Dar es Salaam',
  },
  {
    id: 'dar-architecture-build-illustrative',
    title: 'Custom Home & Architecture',
    badge: 'Illustrative listing',
    isRealExample: false,
    location: 'Dar es Salaam',
    category: 'Architecture & Build',
    budgetTier: 'on-request',
    priceDisplay: 'Price on request',
    summaryMeta: ['Dar es Salaam', 'Architecture & Build', 'Illustrative'],
    description:
      'Illustrative listing highlighting architectural design and construction support for residential plots across Dar es Salaam.',
    details:
      'This is an illustrative listing showcasing architectural planning and residential build services from Jirani Estate & Construction Company Ltd. Contact us by email to discuss your plot and design brief.',
    relatedServices: ['Architecture', 'Survey', 'Real estate'],
    image: '/src/assets/images/home_whispering_pines_1798560740874.jpg',
    imagePosition: 'object-center',
    mailtoSubject: 'Enquiry: Architecture & Construction in Dar es Salaam',
  },
  {
    id: 'kinyerezi-residence-illustrative',
    title: 'Kinyerezi Family Home',
    badge: 'Illustrative listing',
    isRealExample: false,
    location: 'Kinyerezi, Dar es Salaam',
    category: 'Home & Residential',
    budgetTier: 'on-request',
    priceDisplay: 'Price on request',
    summaryMeta: ['Kinyerezi, Dar es Salaam', 'Home & Residential', 'Illustrative'],
    description:
      'Illustrative listing representing family homes and residential properties served from our Kinyerezi, Dar es Salaam office.',
    details:
      'This is an illustrative listing representing residential home options in Kinyerezi, Dar es Salaam. Contact Jirani Estate & Construction Company Ltd for current available homes and pricing.',
    relatedServices: ['Real estate', 'Property management'],
    image: '/src/assets/images/hero_havenly_estate_1798560736987.jpg',
    imagePosition: 'object-[58%_40%]',
    mailtoSubject: 'Enquiry: Residential Homes in Kinyerezi, Dar es Salaam',
  },
  {
    id: 'dar-managed-property-illustrative',
    title: 'Managed Residential Property',
    badge: 'Illustrative listing',
    isRealExample: false,
    location: 'Dar es Salaam',
    category: 'Home & Residential',
    budgetTier: 'on-request',
    priceDisplay: 'Price on request',
    summaryMeta: ['Dar es Salaam', 'Property Management', 'Illustrative'],
    description:
      'Illustrative listing showing turnkey property management and residential oversight across Dar es Salaam.',
    details:
      'This is an illustrative listing representing property management services provided by Jirani Estate & Construction Company Ltd. Email us to discuss management for your Dar es Salaam property.',
    relatedServices: ['Property management', 'Real estate'],
    image: '/src/assets/images/home_briarwood_sanctuary_1798560741768.jpg',
    imagePosition: 'object-center',
    mailtoSubject: 'Enquiry: Property Management in Dar es Salaam',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'land-paperwork',
    stepNumber: '01',
    service: 'Land paperwork',
    headline: 'Land Paperwork & Documentation',
    description:
      'We guide buyers and landowners through essential land paperwork, verification checks, and transfer documentation so every transaction in Dar es Salaam moves forward with clarity.',
  },
  {
    id: 'survey',
    stepNumber: '02',
    service: 'Survey',
    headline: 'Land Survey & Boundary Clarity',
    description:
      'Before purchase or construction, our survey service helps confirm parcel dimensions, plot boundaries, and site layout so you know exactly what you are acquiring.',
  },
  {
    id: 'architecture',
    stepNumber: '03',
    service: 'Architecture',
    headline: 'Architecture & Construction Planning',
    description:
      'Once your plot is secured, our architectural service translates your goals into practical building plans designed for your site in Kinyerezi and across Dar es Salaam.',
  },
  {
    id: 'property-management',
    stepNumber: '04',
    service: 'Property management',
    headline: 'Ongoing Property Management',
    description:
      'For homeowners and investors, we provide ongoing property management to help oversee upkeep, coordination, and long-term care of your real estate asset.',
  },
];

export const LOCATION_OPTIONS = [
  'All Locations',
  'Kinyerezi, Dar es Salaam',
  'Near Kwala Dry Port',
  'Dar es Salaam',
];

export const TYPE_OPTIONS = [
  'All Types',
  'Residential Plot',
  '10-Acre Parcel',
  'Home & Residential',
  'Architecture & Build',
];

export const BUDGET_OPTIONS = [
  { label: 'Any Budget', value: 'all' },
  { label: 'From TSh 16.5M', value: 'from-16-5m' },
  { label: 'Up to TSh 500M', value: 'up-to-500m' },
  { label: 'Price on request', value: 'on-request' },
];
