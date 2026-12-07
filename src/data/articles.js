/* Articles brought back from the old WordPress site, published at their original URLs (/<slug>/).
   This list is an ALLOW-LIST on purpose: the WordPress install was hacked and still holds spam posts,
   so a post only goes live once its slug is added here in a reviewed commit.
   services: related service slugs (first = the main offer, used for the hero CTA).
   region: optional region slug from regions.js; adds a link to that region page in the mid-article CTA. */
export const articles = [
  { slug: 'headless-cms-vs-monolithic', services: ['custom-websites', 'shopify-ecommerce', 'wordpress-development'] },
  { slug: 'ai-agent-adoption-india-2026', services: ['ai-integrations', 'growth-consulting'], region: 'bengaluru' },
  { slug: 'seo-vs-aeo-vs-geo', services: ['seo', 'chatgpt-ads'] },
  { slug: 'seo-vs-geo-action-plan', services: ['seo', 'chatgpt-ads'] },
  { slug: 'aeo-checklist', services: ['seo'] },
  { slug: 'website-invisible-to-chatgpt', services: ['seo', 'chatgpt-ads', 'custom-websites'] },
  { slug: 'why-google-rankings-dont-matter-anymore', services: ['seo', 'chatgpt-ads'] },
  { slug: 'mastering-aeo-and-sge-why-semantic-seo-is-replacing-traditional-search-rankings', services: ['seo'] },
  { slug: 'best-seo-agency-in-bangalore', services: ['seo'], region: 'bengaluru' },
  { slug: 'tiktok-seo-for-businesses', services: ['social-media', 'seo', 'content-video'] },
  { slug: 'how-to-trigger-algorithmic-resonance', services: ['social-media', 'content-video'] },
  { slug: 'beating-creative-fatigue', services: ['content-video', 'meta-ads'] },
  { slug: 'the-milli-vanilli-effect-for-brands', services: ['content-video', 'social-media'] },
  { slug: 'increase-roas-with-landing-page-optimization-proven-strategies', services: ['conversion-rate-optimisation', 'google-ads', 'meta-ads'] },
  { slug: 'marketing-kpis-that-predict-revenue', services: ['reporting', 'tracking-analytics', 'growth-consulting'] },
  { slug: 'cac-vs-ltv-d2c-growth', services: ['growth-consulting', 'retention', 'meta-ads'] },
  { slug: 'the-death-of-slow-agencies-how-ai-is-cutting-build-time', services: ['growth-consulting', 'meta-ads', 'google-ads'] },
  { slug: 'full-funnel-ai-automation', services: ['funnels-lead-generation', 'crm-marketing-automation', 'ai-integrations'] },
  { slug: 'cost-of-not-automating-d2c-brands', services: ['business-automation', 'shopify-ecommerce', 'retention'] },
  { slug: 'composable-commerce', services: ['shopify-ecommerce', 'custom-websites'] },
  { slug: 'ai-ready-architecture', services: ['custom-websites', 'ai-integrations'] },
  { slug: 'youre-building-a-startup', services: ['custom-websites', 'growth-consulting'] },
  { slug: 'ai-vs-traditional-agencies-2', services: ['growth-consulting', 'custom-websites'] },
  { slug: 'the-death-of-slow-agencies-how-ai-is-cutting-build-time-by-80', services: ['custom-websites', 'ai-integrations'] },
  { slug: 'what-is-an-ai-agent', services: ['ai-integrations'] },
  { slug: 'ai-agents-vs-traditional-chatbots', services: ['ai-integrations'] },
  { slug: 'how-agentic-ai-customer-service-delivers-30-roi', services: ['ai-integrations', 'crm-development'] },
  { slug: 'agentic-ai-internal-operations', services: ['ai-integrations', 'business-automation'] },
  { slug: 'ai-agent-onboarding-playbook', services: ['ai-integrations', 'business-automation'] },
  { slug: 'why-ai-transformation-projects-fail', services: ['ai-integrations', 'growth-consulting'] },
  { slug: 'rag-vs-fine-tuning', services: ['ai-integrations'] },
  { slug: 'real-workflows-where-claude-ai-agents-save-dev-terms', services: ['ai-integrations', 'business-automation'] },
  { slug: 'ai-automation-for-startups', services: ['business-automation', 'ai-integrations'] }
];
/* Left out on purpose: agentic-ai-internal-operations-2 (a 98% copy of agentic-ai-internal-operations). */
