export type PageRoute = '/' | '/services' | '/about' | '/contact';

export const BRAND = {
  name: 'S1 Plumbing Inc.',
  shortName: 'S1 PLUMBING',
  handle: '@s1plumbing',
  instagramUrl: 'https://www.instagram.com/s1plumbing/',
  ownerPostUrl: 'https://www.instagram.com/p/Df0qEdXls31/?img_index=1',
  threadsUrl: 'https://www.threads.com/@s1plumbing',
  region: 'Greater Toronto Area (GTA), Ontario, Canada',
  experienceHeadline: '10+ Years Experience',
  credential: 'Licensed Plumber',
  ownersNames: 'George & Jeff',
  officialBioLines: [
    '+10yrs experienced Licensed plumber.',
    'Residential · Commercial · Kitchen & Bath',
    'Plumbing & Drain · Install & Repair',
    'All over GTA',
  ],
  ownerPostQuote:
    'S1 plumbing. George / Jeff. We are brothers. Team up with 11 years experienced plumber and 11 years experienced renovator — approaching all jobs from different perspectives to give the best solutions and outcomes.',
  threadsBioSummary:
    'George Brown — Building Renovation diploma. 3.5 years Drain layer · 3.5 years service plumbing technician · 4 years sub-contractor service plumber.',
};

export const ASSETS = {
  logoColor: '/assets/images/s1-plumbing/logo/s1plumbing_logo_transparent.png',
  logoWhite: '/assets/images/s1-plumbing/logo/s1plumbing_logo_white.png',
  ownerVanFront: '/assets/images/s1-plumbing/owner/owner_carousel_2_1440.jpg',
  ownerVanTools: '/assets/images/s1-plumbing/owner/owner_carousel_1_1440.jpg',
  ownerVanSmile: '/assets/images/s1-plumbing/owner/owner_carousel_3_1440.jpg',
  projectLeakInvestigation: '/assets/images/s1-plumbing/actual-projects/DgIzP2-v317_clean.jpg',
  projectGtaFeature: '/assets/images/s1-plumbing/actual-projects/Df_ETHzOor7_clean.jpg',
  supportingKitchen: '/assets/images/s1-plumbing/supporting-visuals/kitchen_plumbing.jpg',
  supportingBathroom: '/assets/images/s1-plumbing/supporting-visuals/bathroom_plumbing.jpg',
  supportingCommercial: '/assets/images/s1-plumbing/supporting-visuals/commercial_plumbing.jpg',
  supportingPipework: '/assets/images/s1-plumbing/supporting-visuals/pipework_drains.jpg',
};

export interface ServiceDetail {
  id: string;
  index: string;
  title: string;
  categoryLabel: string;
  summary: string;
  scopePoints: string[];
  image: string;
  imageAlt: string;
  isAuthenticWork: boolean;
  visualCaption: string;
}

export const CONFIRMED_SERVICES: ServiceDetail[] = [
  {
    id: 'residential',
    index: '01',
    title: 'Residential Plumbing',
    categoryLabel: 'Homes across the Greater Toronto Area',
    summary:
      'Direct, owner-led residential plumbing backed by over 10 years of licensed field experience and renovation perspective across the GTA.',
    scopePoints: [
      'Residential plumbing installations',
      'Household plumbing repairs',
      'Kitchen and bathroom plumbing connections',
      'Floor-to-floor leak investigation',
    ],
    image: ASSETS.ownerVanTools,
    imageAlt: 'George and Jeff of S1 Plumbing Inc. standing inside their stocked service van',
    isAuthenticWork: true,
    visualCaption: 'Authentic S1 Plumbing Inc. — George & Jeff equipped for residential service across the GTA',
  },
  {
    id: 'commercial',
    index: '02',
    title: 'Commercial Plumbing',
    categoryLabel: 'Commercial Properties in the GTA',
    summary:
      'Reliable commercial plumbing installation and repair work delivered with organized staging, clean execution, and licensed precision.',
    scopePoints: [
      'Commercial plumbing installations',
      'Commercial plumbing repairs',
      'Commercial washroom fixture installations',
      'Commercial drain installation and repair',
    ],
    image: ASSETS.supportingCommercial,
    imageAlt: 'Modern commercial washroom interior with wall-hung fixtures and trough sink',
    isAuthenticWork: false,
    visualCaption: 'Illustrative Service Environment — Commercial washroom fixture & piping configuration',
  },
  {
    id: 'kitchen-bath',
    index: '03',
    title: 'Kitchen & Bathroom Plumbing',
    categoryLabel: 'Confirmed Specialty Category',
    summary:
      'Focused plumbing installations and repairs for residential and commercial kitchens and bathrooms — pairing licensed plumbing expertise with building renovation insight.',
    scopePoints: [
      'Kitchen sink, faucet, and supply line plumbing',
      'Bathroom shower, tub, vanity, and fixture plumbing',
      'Rough-in and finish fixture connections',
      'Kitchen and bathroom drain installation and repair',
    ],
    image: ASSETS.supportingKitchen,
    imageAlt: 'Modern residential kitchen sink and brushed stainless gooseneck faucet',
    isAuthenticWork: false,
    visualCaption: 'Illustrative Service Environment — Contemporary kitchen sink and faucet plumbing',
  },
  {
    id: 'install-repair',
    index: '04',
    title: 'Plumbing Installations & Repairs',
    categoryLabel: 'Install & Repair',
    summary:
      'From systematic floor-to-floor leak investigations to clean new fixture and supply installations, every job is handled directly by George & Jeff.',
    scopePoints: [
      'New plumbing fixture and supply installations',
      'Floor-to-floor leak investigation and targeted repair',
      'Sub-contractor & renovation plumbing collaboration',
      'Residential and commercial service repairs',
    ],
    image: ASSETS.projectLeakInvestigation,
    imageAlt: 'S1 Plumbing technician conducting a ceiling floor-to-floor leak investigation',
    isAuthenticWork: true,
    visualCaption: 'Authentic S1 Plumbing Inc. (@s1plumbing) — Floor-to-floor leak investigation in progress',
  },
  {
    id: 'drains',
    index: '05',
    title: 'Drain Installations & Repairs',
    categoryLabel: 'Plumbing & Drain',
    summary:
      'Rooted in 3.5 years of dedicated drain-layer experience alongside 7.5 years of service plumbing, delivering clean, dependable drain line installations and repairs.',
    scopePoints: [
      'Drain line installations',
      'Drain line repairs',
      'Kitchen and bathroom drain connections',
      'Residential and commercial drain service',
    ],
    image: ASSETS.supportingPipework,
    imageAlt: 'Copper supply lines, manifold valves, and clean ABS drain rough-in pipework',
    isAuthenticWork: false,
    visualCaption: 'Illustrative Service Environment — Supply manifold and ABS drain pipework craftsmanship',
  },
];

export interface AuthenticGalleryItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  sourceLabel: string;
  description: string;
  aspectClass: string;
  objectPosition?: string;
}

export const AUTHENTIC_GALLERY: AuthenticGalleryItem[] = [
  {
    id: 'van-front',
    image: ASSETS.ownerVanFront,
    alt: 'George and Jeff of S1 Plumbing Inc. standing in front of their branded S1 Plumbing service van',
    title: 'George & Jeff — S1 Plumbing Inc.',
    sourceLabel: 'Official Instagram · @s1plumbing',
    description:
      'Brothers partnering across plumbing and renovation — bringing 11 years of licensed plumbing experience and 11 years of renovation perspective to GTA jobs.',
    aspectClass: 'aspect-square',
    objectPosition: 'center 25%',
  },
  {
    id: 'van-tools',
    image: ASSETS.ownerVanTools,
    alt: 'George and Jeff inside their organized Milwaukee Packout plumbing service van',
    title: 'Organized Field Readiness',
    sourceLabel: 'Official Instagram · @s1plumbing',
    description:
      'Inside the S1 Plumbing service vehicle — stocked and structured for residential, commercial, kitchen, bathroom, and drain work.',
    aspectClass: 'aspect-square',
    objectPosition: 'center 25%',
  },
  {
    id: 'leak-work',
    image: ASSETS.projectLeakInvestigation,
    alt: 'S1 Plumbing Inc. team member performing a floor-to-floor leak investigation on site',
    title: 'Floor-to-Floor Leak Investigation',
    sourceLabel: 'Official Instagram · @s1plumbing',
    description:
      'On-site leak investigation diagnosing ceiling and floor-to-floor plumbing issues carefully before repair.',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center center',
  },
  {
    id: 'van-candid',
    image: ASSETS.ownerVanSmile,
    alt: 'George and Jeff smiling beside the S1 Plumbing Inc. van',
    title: 'Personal Service, Built on Trust',
    sourceLabel: 'Official Instagram · @s1plumbing',
    description:
      'Direct communication and accountable workmanship — the two brothers behind S1 Plumbing Inc. serving clients across the Greater Toronto Area.',
    aspectClass: 'aspect-square',
    objectPosition: 'center 20%',
  },
  {
    id: 'gta-artwork',
    image: ASSETS.projectGtaFeature,
    alt: 'S1 Plumbing Inc. Great Toronto Area showcase featuring George, Jeff, and the S1 Plumbing van',
    title: 'Serving All Over the Greater Toronto Area',
    sourceLabel: 'Official Instagram · @s1plumbing',
    description:
      'Rooted in the Greater Toronto Area with residential, commercial, kitchen, bath, and drain services.',
    aspectClass: 'aspect-[4/5]',
    objectPosition: 'center 30%',
  },
];
