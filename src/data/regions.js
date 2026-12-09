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
      { q: 'Do you only work with Bengaluru companies?', a: 'No. Most of our delivery is remote, so we also run websites and campaigns for businesses across India, the UAE, Saudi Arabia, the UK and Australia.' }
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
  },
  {
    slug: 'saudi-arabia',
    name: 'Saudi',
    inName: 'Saudi Arabia',
    crumb: 'Saudi Arabia',
    title: 'Digital Marketing Agency for Saudi Arabia (KSA) | HashSlash',
    description: 'Meta, Google and LinkedIn ads, SEO, websites and AI automation for Saudi B2B and growth brands, run by a senior team on Gulf hours. Book a free growth call.',
    h1: ['Growth for', 'Saudi', 'brands.'],
    lede: 'A senior build-and-marketing team on Gulf hours. Bengaluru is 2.5 hours ahead of Riyadh, so our working day overlaps yours Monday to Thursday, with same-day replies and live calls while your customers are online.',
    servicesIntro: 'What Saudi B2B and growth brands hire us for: reaching decision-makers, search, and the website it all lands on.',
    services: ['linkedin-ads', 'google-ads', 'meta-ads', 'seo', 'custom-websites', 'crm-marketing-automation'],
    industries: ['real-estate', 'it-healthcare', 'ecommerce-d2c', 'hospitality'],
    how: [
      ['Gulf working hours', 'Riyadh is 2.5 hours behind Bengaluru, so calls, replies and launches happen inside your business day, Monday to Thursday.'],
      ['One WhatsApp group', 'You talk directly to the people doing the work, not an account manager relaying messages.'],
      ['Weekly numbers', 'A short weekly report and a monthly review, tied to leads and revenue rather than clicks.']
    ],
    faqs: [
      { q: 'Are you based in Saudi Arabia?', a: 'No. Our team is in Bengaluru, India, 2.5 hours ahead of Riyadh. We work with Gulf clients over video calls and WhatsApp.' },
      { q: 'Do you work within Saudi data rules?', a: 'We set up tracking, consent and lead capture to work within Saudi Arabia\'s Personal Data Protection Law (PDPL), alongside your own legal team.' },
      { q: 'Can you reach B2B decision-makers in Saudi Arabia?', a: 'Yes. LinkedIn ads target by job title, seniority and company size in Saudi Arabia, and Google search reaches buyers when they look for a supplier.' },
      { q: 'How do we start?', a: 'Book a free growth call. We audit your website, ads and tracking, then propose a plan sized to your goals.' }
    ],
    areaServed: [{ '@type': 'Country', name: 'Saudi Arabia' }]
  },
  {
    slug: 'uk',
    name: 'UK',
    inName: 'the UK',
    crumb: 'United Kingdom',
    title: 'Outsourced Digital Marketing Team for UK Businesses',
    description: 'A senior outsourced team for UK businesses: websites, Google and LinkedIn ads, SEO, CRM and AI automation, working your mornings. Book a free strategy call.',
    h1: ['An outsourced', 'growth team', 'for the UK.'],
    lede: 'Senior web, paid media and automation specialists for UK businesses, without the cost of building the team in-house. Bengaluru is 5.5 hours ahead of the UK (4.5 in summer), so our afternoon is your morning, with work moving while you sleep.',
    servicesIntro: 'What UK businesses hire us for: the website, the campaigns that fill the pipeline, and the automation behind it.',
    services: ['custom-websites', 'google-ads', 'linkedin-ads', 'seo', 'crm-marketing-automation', 'ai-integrations'],
    industries: ['it-healthcare', 'ecommerce-d2c', 'real-estate', 'hospitality'],
    how: [
      ['Your mornings', 'Our working day overlaps every UK morning for live calls, and work carries on after your day ends.'],
      ['A shared channel', 'You talk directly to the people doing the work, not an account manager relaying messages.'],
      ['You own everything', 'Every ad account, pixel and dataset is set up in your name, with weekly numbers tied to pipeline and revenue.']
    ],
    faqs: [
      { q: 'Are you UK-based?', a: 'No. Our team is in Bengaluru, India. Our working day overlaps UK mornings for calls, and work continues after your day ends.' },
      { q: 'Do you work within UK GDPR?', a: 'We set up cookie consent, tracking and lead capture to work within UK GDPR and PECR, alongside your data protection lead.' },
      { q: 'How do we communicate?', a: 'Video calls in your morning, plus email and a shared chat channel with the team doing the work.' },
      { q: 'How do we start?', a: 'Book a free strategy call. We review your website, ads and tracking and tell you what we\'d fix first.' }
    ],
    areaServed: [{ '@type': 'Country', name: 'United Kingdom' }]
  },
  {
    slug: 'australia',
    name: 'Australian',
    inName: 'Australia',
    crumb: 'Australia',
    title: 'Outsourced Digital Marketing Team for Australian Businesses',
    description: 'A senior outsourced team for Australian businesses: websites, Google and Meta ads, SEO, CRM and AI automation, working your afternoons. Book a free call.',
    h1: ['An outsourced', 'growth team', 'for Australia.'],
    lede: 'Senior web, paid media and automation specialists for Australian businesses. Sydney is 4.5 to 5.5 hours ahead of Bengaluru and Perth 2.5, so our morning is your afternoon: live calls the same day and work delivered by your next morning.',
    servicesIntro: 'What Australian businesses hire us for: the website or store, the campaigns that drive it, and the automation behind it.',
    services: ['custom-websites', 'google-ads', 'meta-ads', 'seo', 'shopify-ecommerce', 'crm-marketing-automation'],
    industries: ['ecommerce-d2c', 'it-healthcare', 'real-estate', 'hospitality'],
    how: [
      ['Your afternoons', 'Our morning overlaps your afternoon for live calls, and work is ready by your next morning.'],
      ['A shared channel', 'You talk directly to the people doing the work, not an account manager relaying messages.'],
      ['You own everything', 'Every ad account, pixel and dataset is set up in your name, with weekly numbers tied to leads and revenue.']
    ],
    faqs: [
      { q: 'Are you based in Australia?', a: 'No. Our team is in Bengaluru, India. Our morning overlaps your afternoon for calls, and work is ready by your next morning.' },
      { q: 'Do you work within Australian privacy rules?', a: 'We set up consent, tracking and lead capture to work within the Privacy Act and the Australian Privacy Principles, alongside your own advisers.' },
      { q: 'Do you work with Shopify stores in Australia?', a: 'Yes. We build and optimise Shopify stores and run the Google and Meta campaigns that drive them.' },
      { q: 'How is this different from hiring a VA in the Philippines?', a: 'A virtual assistant is one person you brief and manage, and is a great fit for admin, inbox and support work. We are a managed team of specialists across ads, SEO, websites and automation, with our own strategy and quality checks, accountable for leads and revenue. Many businesses use both.' },
      { q: 'How do we start?', a: 'Book a free call. We review your website, ads and tracking and send you a prioritised fix list.' }
    ],
    areaServed: [{ '@type': 'Country', name: 'Australia' }]
  }
];

/* Google Business Profile (Bengaluru office). Used in schema sameAs, the Bengaluru page and the footer. */
export const GBP_URL = 'https://share.google/m0bVpf0S2AEiaf3cB';

export const regionPath = (slug) => `/digital-marketing-agency-${slug}/`;
