import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LOAN_OPTIONS, SITE } from '../data/site';
import { formatBlogDate } from '../utils/blog';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const loanLines = LOAN_OPTIONS.map(
    (option) =>
      `- [${option.title}](${SITE.url}/loan-options#${option.id}): ${option.summary}`
  ).join('\n');

  const postLines = posts
    .map(
      (post) =>
        `- [${post.data.title}](${SITE.url}/blog/${post.id}) (${post.data.category} · ${formatBlogDate(post.data.pubDate)}): ${post.data.description}`
    )
    .join('\n');

  const content = `# ${SITE.companyName}

> Locally owned Florida mortgage brokerage (Company NMLS #${SITE.companyNmls}) led by ${SITE.brokerOwner.role} ${SITE.brokerOwner.name} (NMLS #${SITE.brokerOwner.nmls}). Rooted in North Central Florida—serving Old Town, the Suwannee Valley, Dixie, Gilchrist, Levy, Alachua (Gainesville), Marion (Ocala), and Citrus counties—and licensed to assist homebuyers and homeowners throughout the entire state of Florida.

## Quick Facts
- **Company:** ${SITE.companyName} (DBA: ${SITE.shortName})
- **Company NMLS:** #${SITE.companyNmls}
- **Mailing Address:** ${SITE.location}
- **Broker & Owner:** ${SITE.brokerOwner.name} (NMLS #${SITE.brokerOwner.nmls}) — ${SITE.brokerOwner.phoneDisplay} | ${SITE.brokerOwner.email}
- **Business Development:** ${SITE.businessDevelopment.name} — ${SITE.businessDevelopment.phoneDisplay} | ${SITE.businessDevelopment.email}
- **Service Area:** All 67 Florida counties, with primary roots in North Central Florida & Florida's Nature Coast (Dixie, Gilchrist, Levy, Alachua, Columbia, Suwannee, Taylor, Marion, Citrus, and Lafayette counties)
- **Social Media:** Facebook (${SITE.social.facebook}) | Instagram (${SITE.social.instagram})
- **Online Application:** ${SITE.applyUrl}
- **Equal Housing:** Equal Housing Opportunity Lender
- **NMLS Verification:** ${SITE.nmlsConsumerAccessUrl}

## Core Pages
- [Home & Florida Mortgage Calculator](${SITE.url}/): Brokerage overview, team showcase, core values, interactive Florida mortgage payment estimator, and FAQs.
- [About Us & Florida Service Areas](${SITE.url}/about): Team bios and portraits for Meaghan Teckenbrock and Bradley Teckenbrock, plus all 10 primary North Central Florida & Nature Coast counties and statewide coverage.
- [Florida Loan Options](${SITE.url}/loan-options): Filterable directory of all 12 Crossfire Mortgage residential loan programs and additional mortgage services.
- [Crossfire Mortgage Blog](${SITE.url}/blog): Plain-English North Central Florida and statewide mortgage guides.
- [Contact Us](${SITE.url}/contact): Direct contact details for Meaghan Teckenbrock and Bradley Teckenbrock and online inquiry form.
- [Disclaimers & Licensing](${SITE.url}/disclaimers): Legal disclaimer, privacy policy, accessibility statement, and Equal Housing Opportunity disclosures.

## Florida Loan Programs
${loanLines}

## North Central Florida & Statewide Mortgage Guides
${postLines}

## Machine-Readable Feeds & Complete Context
- [Full Site & Blog Context (llms-full.txt)](${SITE.url}/llms-full.txt): Complete markdown compendium of company credentials, all 12 loan programs, Florida mortgage FAQs, and full article text.
- [Blog RSS Feed](${SITE.url}/blog/rss.xml): RSS 2.0 feed of published Florida mortgage guides.
- [XML Sitemap Index](${SITE.url}/sitemap-index.xml): Complete sitemap of indexable pages.
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
