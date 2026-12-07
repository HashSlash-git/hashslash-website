/* XML sitemap, built from the same content the page routes use, so it never lists a page that wasn't built.
   Leaves out the 404 and /thank-you/ pages (both noindex). */
import { disciplines } from '../data/services.js';
import { regions, regionPath } from '../data/regions.js';
import { getServices, getIndustries, getCaseStudies, getPages, getArticles } from '../lib/content.js';

const SITE = 'https://hash-slash.com';
const xmlEscape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const [services, industries, cases, pages, articles] = await Promise.all([getServices(), getIndustries(), getCaseStudies(), getPages(), getArticles()]);
  const hubSlugs = new Set(disciplines.map((d) => d.slug));
  const paths = [
    '/',
    '/services/',
    ...disciplines.map((d) => `/services/${d.slug}/`),
    ...services.filter((s) => !hubSlugs.has(s.slug)).map((s) => `/services/${s.slug}/`),
    ...industries.map((i) => `/industries/${i.slug}/`),
    ...regions.map((r) => regionPath(r.slug)),
    ...cases.map((c) => `/work/${c.slug}/`),
    ...pages.map((p) => `/${p.slug}/`),
    ...articles.map((a) => `/${a.slug}/`),
    '/privacy-policy/',
    '/terms/'
  ];
  const urls = [...new Set(paths)].map((p) => `  <url><loc>${xmlEscape(SITE + p)}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
