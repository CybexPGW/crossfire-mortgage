import { HOME_FAQS, LOAN_OPTIONS, SITE } from '../data/site';

export const SCHEMA_IDS = {
  organization: `${SITE.url}/#organization`,
  broker: `${SITE.url}/#meaghan-teckenbrock`,
  businessDev: `${SITE.url}/#bradley-teckenbrock`,
  website: `${SITE.url}/#website`,
} as const;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

const LOCAL_SERVICE_AREAS = [
  { '@type': 'State', name: 'Florida' },
  { '@type': 'AdministrativeArea', name: 'Dixie County, FL' },
  { '@type': 'AdministrativeArea', name: 'Gilchrist County, FL' },
  { '@type': 'AdministrativeArea', name: 'Levy County, FL' },
  { '@type': 'AdministrativeArea', name: 'Alachua County, FL' },
  { '@type': 'AdministrativeArea', name: 'Columbia County, FL' },
  { '@type': 'AdministrativeArea', name: 'Suwannee County, FL' },
  { '@type': 'AdministrativeArea', name: 'Taylor County, FL' },
  { '@type': 'AdministrativeArea', name: 'Marion County, FL' },
  { '@type': 'AdministrativeArea', name: 'Citrus County, FL' },
  { '@type': 'AdministrativeArea', name: 'Lafayette County, FL' },
  { '@type': 'City', name: 'Old Town, FL' },
  { '@type': 'City', name: 'Gainesville, FL' },
  { '@type': 'City', name: 'Ocala, FL' },
  { '@type': 'City', name: 'Chiefland, FL' },
  { '@type': 'City', name: 'Trenton, FL' },
  { '@type': 'City', name: 'Cross City, FL' },
  { '@type': 'City', name: 'Lake City, FL' },
  { '@type': 'City', name: 'Live Oak, FL' },
  { '@type': 'City', name: 'Crystal River, FL' },
];

export function buildCoreGraph(page: {
  canonicalUrl: string;
  title: string;
  description: string;
  ogImageUrl: string;
  logoUrl: string;
}): Record<string, unknown>[] {
  return [
    {
      '@type': ['FinancialService', 'LocalBusiness'],
      '@id': SCHEMA_IDS.organization,
      name: SITE.companyName,
      alternateName: SITE.shortName,
      url: SITE.url,
      sameAs: [SITE.social.facebook, SITE.social.instagram],
      logo: {
        '@type': 'ImageObject',
        url: page.logoUrl,
      },
      image: page.ogImageUrl,
      description:
        'Crossfire Mortgage Group LLC is a locally owned mortgage brokerage proudly serving homebuyers and homeowners across all 67 Florida counties, with local roots in Old Town, North Central Florida, and Florida’s Nature Coast. Company NMLS #2898583.',
      slogan: SITE.tagline,
      telephone: '+1-352-210-1774',
      email: SITE.brokerOwner.email,
      address: {
        '@type': 'PostalAddress',
        postOfficeBoxNumber: '52',
        addressLocality: 'Old Town',
        addressRegion: 'FL',
        postalCode: '32680',
        addressCountry: 'US',
      },
      areaServed: LOCAL_SERVICE_AREAS,
      identifier: {
        '@type': 'PropertyValue',
        name: 'NMLS Company ID',
        value: SITE.companyNmls,
      },
      founder: { '@id': SCHEMA_IDS.broker },
      employee: [{ '@id': SCHEMA_IDS.broker }, { '@id': SCHEMA_IDS.businessDev }],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+1-352-210-1774',
          email: SITE.brokerOwner.email,
          contactType: 'customer service',
          areaServed: 'US-FL',
          availableLanguage: ['English'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+1-352-727-6082',
          email: SITE.businessDevelopment.email,
          contactType: 'sales',
          areaServed: 'US-FL',
          availableLanguage: ['English'],
        },
      ],
      knowsAbout: [
        'Florida Mortgage Brokerage',
        'Unique Property Financing',
        'Barndominium Mortgages and Construction Loans',
        'USDA Rural Development Loans',
        'Manufactured Home Financing',
        'Single-Wide Manufactured Home Loans',
        'Florida Down Payment Assistance Programs',
        'FHA Loans',
        'VA Loans',
        'Conventional Mortgages',
        'Jumbo Home Loans',
        'Home Refinancing',
        'Investment Property DSCR Loans',
        'Bank Statement and Non-QM Mortgages',
        'One-Time Close Construction-to-Permanent Financing',
        'Suwannee River and Nature Coast Waterfront Financing',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Florida Mortgage Loan Options',
        itemListElement: LOAN_OPTIONS.map((option) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'LoanOrCredit',
            name: option.title,
            description: option.summary,
            url: `${SITE.url}/loan-options#${option.id}`,
            provider: { '@id': SCHEMA_IDS.organization },
          },
        })),
      },
    },
    {
      '@type': 'Person',
      '@id': SCHEMA_IDS.broker,
      name: SITE.brokerOwner.name,
      jobTitle: SITE.brokerOwner.role,
      image: new URL(SITE.brokerOwner.image, SITE.url).toString(),
      telephone: '+1-352-210-1774',
      email: SITE.brokerOwner.email,
      identifier: {
        '@type': 'PropertyValue',
        name: 'NMLS Individual ID',
        value: SITE.brokerOwner.nmls,
      },
      worksFor: { '@id': SCHEMA_IDS.organization },
      knowsAbout: [
        'Florida Residential Mortgages',
        'North Central Florida Real Estate Financing',
        'Manufactured Home Financing',
        'USDA 100% Rural Housing Loans',
        'Down Payment Assistance',
        'Barndominium & Unique Property Financing',
      ],
    },
    {
      '@type': 'Person',
      '@id': SCHEMA_IDS.businessDev,
      name: SITE.businessDevelopment.name,
      jobTitle: SITE.businessDevelopment.role,
      image: new URL(SITE.businessDevelopment.image, SITE.url).toString(),
      telephone: '+1-352-727-6082',
      email: SITE.businessDevelopment.email,
      worksFor: { '@id': SCHEMA_IDS.organization },
      knowsAbout: [
        'Florida Real Estate Partnerships',
        'Community Outreach',
        'Mortgage Business Development',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': SCHEMA_IDS.website,
      url: SITE.url,
      name: SITE.companyName,
      alternateName: SITE.shortName,
      description: page.description,
      inLanguage: 'en-US',
      publisher: { '@id': SCHEMA_IDS.organization },
    },
  ];
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: new URL(item.path, SITE.url).toString(),
    })),
  };
}

export function buildFaqSchema(): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
