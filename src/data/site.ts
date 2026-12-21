export interface LoanOption {
  id: string;
  title: string;
  category: 'purchase' | 'government' | 'specialty' | 'refinance';
  categoryLabel: string;
  badge?: string;
  summary: string;
  highlights: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  nmls?: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  image: string;
  imageAlt: string;
  bio: string[];
}

export interface CountyMarket {
  county: string;
  cities: string[];
}

export const SITE = {
  companyName: 'Crossfire Mortgage Group LLC',
  shortName: 'Crossfire Mortgage',
  url: 'https://www.crossfiremortgage.com',
  ogBaseUrl: 'https://www.crossfiremortgage.com',
  tagline: "Let's Make Your Loan Happen",
  pillars: ['Locally Owned', 'Client Focused', 'Lasting Relationships'],
  companyNmls: '2898583',
  location: 'P.O. Box 52, Old Town, Florida 32680',
  serviceArea: 'Serving homebuyers and homeowners across all 67 Florida counties.',
  brokerOwner: {
    name: 'Meaghan Teckenbrock',
    role: 'Broker & Owner',
    nmls: '2269852',
    phoneDisplay: '352-210-1774',
    phoneHref: 'tel:+13522101774',
    email: 'Meaghan@crossfiremortgage.com',
    emailHref: 'mailto:Meaghan@crossfiremortgage.com',
    image: '/images/meaghan-teckenbrock.jpg',
  },
  businessDevelopment: {
    name: 'Bradley Teckenbrock',
    role: 'Business Development',
    phoneDisplay: '352-727-6082',
    phoneHref: 'tel:+13527276082',
    email: 'Bradley@crossfiremortgage.com',
    emailHref: 'mailto:Bradley@crossfiremortgage.com',
    image: '/images/bradley-teckenbrock.jpg',
  },
  social: {
    facebook: 'https://www.facebook.com/crossfiremortgagegroup',
    instagram: 'https://www.instagram.com/crossfiremortgagegroup',
  },
  applyUrl:
    'https://prod.lendingpad.com/crossfire-mortgage-group-llc/da824d1c-f398-41d5-8955-d9e746f05662/pos',
  nmlsConsumerAccessUrl: 'https://www.nmlsconsumeraccess.org/',
  equalHousingDisclosure:
    'Crossfire Mortgage Group is an Equal Housing Opportunity Lender. In accordance with federal law, we do not discriminate based on race, color, religion, national origin, sex, marital status, age (provided the applicant has the legal capacity to enter into a binding contract), receipt of income from a public assistance program, or the good-faith exercise of any right under the Consumer Credit Protection Act. The federal agency responsible for administering compliance with this law is the Federal Trade Commission, Equal Credit Opportunity, Washington, DC 20580.',
} as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'meaghan-teckenbrock',
    name: SITE.brokerOwner.name,
    role: SITE.brokerOwner.role,
    nmls: SITE.brokerOwner.nmls,
    phoneDisplay: SITE.brokerOwner.phoneDisplay,
    phoneHref: SITE.brokerOwner.phoneHref,
    email: SITE.brokerOwner.email,
    emailHref: SITE.brokerOwner.emailHref,
    image: SITE.brokerOwner.image,
    imageAlt: 'Portrait of Meaghan Teckenbrock, Broker & Owner of Crossfire Mortgage Group LLC',
    bio: [
      'Meaghan is a lifelong North Central Florida resident and has been a Mortgage Loan Originator since 2021. She founded Crossfire Mortgage Group with a vision of bringing personalized, honest and community-focused mortgage lending to Florida families.',
      'She specializes in helping first-time homebuyers, veterans, repeat buyers and individuals with unique financing needs. Her passion is finding financing solutions rather than taking a one-size-fits-all approach.',
      'Outside of the mortgage industry, Meaghan enjoys spending time with her husband and two children, coaching youth sports, serving her community and growing in her Christian faith.',
    ],
  },
  {
    id: 'bradley-teckenbrock',
    name: SITE.businessDevelopment.name,
    role: SITE.businessDevelopment.role,
    phoneDisplay: SITE.businessDevelopment.phoneDisplay,
    phoneHref: SITE.businessDevelopment.phoneHref,
    email: SITE.businessDevelopment.email,
    emailHref: SITE.businessDevelopment.emailHref,
    image: SITE.businessDevelopment.image,
    imageAlt: 'Portrait of Bradley Teckenbrock, Business Development at Crossfire Mortgage Group LLC',
    bio: [
      'Bradley brings over a decade of leadership and supervisory experience to Crossfire Mortgage Group. His focus is building meaningful relationships with real estate professionals, local businesses and community members throughout Florida.',
      'As a husband, father, youth sports coach and church youth leader, Bradley understands the importance of family, faith and community. He is passionate about growing a business that serves others and creates lasting relationships.',
    ],
  },
];

export const SERVICE_MARKETS = {
  primaryTitle: "North Central Florida & Florida's Nature Coast",
  primaryCounties: [
    {
      county: 'Dixie County',
      cities: ['Cross City', 'Old Town', 'Horseshoe Beach', 'Suwannee', 'Steinhatchee'],
    },
    {
      county: 'Gilchrist County',
      cities: ['Bell', 'Trenton'],
    },
    {
      county: 'Levy County',
      cities: ['Chiefland', 'Williston', 'Bronson', 'Cedar Key', 'Inglis', 'Yankeetown', 'Morriston'],
    },
    {
      county: 'Alachua County',
      cities: ['Gainesville', 'Newberry', 'High Springs', 'Alachua', 'Archer', 'Hawthorne'],
    },
    {
      county: 'Columbia County',
      cities: ['Lake City', 'Fort White'],
    },
    {
      county: 'Suwannee County',
      cities: ['Live Oak', 'Branford'],
    },
    {
      county: 'Taylor County',
      cities: ['Steinhatchee', 'Perry', 'Keaton Beach'],
    },
    {
      county: 'Marion County',
      cities: ['Ocala', 'Dunnellon', 'Belleview'],
    },
    {
      county: 'Citrus County',
      cities: ['Crystal River', 'Inverness', 'Homosassa', 'Beverly Hills'],
    },
    {
      county: 'Lafayette County',
      cities: ['Mayo'],
    },
  ] as CountyMarket[],
  secondaryMarket:
    'Statewide Florida, including Jacksonville, Tampa, Orlando, Lakeland, Tallahassee, St. Augustine, Daytona Beach and surrounding communities.',
  serviceArea: 'All 67 Florida counties.',
  geographicFocus: [
    'North Central Florida',
    "Florida's Nature Coast",
    "Florida's Gulf Coast",
    'Rural Florida communities',
    'Coastal and waterfront communities',
  ],
} as const;

export const NAV_LINKS = [
  { label: 'Loan Options', href: '/loan-options' },
  { label: 'Calculator', href: '/#calculator' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'Disclaimers', href: '/disclaimers' },
  { label: 'About Us', href: '/about' },
] as const;

export const LOAN_OPTIONS: LoanOption[] = [
  {
    id: 'unique-property-financing',
    title: 'Unique Property Financing',
    category: 'specialty',
    categoryLabel: 'Specialty Financing',
    badge: 'Rural & Waterfront',
    summary:
      'Specialized financing for non-traditional Florida properties—from barndominiums and homesteads with acreage to riverfront and Gulf-front homes.',
    highlights: [
      'Barndominiums & custom homes',
      'Riverfront, oceanfront, Gulf-front, and waterfront homes',
      'Homes with acreage, residential farms, and homesteads',
      'Rural residential, multi-generational, and 2–4 unit properties',
    ],
  },
  {
    id: 'down-payment-assistance',
    title: 'Down Payment Assistance Programs',
    category: 'purchase',
    categoryLabel: 'Home Purchase',
    badge: 'Popular in Florida',
    summary:
      'Bridge the gap to homeownership with Florida down payment and closing cost assistance options for both first-time and repeat buyers.',
    highlights: [
      'First-time & repeat homebuyer assistance programs',
      'SHIP assistance programs & Florida Hometown Heroes program',
      'Down payment grants & forgivable assistance programs',
      'Closing cost assistance paired with eligible mortgages',
    ],
  },
  {
    id: 'manufactured-home-financing',
    title: 'Manufactured Home Financing, including Single-Wides',
    category: 'specialty',
    categoryLabel: 'Specialty Financing',
    badge: 'Single-Wide Eligible',
    summary:
      'Dedicated financing solutions for new, existing, and previously relocated manufactured and modular homes—including single-wide and land packages.',
    highlights: [
      'Single-wide, double-wide, and modular homes',
      'Previously relocated and second-set manufactured homes',
      'New and existing manufactured homes',
      'Manufactured home and land financing packages',
    ],
  },
  {
    id: 'fha-loans',
    title: 'FHA Home Loans',
    category: 'government',
    categoryLabel: 'Government-Backed',
    summary:
      'Flexible government-insured financing designed to make homeownership accessible with 3.5% down payment options and forgiving credit guidelines.',
    highlights: [
      '3.5% down payment financing for first-time and repeat buyers',
      'Flexible credit qualification guidelines',
      'Manual underwriting options available',
      'Non-occupying co-borrowers permitted',
    ],
  },
  {
    id: 'va-loans',
    title: 'VA Home Loans',
    category: 'government',
    categoryLabel: 'Government-Backed',
    badge: 'For Veterans & Military',
    summary:
      'Earned zero-down home financing benefits for eligible active-duty military, veterans, and surviving spouses, plus VA cash-out and IRRRL refinancing.',
    highlights: [
      'Zero down payment financing with no monthly PMI',
      'Veterans, active-duty military, and eligible surviving spouses',
      'VA cash-out refinancing options',
      'VA streamline refinancing (IRRRL)',
    ],
  },
  {
    id: 'usda-loans',
    title: 'USDA Home Loans',
    category: 'government',
    categoryLabel: 'Government-Backed',
    badge: '0% Down Rural FL',
    summary:
      'Zero down payment financing for eligible rural and suburban communities across North Central Florida and statewide—including eligible manufactured homes.',
    highlights: [
      'Zero down payment financing (100% LTV)',
      'Rural residential properties across eligible Florida areas',
      'Eligible manufactured homes supported',
      'Competitive fixed-rate government-backed terms',
    ],
  },
  {
    id: 'conventional-loans',
    title: 'Conventional Home Loans',
    category: 'purchase',
    categoryLabel: 'Home Purchase',
    summary:
      'Versatile traditional conventional mortgages—including 3% down payment programs—for primary residences, vacation homes, and investment properties.',
    highlights: [
      'Traditional conventional mortgages & 3% down programs',
      'Primary residences, second homes, and vacation homes',
      'Investment property financing options',
      'Gift of equity purchases supported',
    ],
  },
  {
    id: 'construction-financing',
    title: 'Construction Financing',
    category: 'refinance',
    categoryLabel: 'Refinance & Build',
    summary:
      'Build from the ground up with one-time close construction-to-permanent loans for custom homes, barndominiums, and manufactured home installations.',
    highlights: [
      'One-time close construction & construction-to-permanent loans',
      'Custom-built homes from land to completion',
      'Barndominium construction financing',
      'Manufactured home construction and installation',
    ],
  },
  {
    id: 'refinancing',
    title: 'Refinancing',
    category: 'refinance',
    categoryLabel: 'Refinance & Build',
    summary:
      'Improve your monthly payment, consolidate debt, or access home equity with rate-and-term, cash-out, FHA streamline, and VA streamline refinancing.',
    highlights: [
      'Cash-out refinancing & home equity access',
      'Rate-and-term refinancing & debt consolidation',
      'FHA streamline refinancing',
      'VA streamline refinancing (IRRRL)',
    ],
  },
  {
    id: 'investment-dscr',
    title: 'Investment Property Financing & DSCR Loans',
    category: 'specialty',
    categoryLabel: 'Specialty Financing',
    summary:
      'Grow your Florida portfolio with DSCR loans, long-term and short-term vacation rental financing, multi-unit residential loans, and conventional investor options.',
    highlights: [
      'DSCR loans qualified on property cash flow',
      'Long-term rental & short-term vacation rental financing',
      'Multi-unit residential properties',
      'Conventional investment property loans',
    ],
  },
  {
    id: 'bank-statement-non-qm',
    title: 'Self-Employed & Non-QM Financing',
    category: 'specialty',
    categoryLabel: 'Specialty Financing',
    summary:
      'Alternative documentation mortgage options crafted for business owners, independent contractors, and unique income profiles outside agency boxes.',
    highlights: [
      'Personal or business bank statement loans',
      'Profit and loss (P&L) statement programs',
      'Asset-based income qualification & alternative documentation',
      'Tailored for business owners and independent contractors',
    ],
  },
  {
    id: 'jumbo-home-loans',
    title: 'Jumbo Home Loans',
    category: 'purchase',
    categoryLabel: 'Home Purchase',
    summary:
      'Competitive financing solutions for luxury residences and high-value Florida properties requiring loan amounts above conforming limits.',
    highlights: [
      'Luxury home financing across coastal and inland Florida',
      'High-value residential properties & estates',
      'Loans exceeding standard conforming loan limits',
      'Wholesale lender comparisons for competitive jumbo terms',
    ],
  },
];

export const ADDITIONAL_MORTGAGE_SERVICES: string[] = [
  'Mortgage preapprovals',
  'First-time homebuyer guidance',
  'Mortgage rate and lender comparisons',
  'Gift fund and gift of equity financing',
  'Seller concession strategies',
  'Interest rate buydown options',
  'Personalized mortgage consultations',
  'Homeownership and mortgage education',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What areas of Florida does Crossfire Mortgage Group serve?',
    answer:
      'Crossfire Mortgage Group LLC (Company NMLS #2898583) is based in Old Town, Florida (P.O. Box 52, Old Town, FL 32680) with primary roots across North Central Florida and Florida’s Nature Coast—including Dixie, Gilchrist, Levy, Alachua, Columbia, Suwannee, Taylor, Marion, Citrus, and Lafayette counties—and is licensed to serve all 67 Florida counties statewide, including Jacksonville, Tampa, Orlando, Lakeland, Tallahassee, St. Augustine, and Daytona Beach.',
  },
  {
    question: 'Can you finance single-wide and double-wide manufactured homes in Florida?',
    answer:
      'Yes. Unlike many retail banks that turn away manufactured homes, Crossfire Mortgage Group specializes in manufactured home financing—including single-wide, double-wide, modular, new, existing, previously relocated/second-set manufactured homes, and land-plus-home packages across FHA, VA, USDA, and Conventional pathways.',
  },
  {
    question: 'Do you finance barndominiums, acreage, farms, and waterfront properties?',
    answer:
      'Yes. We offer unique property financing for barndominiums (purchase and one-time close construction), custom homes, riverfront, oceanfront and Gulf-front properties, waterfront homes, homes with acreage, residential farms and homesteads, rural residential properties, multi-generational homes, and two-to-four-unit residences.',
  },
  {
    question: 'Do homes in Dixie, Gilchrist, Levy, and rural North Central Florida qualify for 0%-down USDA loans?',
    answer:
      'Most of Dixie, Gilchrist, and Levy counties—as well as large rural and suburban areas across Columbia, Suwannee, Taylor, Lafayette, Alachua, Marion, and Citrus counties—fall inside USDA-eligible map boundaries. Eligible primary-residence buyers who meet household income guidelines can qualify for up to 100% financing with zero down payment, including on eligible manufactured homes.',
  },
  {
    question: 'How does Florida down payment assistance work?',
    answer:
      'Florida down payment assistance (DPA) programs—including Florida Hometown Heroes, county SHIP assistance programs, down payment grants, forgivable assistance programs, and closing cost assistance—can help first-time and eligible repeat homebuyers reduce upfront cash needed at closing when paired with qualifying mortgages.',
  },
  {
    question: 'How do I get pre-qualified with Crossfire Mortgage Group?',
    answer:
      'You can start your secure online pre-qualification in minutes through our LendingPad portal, send a message through our Contact page, or call Broker & Owner Meaghan Teckenbrock (NMLS #2269852) directly at 352-210-1774. For real estate professional or local business partnerships, contact Bradley Teckenbrock (Business Development) at 352-727-6082.',
  },
];
