/* ==========================================================
   HashSlash: Kin Marche Quick Commerce Platform
   ========================================================== */
import { gsap, ScrollTrigger, $, $$, prefersReduced } from './core.js';

export function initKinMarche() {
  const reduce = prefersReduced();
  const moments = $$('.km-moment');

  if (reduce) {
    moments.forEach(m => buildKinMarcheMoment(m).progress(1));
    return;
  }

  /* ---------- hero intro ---------- */
  const hero = $('.km-hero');
  if (hero) {
    const tl = gsap.timeline({ delay: .1, defaults: { ease: 'expo.out' } });
    tl.fromTo($$('.line', hero), { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: .1 })
      .fromTo($$('.km-subtitle, .km-description, .km-ctas', hero), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .9, stagger: .1 }, .3);
  }

  /* ---------- kin marche moments (pinned + scrubbed) ---------- */
  moments.forEach(moment => {
    const tl = buildKinMarcheMoment(moment);
    const bar = $('.km-bar span', moment);

    tl.paused(false);
    ScrollTrigger.create({
      trigger: moment,
      start: 'top top',
      end: () => '+=' + Math.round(innerHeight * 2.2),
      pin: true,
      scrub: 1,
      animation: tl,
      invalidateOnRefresh: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        if (bar) bar.style.transform = `scaleX(${self.progress})`;
      }
    });
  });
}

/* Build timeline for each moment */
function buildKinMarcheMoment(root) {
  const type = root.dataset.moment;
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });

  if (type === 'design') {
    const mockup = $('.store-mockup', root);
    const header = $('.mockup-header', mockup);
    const hero = $('.mockup-hero', mockup);
    const cards = $$('.card', mockup);
    const metrics = $$('.metric', root);

    tl.fromTo(mockup, { y: 40, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: .5 }, 0)
      // 1 Header & Search
      .fromTo(header, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: .4 }, .3)
      // 2 Hero Banner with urgency
      .fromTo(hero, { opacity: 0, height: 0 }, { opacity: 1, height: 'auto', duration: .5, ease: 'back.out(1.4)' }, .5)
      .fromTo($('.hero-badge', mockup), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .3, ease: 'back.out(2)' }, .8)
      // 3 Product Cards with trust signals
      .fromTo(cards, { opacity: 0, y: 30, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .4, stagger: .1, ease: 'back.out(1.4)' }, 1.2)
      .fromTo($$('.rating', mockup), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .1 }, 1.5)
      // 4 Metrics
      .fromTo(metrics, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: .3, stagger: .08 }, 2.8);

    // Animate the metric values
    const trustMetric = metrics[0];
    if (trustMetric) {
      const val = { n: 0 };
      tl.fromTo(val, { n: 0 }, { n: 92, duration: .8, ease: 'power2.out', onUpdate: () => {
        trustMetric.querySelector('.metric-value').textContent = Math.round(val.n) + '%';
      } }, 2.9);
    }

    tl.to({}, { duration: .3 });
  }

  if (type === 'build') {
    const stack = $('.tech-stack', root);
    const items = $$('.stack-item', stack);
    const metricBoxes = $$('.metric-box', root);
    const metrics = $$('.metric', root);

    tl.fromTo(stack, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .5 }, 0)
      // 1 Platform
      .fromTo(items[0], { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .4, ease: 'back.out(1.6)' }, .3)
      // 2 Arrow & Backend
      .fromTo($('.stack-arrow', stack), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: .3 }, .6)
      .fromTo(items[1], { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .4, ease: 'back.out(1.6)' }, .7)
      // 3 Arrow & Data
      .fromTo($$('.stack-arrow', stack)[1], { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: .3 }, 1.0)
      .fromTo(items[2], { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .4, ease: 'back.out(1.6)' }, 1.1)
      // 4 Metrics appear
      .fromTo(metricBoxes, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .3, stagger: .1 }, 2.2)
      .fromTo(metrics, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: .3, stagger: .08 }, 2.5);

    tl.to({}, { duration: .3 });
  }

  if (type === 'connect') {
    const intMap = $('.integration-map', root);
    const nodes = $$('.node', intMap);
    const metrics = $$('.metric', root);

    tl.fromTo(intMap, { opacity: 0, scale: .9 }, { opacity: 1, scale: 1, duration: .5 }, 0)
      // 1 SAP
      .fromTo(nodes[0], { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .4, ease: 'back.out(1.6)' }, .3)
      // 2 Shopify center
      .fromTo(nodes[1], { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .4, ease: 'back.out(1.6)' }, .6)
      // 3 Fleetbase
      .fromTo(nodes[2], { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .4, ease: 'back.out(1.6)' }, .9)
      // 4 WhatsApp
      .fromTo(nodes[3], { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .4, ease: 'back.out(1.6)' }, 1.2)
      // Connection lines animate
      .fromTo($('.connections', intMap), { opacity: 0 }, { opacity: 1, duration: .6 }, 1.4)
      // Metrics
      .fromTo(metrics, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: .3, stagger: .08 }, 2.3);

    tl.to({}, { duration: .3 });
  }

  if (type === 'launch') {
    const funnel = $('.funnel', root);
    const stages = $$('.funnel-stage', funnel);
    const metrics = $$('.metric', root);

    tl.fromTo(funnel, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .5 }, 0)
      // 1 Visits (100%)
      .fromTo(stages[0], { width: '0%', opacity: 0 }, { width: '100%', opacity: 1, duration: .5 }, .2)
      // 2 Browse (85%)
      .fromTo(stages[1], { width: '0%', opacity: 0 }, { width: '85%', opacity: 1, duration: .5 }, .5)
      // 3 Cart (62%)
      .fromTo(stages[2], { width: '0%', opacity: 0 }, { width: '62%', opacity: 1, duration: .5 }, .8)
      // 4 Purchase (48%)
      .fromTo(stages[3], { width: '0%', opacity: 0 }, { width: '48%', opacity: 1, duration: .6, ease: 'power2.out' }, 1.1)
      // Metrics
      .fromTo(metrics, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: .3, stagger: .08 }, 2.3);

    // Animate conversion rate
    const convMetric = metrics[0];
    if (convMetric) {
      const val = { n: 0 };
      tl.fromTo(val, { n: 0 }, { n: 48, duration: .8, ease: 'power2.out', onUpdate: () => {
        convMetric.querySelector('.metric-value').textContent = '↑ ' + Math.round(val.n) + '%';
      } }, 2.4);
    }

    tl.to({}, { duration: .3 });
  }

  return tl;
}
