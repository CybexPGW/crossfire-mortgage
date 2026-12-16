import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { HOME_FAQS, LOAN_OPTIONS, SITE } from '../data/site';
import { formatBlogDate } from '../utils/blog';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const loanSections = LOAN_OPTIONS.map(
    (option) => `### ${option.title}
- **Category:** ${option.categoryLabel}${option.badge ? ` (${option.badge})` : ''}
- **URL:** ${SITE.url}/loan-options#${option.id}
- **Overview:** ${option.summary}
- **Key Highlights:**
${option.highlights.map((h) => `  - ${h}`).join('\n')}`
  ).join('\n\n');

  const faqSections = HOME_FAQS.map(
    (faq) => `### ${faq.question}
${faq.answer}`
  ).join('\n\n');

  const articleSections = posts
    .map(
      (post) => `---

### ${post.data.title}
- **URL:** ${SITE.url}/blog/${post.id}
- **Category:** ${post.data.category}
- **Published:** ${formatBlogDate(post.data.pubDate)}
- **Author:** ${post.data.author} (${post.data.authorRole})
- **Tags:** ${post.data.tags.join(', ')}
- **Summary:** ${post.data.description}

${(post.body ?? '').trim()}`
    )
    .join('\n\n');

  const content = `# ${SITE.companyName} — Complete Site & Mortgage Guide Context

> Official machine-readable compendium for ${SITE.companyName} (Company NMLS #${SITE.companyNmls}), a locally owned Florida mortgage brokerage led by ${SITE.brokerOwner.role} ${SITE.brokerOwner.name} (NMLS #${SITE.brokerOwner.nmls}).

## Company Profile & Licensing
- **Legal Name:** ${SITE.companyName}
- **Company NMLS:** #${SITE.companyNmls}
- **Mailing Address:** ${SITE.location}
- **Broker & Owner:** ${SITE.brokerOwner.name} (Individual NMLS #${SITE.brokerOwner.nmls}) — ${SITE.brokerOwner.phoneDisplay} | ${SITE.brokerOwner.email}
- **Business Development:** ${SITE.businessDevelopment.name} — ${SITE.businessDevelopment.phoneDisplay} | ${SITE.businessDevelopment.email}
- **Website:** ${SITE.url}
- **About Us:** ${SITE.url}/about
- **Social Media:** Facebook (${SITE.social.facebook}) | Instagram (${SITE.social.instagram})
- **Online Pre-Qualification Portal:** ${SITE.applyUrl}
- **NMLS Consumer Access:** ${SITE.nmlsConsumerAccessUrl}
- **Tagline:** ${SITE.tagline}
- **Core Pillars:** ${SITE.pillars.join(' | ')}
- **Service Area:** All 67 Florida counties, with primary roots in North Central Florida and Florida's Nature Coast (Dixie, Gilchrist, Levy, Alachua, Columbia, Suwannee, Taylor, Marion, Citrus, and Lafayette counties) plus statewide markets including Jacksonville, Tampa, Orlando, Lakeland, Tallahassee, St. Augustine, and Daytona Beach.
- **Equal Housing Disclosure:** ${SITE.equalHousingDisclosure}

## Florida Loan Programs (${LOAN_OPTIONS.length} Programs)

${loanSections}

## Frequently Asked Florida Mortgage Questions

${faqSections}

## Published Florida Mortgage Blog Articles (${posts.length} Guides)

${articleSections}

---
*Informational Notice: Content is provided by ${SITE.companyName} (Company NMLS #${SITE.companyNmls}) for educational purposes and is not a commitment to lend or guarantee of eligibility. Loan programs and Florida assistance availability are subject to qualification and change. Equal Housing Opportunity.*
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
