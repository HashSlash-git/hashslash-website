/* Region landing pages, served at /digital-marketing-agency-<slug>/.
   One deep page per target market (not a city x service grid, which Google treats as doorway pages).
   Keep every claim here factual: no clients, offices or languages we can't back up. */
export const regions = [
  {
    slug: 'bengaluru',
    name: 'Bengaluru',
    crumb: 'Bengaluru',
    title: 'Digital Marketing Agency in Bengaluru | HashSlash',
    description: 'Bengaluru team for websites, Shopify stores, Meta and Google Ads, SEO and AI automation. Meet us in HBR Layout or on a call. Book a free strategy session.',
    h1: ['Your growth', 'team in', 'Bengaluru.'],
    lede: 'HashSlash builds, markets and scales businesses from one team in HBR Layout, Bengaluru: websites and Shopify stores, Meta and Google Ads, SEO and AI automation, all tracked to revenue.',
    servicesIntro: 'The services Bengaluru businesses hire us for most, run by one team that sits in the same city as you.',
    services: ['seo', 'meta-ads', 'google-ads', 'custom-websites', 'shopify-ecommerce', 'ai-integrations'],
    industries: ['ecommerce-d2c', 'real-estate', 'it-healthcare', 'hospitality'],
    how: [
      ['Meet the team', 'Our office is in HBR Layout, Bengaluru. Kick off over coffee or on a call, whichever suits you.'],
      ['One WhatsApp group', 'You talk directly to the people doing the work, not an account manager relaying messages.'],
      ['Weekly numbers', 'A short weekly report and a monthly review, tied to leads and revenue rather than clicks.']
    ],
    faqs: [
      { q: 'Where is HashSlash based?', a: 'Our office is at HBR Layout 2nd Block, Bengaluru, Karnataka 560043. Book a call and we will set up a time to meet.' },
      { q: 'Do you work with startups or only big brands?', a: 'Both. Every engagement starts with a free audit, then a plan sized to your budget and goals.' },
      { q: 'Which services can you run for a Bengaluru business?', a: 'Everything from the website or Shopify store to Meta, Google and LinkedIn ads, SEO, CRM and AI automation, run by one team so nothing gets lost between agencies.' },
      { q: 'Do you only work with Bengaluru companies?', a: 'No. Most of our delivery is remote, so we also run websites and campaigns for brands across India and in the UAE.' }
    ],
    areaServed: [{ '@type': 'City', name: 'Bengaluru' }, { '@type': 'Country', name: 'India' }]
  },
  {
    slug: 'uae',
    name: 'UAE',
    inName: 'the UAE',
    crumb: 'UAE & GCC',
    title: 'Digital Marketing Agency for Dubai & UAE Brands | HashSlash',
    description: 'Meta and Google Ads, SEO, Shopify and AI automation for UAE and GCC brands, run by a senior team on Gulf working hours. Book a free growth call this week.',
    h1: ['Growth for', 'UAE & GCC', 'brands.'],
    lede: 'A build-and-marketing team that works your hours. Bengaluru is just 1.5 hours ahead of the UAE, so our working day covers yours: same-day replies, live calls and campaign changes while your customers are online.',
    servicesIntro: 'What UAE and GCC brands hire us for: paid media, search and the website or store it all lands on.',
    services: ['meta-ads', 'google-ads', 'seo', 'shopify-ecommerce', 'custom-websites', 'crm-marketing-automation'],
    industries: ['real-estate', 'ecommerce-d2c', 'hospitality', 'it-healthcare'],
    how: [
      ['Your working hours', 'UAE time is 1.5 hours behind Bengaluru, so calls, replies and launches happen inside your business day.'],
      ['One WhatsApp group', 'You talk directly to the people doing the work, not an account manager relaying messages.'],
      ['Weekly numbers', 'A short weekly report and a monthly review, tied to leads and revenue rather than clicks.']
    ],
    faqs: [
      { q: 'Are you based in the UAE?', a: 'No. Our team is in Bengaluru, India, 1.5 hours ahead of UAE time, so our working day overlaps yours almost completely. We work with UAE clients over video calls and WhatsApp.' },
      { q: 'Can you target customers across the GCC?', a: 'Yes. Meta and Google campaigns can target the UAE, Saudi Arabia, Qatar and the rest of the GCC, with landing pages and tracking set up for each market.' },
      { q: 'How do we get started?', a: 'Book a free growth call. We audit your website, ads and tracking, then propose a plan sized to your budget and goals.' },
      { q: 'Which services can you run for a UAE business?', a: 'Websites and Shopify stores, Meta, Google and LinkedIn ads, SEO, CRM and AI automation, all run by one team so nothing gets lost between agencies.' }
    ],
    areaServed: [{ '@type': 'Country', name: 'United Arab Emirates' }, { '@type': 'Place', name: 'Gulf Cooperation Council (GCC)' }]
  }
];

/* Google Business Profile (Bengaluru office). Used in schema sameAs, the Bengaluru page and the footer. */
export const GBP_URL = 'https://share.google/m0bVpf0S2AEiaf3cB';

export const regionPath = (slug) => `/digital-marketing-agency-${slug}/`;
