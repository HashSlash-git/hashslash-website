/* ==========================================================
   Content source for the build.
   - WP_URL set  -> content comes from WordPress (headless, REST API)
   - WP_URL unset -> built-in fallback content in src/data/*
   Runs at build time only; nothing here ships to the browser.
   ========================================================== */
import sanitizeHtml from 'sanitize-html';
import { services as localServices } from '../data/services.js';
import { industries as localIndustries } from '../data/industries.js';

const WP_URL = (import.meta.env.WP_URL || process.env.WP_URL || '').replace(/\/$/, '');
export const usingWordPress = Boolean(WP_URL);

/* ---------- helpers ---------- */
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' };
export const decode = (s = '') => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);
const text = (s) => decode(String(s || '')).replace(/<[^>]*>/g, '').trim();
const lines = (s) => String(s || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
const csv = (s) => String(s || '').split(',').map((x) => x.trim()).filter(Boolean);
const pairsOf = (s) => lines(s).map((l) => { const [a, ...b] = l.split('||'); return [a.trim(), b.join('||').trim()]; }).filter(([a, b]) => a && b);
const faqs = (s) => pairsOf(s).map(([q, a]) => ({ q, a }));

/** Allow-listed HTML for WordPress page/post bodies (the old site was compromised: never trust raw HTML). */
export const clean = (html = '') => sanitizeHtml(html, {
  allowedTags: ['h2', 'h3', 'h4', 'p', 'a', 'ul', 'ol', 'li', 'strong', 'em', 'b', 'i', 'blockquote', 'figure', 'figcaption', 'img', 'hr', 'br', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'code', 'pre', 'iframe'],
  allowedAttributes: { a: ['href', 'target', 'rel'], img: ['src', 'alt', 'width', 'height', 'loading', 'srcset', 'sizes'], iframe: ['src', 'title', 'allow', 'allowfullscreen'], th: ['scope'] },
  allowedSchemes: ['https', 'mailto', 'tel'],
  allowedIframeHostnames: ['www.youtube.com', 'www.youtube-nocookie.com', 'player.vimeo.com'],
  transformTags: {
    a: (tag, attribs) => ({ tagName: 'a', attribs: attribs.target === '_blank' ? { ...attribs, rel: 'noopener noreferrer' } : attribs }),
    img: (tag, attribs) => ({ tagName: 'img', attribs: { loading: 'lazy', ...attribs } })
  }
});

async function fetchAll(route, query = '') {
  const out = [];
  for (let page = 1; page < 50; page++) {
    const url = `${WP_URL}/wp-json/wp/v2/${route}?per_page=100&page=${page}${query}`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (res.status === 400 && page > 1) break; // past the last page
    if (!res.ok) throw new Error(`WordPress ${route} → HTTP ${res.status} (${url})`);
    const items = await res.json();
    out.push(...items);
    const total = +res.headers.get('x-wp-totalpages') || 1;
    if (page >= total) break;
  }
  return out;
}

const memo = new Map();
const once = (key, fn) => { if (!memo.has(key)) memo.set(key, fn()); return memo.get(key); };

/* ---------- mappers: WordPress -> template shape ---------- */
const MOMENTS = ['ads', 'serp', 'seo', 'chat', 'targeting', 'build', 'phone', 'flow', 'dashboard', 'ab'];
function mapService(p) {
  const m = p.meta || {};
  const type = MOMENTS.includes(m.hs_moment) ? m.hs_moment : 'build';
  const items = lines(m.hs_moment_items).slice(0, 5);
  return {
    slug: p.slug,
    d: ['dev-tech', 'marketing', 'growth'].includes(m.hs_discipline) ? m.hs_discipline : null,
    name: text(p.title?.rendered),
    formValue: m.hs_form_value || '',
    tagline: m.hs_tagline || text(p.excerpt?.rendered),
    audit: m.hs_audit || 'free strategy call',
    forWho: lines(m.hs_for_who),
    signs: lines(m.hs_signs),
    deliverables: lines(m.hs_deliverables),
    moment: {
      type, label: m.hs_moment_label || 'How it works',
      query: m.hs_moment_query || '', prompt: m.hs_moment_query || '',
      nodes: type === 'flow' ? items : undefined,
      filters: type === 'targeting' ? items : undefined,
      variant: m.hs_moment_variant || undefined
    },
    calc: ['roas', 'leads', 'cro'].includes(m.hs_calc) ? m.hs_calc : undefined,
    pairs: csv(m.hs_pairs),
    tools: csv(m.hs_tools),
    faqs: faqs(m.hs_faqs),
    body: clean(p.content?.rendered || '')
  };
}
const mapIndustry = (p) => {
  const m = p.meta || {};
  return {
    slug: p.slug, name: text(p.title?.rendered), no: m.hs_letter || '',
    tagline: m.hs_tagline || text(p.excerpt?.rendered),
    pains: lines(m.hs_pains), services: csv(m.hs_services), faqs: faqs(m.hs_faqs),
    body: clean(p.content?.rendered || '')
  };
};
const mapCase = (p) => {
  const m = p.meta || {};
  return {
    slug: p.slug, title: text(p.title?.rendered), approved: m.hs_approved === true,
    client: m.hs_client || '', industry: m.hs_industry || '', services: csv(m.hs_services),
    challenge: m.hs_challenge || '', approach: m.hs_approach || '',
    results: pairsOf(m.hs_results).map(([value, label]) => ({ value, label })),
    quote: m.hs_quote || '', quoteAuthor: m.hs_quote_author || '',
    summary: text(p.excerpt?.rendered),
    image: p._embedded?.['wp:featuredmedia']?.[0]?.source_url || '',
    imageAlt: p._embedded?.['wp:featuredmedia']?.[0]?.alt_text || '',
    body: clean(p.content?.rendered || '')
  };
};

/* ---------- public API ---------- */
const ORDER = '&orderby=menu_order&order=asc';
const warn = (msg) => console.warn(`\x1b[33m[content]\x1b[0m ${msg}`);

export const getServices = () => once('services', async () => {
  if (!usingWordPress) return localServices;
  const list = (await fetchAll('services', ORDER)).map(mapService);
  const valid = list.filter((s) => { if (!s.d) warn(`Service "${s.slug}" has no discipline: skipped`); return s.d; });
  if (!valid.length) { warn('No published services in WordPress: using built-in content'); return localServices; }
  return valid;
});

export const getIndustries = () => once('industries', async () => {
  if (!usingWordPress) return localIndustries;
  const list = (await fetchAll('industries', ORDER)).map(mapIndustry);
  if (!list.length) { warn('No published industries in WordPress: using built-in content'); return localIndustries; }
  return list;
});

/** Only client-approved case studies are ever published. */
export const getCaseStudies = () => once('cases', async () => {
  if (!usingWordPress) return [];
  return (await fetchAll('case-studies', ORDER + '&_embed=wp:featuredmedia')).map(mapCase).filter((c) => c.approved);
});

const RESERVED = new Set(['services', 'industries', 'work', 'blog', 'index', '404', 'thank-you']);
export const getPages = () => once('pages', async () => {
  if (!usingWordPress) return [];
  return (await fetchAll('pages', '&_fields=slug,title,content,excerpt,parent'))
    .filter((p) => !p.parent && !RESERVED.has(p.slug))
    .map((p) => ({ slug: p.slug, title: text(p.title?.rendered), excerpt: text(p.excerpt?.rendered), body: clean(p.content?.rendered || '') }));
});

/* ---------- Articles: old WordPress posts, re-published at their original URLs ----------
   Only slugs on the allow-list in src/data/articles.js are ever built (the WordPress install still holds hack spam).
   The posts were built in Elementor, so the body is rebuilt from its text widgets: headings stay headings,
   "•" lines become lists, and decorative icons, buttons and the old header/footer blocks are dropped. */
const OLD_LINKS = {
  'contact-us': '/#contact', 'talk-to-us': '/#contact', 'knowledge-hub': '/services/', 'tech-resources': '/services/',
  'growth-service-page': '/services/growth/', marketing: '/services/marketing/', 'ai-agentic-development': '/services/ai-integrations/',
  'privacy-policy-2': '/privacy-policy/', 'terms-conditions': '/terms/', 'post-corporate-digital-agency': '/'
};
function articleHref(href, known) {
  let u;
  try { u = new URL(href.replace(/&amp;/g, '&'), 'https://hash-slash.com'); } catch { return null; }
  if (!/(^|\.)hash-slash\.com$/.test(u.hostname)) return null; // external links are dropped (the site was hacked once)
  const slug = u.pathname.replace(/^\/+|\/+$/g, '');
  if (!slug) return u.hash === '#contact' ? '/#contact' : '/';
  if (OLD_LINKS[slug]) return OLD_LINKS[slug];
  if (known.has(slug)) return `/${slug}/`;
  if (/^(services|industries)(\/[a-z0-9-]+)?$/.test(slug)) return `/${slug}/`;
  return null;
}
/** Inline HTML of one text widget -> safe inline HTML: links (re-pointed), bold and italics only. */
function articleInline(html, known) {
  let out = html.replace(/<br\s*\/?>/gi, '\n');
  out = out.replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, inner) => {
    let label = inner.replace(/<[^>]+>/g, '').replace(/[→➝]/g, '').trim();
    if (!label || /^HashSlash#\/\.?$/i.test(label)) return '';
    const to = articleHref(href, known);
    if (to === '/#contact') {
      // "Contact us : HashSlash", "contact us at #/.HashSlash." -> "Contact us"; brand spellings -> "HashSlash";
      // the old site also linked whole sentences to the contact form: those become plain text.
      if (/^contact\b/i.test(label)) label = `${label[0]}ontact us`;
      else if (/^[#/.\s]*hash-?slash[#/.\s]*$/i.test(label)) label = 'HashSlash';
      else if (!/^initiate launch$/i.test(label)) return label;
    }
    return to ? `\u0001a href="${to}"\u0002${label}\u0001/a\u0002` : label;
  });
  out = out.replace(/<(\/?)(strong|b|em|i)\b[^>]*>/gi, (_, c, t) => `\u0001${c}${/^(b|strong)$/i.test(t) ? 'strong' : 'em'}\u0002`);
  out = out.replace(/<[^>]+>/g, '').replace(/\u0001/g, '<').replace(/\u0002/g, '>');
  return out.replace(/[→➝]\s*$/gm, '').replace(/hash-?slash\s*#\/\.|#\/\.\s*hash-?slash|\bHash-Slash\b/gi, 'HashSlash').replace(/[ \t]+/g, ' ');
}
/** One text widget's lines -> paragraphs and "•" lists. Lines ending in ":" close their paragraph (they label a list). */
function articleBlocks(inline) {
  const out = []; let para = []; let list = [];
  const flushP = () => { if (para.length) out.push(`<p>${para.join(' ')}</p>`); para = []; };
  const flushL = () => { if (list.length) out.push(`<ul>${list.map((li) => `<li>${li}</li>`).join('')}</ul>`); list = []; };
  for (const raw of inline.split('\n')) {
    const [head, ...items] = raw.split('•').map((s) => s.trim());
    if (head) { flushL(); para.push(head); if (/:$/.test(head) || items.length) flushP(); }
    for (const it of items) if (it) { flushP(); list.push(it); }
  }
  flushP(); flushL();
  return out.join('\n');
}
export function articleFromElementor(html, known) {
  const widgets = html.split(/(?=<div class="elementor-element elementor-element-\w+ [^"]*elementor-widget )/).slice(1);
  let started = false, lede = '';
  const body = [];
  for (const w of widgets) {
    const cls = (w.match(/^<div class="([^"]+)"/) || [])[1] || '';
    if (/elementor-hidden-desktop/.test(cls)) continue; // the mobile copy of a block shown on desktop
    if (/data-widget_type="heading\.default"/.test(w) && started) break; // closing "Stop testing" banner and its buttons
    const m = w.match(/<p class="text-([a-z0-9]+)[^"]*"[^>]*>([\s\S]*?)<\/p>/);
    if (!m) continue; // icons, images, buttons, dividers
    const [, kind, inner] = m;
    if (!started) { if (kind === 'h1') started = true; continue; } // categories, date and title above the article
    const text = articleInline(inner, known).trim();
    if (!text) continue;
    if (!lede && kind === 'p' && !body.length) { lede = text.replace(/\s*\n\s*/g, ' '); continue; }
    if (kind === 'h1' || kind === 'h2' || kind === 'h3') {
      const tag = kind === 'h3' ? 'h3' : 'h2', line = text.replace(/\s*\n\s*/g, ' ');
      const prev = body[body.length - 1] || '';
      // a heading split over two blocks ("The ROI behind" + "enterprise workflow automation") becomes one heading
      if (prev.startsWith(`<${tag}>`)) body[body.length - 1] = prev.replace(`</${tag}>`, ` ${line}</${tag}>`);
      else body.push(`<${tag}>${line}</${tag}>`);
    } else body.push(articleBlocks(text));
  }
  return { lede, body: clean(body.join('\n')) };
}

export const getArticles = () => once('articles', async () => {
  const { newArticles } = await import('../data/new-articles.js');
  if (!usingWordPress) return newArticles;
  const { articles } = await import('../data/articles.js');
  const allow = new Map(articles.map((a) => [a.slug, a]));
  const known = new Set(allow.keys());
  const posts = (await fetchAll('posts', '&_fields=slug,title,content,date,modified,yoast_head_json')).filter((p) => allow.has(p.slug));
  const missing = articles.filter((a) => !posts.some((p) => p.slug === a.slug)).map((a) => a.slug);
  if (missing.length) warn(`Allow-listed articles not found in WordPress: ${missing.join(', ')}`);
  const imported = posts.map((p) => {
    const { lede, body } = articleFromElementor(p.content?.rendered || '', known);
    const y = p.yoast_head_json || {};
    return {
      slug: p.slug, title: text(p.title?.rendered).replace(/[\s:;,–—-]+$/, ''), description: text(y.description) || lede.replace(/<[^>]+>/g, '').slice(0, 155),
      lede, body, published: p.date, modified: p.modified, services: allow.get(p.slug).services, region: allow.get(p.slug).region
    };
  }).filter((a) => a.body.length > 500 && !newArticles.some((n) => n.slug === a.slug));
  return [...newArticles, ...imported];
});

/** Everything the shared layout needs (nav, footer, form). */
export async function getSiteData() {
  const [services, industries] = await Promise.all([getServices(), getIndustries()]);
  return { services, industries };
}
