export interface LoanOption {
  id: string;
  title: string;
  category: 'purchase' | 'government' | 'specialty' | 'refinance';
  categoryLabel: string;
  badge?: string;
  summary: string;
  highlights: string[];
}

export const SITE = {
  companyName: 'Crossfire Mortgage Group LLC',
  shortName: 'Crossfire Mortgage',
  url: 'https://www.crossfiremortgage.com',
  tagline: "Let's Make Your Loan Happen",
  pillars: ['Locally Owned', 'Client Focused', 'Lasting Relationships'],
  companyNmls: '2898583',
  serviceArea: 'Serving homebuyers and homeowners throughout Florida.',
  brokerOwner: {
    name: 'Meaghan Teckenbrock',
    role: 'Broker | Owner',
    nmls: '2269852',
    phoneDisplay: '352-210-1774',
    phoneHref: 'tel:+13522101774',
    email: 'Meaghan@crossfiremortgage.com',
    emailHref: 'mailto:Meaghan@crossfiremortgage.com',
  },
  applyUrl:
    'https://prod.lendingpad.com/crossfire-mortgage-group-llc/da824d1c-f398-41d5-8955-d9e746f05662/pos',
  nmlsConsumerAccessUrl: 'https://www.nmlsconsumeraccess.org/',
  equalHousingDisclosure:
    'Crossfire Mortgage Group is an Equal Housing Opportunity Lender. In accordance with federal law, we do not discriminate based on race, color, religion, national origin, sex, marital status, age (provided the applicant has the legal capacity to enter into a binding contract), receipt of income from a public assistance program, or the good-faith exercise of any right under the Consumer Credit Protection Act. The federal agency responsible for administering compliance with this law is the Federal Trade Commission, Equal Credit Opportunity, Washington, DC 20580.',
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '/' },
  { label: 'Loan Options', href: '/loan-options' },
  { label: 'Calculator', href: '/#calculator' },
  { label: 'Contact', href: '/contact' },
  { label: 'Disclaimers', href: '/disclaimers' },
] as const;

export const LOAN_OPTIONS: LoanOption[] = [
  {
    id: 'down-payment-assistance',
    title: 'Down Payment Assistance Programs',
    category: 'purchase',
    categoryLabel: 'Home Purchase',
    badge: 'Popular in Florida',
    summary:
      'Bridge the gap to homeownership with Florida down payment and closing cost assistance options paired with eligible mortgage programs.',
    highlights: [
      'Reduce upfront cash needed at closing',
      'Options available across Florida communities',
      'Guided eligibility review from application to closing',
    ],
  },
  {
    id: 'manufactured-home-financing',
    title: 'Manufactured Home Financing, including Single-Wides',
    category: 'specialty',
    categoryLabel: 'Specialty Financing',
    badge: 'Single-Wide Eligible',
    summary:
      'Dedicated financing solutions for manufactured homes—including single-wide and double-wide properties—where many traditional banks say no.',
    highlights: [
      'Single-wide and multi-section manufactured home options',
      'FHA, VA, USDA, and Conventional pathways where eligible',
      'Experienced guidance through titling and appraisal steps',
    ],
  },
  {
    id: 'fha-loans',
    title: 'FHA Loans',
    category: 'government',
    categoryLabel: 'Government-Backed',
    summary:
      'Flexible government-insured financing designed to make homeownership accessible with lower down payment requirements and forgiving credit guidelines.',
    highlights: [
      'Low down payment options for qualified buyers',
      'Flexible credit score and debt-to-income criteria',
      'Ideal for first-time and repeat Florida homebuyers',
    ],
  },
  {
    id: 'va-loans',
    title: 'VA Loans',
    category: 'government',
    categoryLabel: 'Government-Backed',
    badge: 'For Veterans & Military',
    summary:
      'Earned home financing benefits for eligible active-duty service members, veterans, and surviving spouses with competitive terms.',
    highlights: [
      'Zero down payment options for eligible borrowers',
      'No private monthly mortgage insurance (PMI)',
      'Purchase and refinance options available',
    ],
  },
  {
    id: 'usda-loans',
    title: 'USDA Loans',
    category: 'government',
    categoryLabel: 'Government-Backed',
    summary:
      '100% financing options for eligible rural and suburban areas across Florida, helping qualified buyers purchase with no money down.',
    highlights: [
      'Zero down payment in USDA-eligible Florida areas',
      'Competitive fixed-rate financing terms',
      'Helpful eligibility check for your target property',
    ],
  },
  {
    id: 'conventional-loans',
    title: 'Conventional Loans',
    category: 'purchase',
    categoryLabel: 'Home Purchase',
    summary:
      'Versatile fixed- and adjustable-rate financing for primary residences, second homes, and investment properties throughout Florida.',
    highlights: [
      'Competitive terms with flexible loan lengths',
      'Available for primary, vacation, and investment homes',
      'Private mortgage insurance removable with equity',
    ],
  },
  {
    id: 'first-time-homebuyer',
    title: 'First-Time Homebuyer Programs',
    category: 'purchase',
    categoryLabel: 'Home Purchase',
    summary:
      'Step-by-step guidance and specialized loan options tailored for first-time buyers—answering every question from pre-qualification to keys in hand.',
    highlights: [
      'Clear side-by-side comparison of your loan choices',
      'Can pair with down payment assistance programs',
      'Personal communication every step of the way',
    ],
  },
  {
    id: 'refinancing',
    title: 'Refinancing',
    category: 'refinance',
    categoryLabel: 'Refinance & Build',
    summary:
      'Explore rate-and-term or cash-out refinancing to improve your monthly payment, shorten your loan term, or put your home equity to work.',
    highlights: [
      'Rate-and-term refinancing to adjust rate or term',
      'Cash-out options for renovations or financial goals',
      'Honest break-even review so the numbers make sense',
    ],
  },
  {
    id: 'investment-dscr',
    title: 'Investment Property & DSCR Loans',
    category: 'specialty',
    categoryLabel: 'Specialty Financing',
    summary:
      'Financing built for real estate investors, including Debt Service Coverage Ratio (DSCR) loans qualified using property cash flow.',
    highlights: [
      'Qualify based on rental property cash flow with DSCR',
      'Expand your Florida residential rental portfolio',
      'Conventional and specialty investor options available',
    ],
  },
  {
    id: 'bank-statement-non-qm',
    title: 'Bank Statement & Non-QM Programs',
    category: 'specialty',
    categoryLabel: 'Specialty Financing',
    summary:
      'Alternative documentation mortgage options tailored for self-employed borrowers, business owners, and unique income profiles.',
    highlights: [
      'Personal or business bank statement qualification options',
      'Built for entrepreneurs, 1099 earners, and business owners',
      'Flexible Non-QM pathways outside standard agency boxes',
    ],
  },
  {
    id: 'construction-financing',
    title: 'Construction Financing',
    category: 'refinance',
    categoryLabel: 'Refinance & Build',
    summary:
      'Financing solutions to help you build your home from the ground up, guiding you through builder requirements and draw milestones.',
    highlights: [
      'Financing options for custom and new-build projects',
      'Structured coordination from land to finished home',
      'Dedicated support throughout the construction process',
    ],
  },
  {
    id: 'and-more',
    title: 'And More',
    category: 'specialty',
    categoryLabel: 'Custom Solutions',
    summary:
      'As an independent Florida mortgage brokerage, we shop across a wide network of wholesale lenders to find financing tailored to your unique situation.',
    highlights: [
      'Access to a broad wholesale lender marketplace',
      'Personalized strategies for non-standard scenarios',
      'Call Meaghan directly to discuss your goals',
    ],
  },
];
