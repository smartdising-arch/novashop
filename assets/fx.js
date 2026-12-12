/* NOVA SHOP — interactive layer: smooth scroll, scroll-driven animations, video showcase,
   magnetic buttons, cursor spotlight, typewriter, confetti, contact dock.
   Uses GSAP + ScrollTrigger, Lenis and canvas-confetti (assets/vendor, MIT/standard licences) when present;
   every effect degrades gracefully without them and respects prefers-reduced-motion. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let lenis = null, offs = [];
  const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); offs.push(() => el.removeEventListener(ev, fn, o)); };

  // Chapter start times (seconds) of the 94-second film, the same in every language and format.
  const CH = [
    ['🚀', 0, ['المقدمة', 'Intro', 'Intro']], ['🛒', 6, ['نقطة البيع', 'Point of Sale', 'Point de vente']],
    ['📦', 11.1, ['المخزون والمستودعات', 'Inventory & warehouses', 'Stock et entrepôts']], ['🧠', 16.2, ['المخزون الذكي', 'Smart stock', 'Stock intelligent']],
    ['🧾', 21.3, ['المبيعات والفواتير', 'Sales & invoices', 'Ventes et factures']], ['🤝', 26.4, ['إدارة العملاء CRM', 'CRM', 'CRM']],
    ['🚚', 33.9, ['التجارة الإلكترونية', 'E-commerce', 'E-commerce']], ['🏭', 39.6, ['المشتريات والموردون', 'Purchases & suppliers', 'Achats et fournisseurs']],
    ['💰', 44.4, ['الصندوق والمالية', 'Cash & finance', 'Caisse et finances']], ['📊', 49.5, ['التقارير', 'Reports', 'Rapports']],
    ['🏬', 54.3, ['الفروع والمستخدمون', 'Branches & users', 'Sites et utilisateurs']], ['👥', 59.1, ['الموارد البشرية', 'HR', 'RH']],
    ['🏷️', 64.8, ['العروض والتخفيضات', 'Offers & discounts', 'Offres et remises']], ['⚡', 69.9, ['الأتمتة والذكاء الاصطناعي', 'Automation & AI', 'Automatisation et IA']],
    ['☁️', 74.7, ['المنصة والسحابة', 'Platform & cloud', 'Plateforme et cloud']], ['📱', 79.8, ['تطبيقات الهاتف', 'Mobile apps', 'Applications mobiles']],
    ['🎁', 87.8, ['ابدأ مجاناً', 'Start free', 'Commencez']]];

  // ---------- smooth scroll ----------
  function smooth() {
    if (reduce || lenis || !window.Lenis) return;
    lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) { lenis.on('scroll', window.ScrollTrigger.update); window.gsap.ticker.add((t) => lenis.raf(t * 1000)); window.gsap.ticker.lagSmoothing(0); }
    else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
    document.documentElement.classList.add('lenis');
  }

  // ---------- chrome that lives outside #main ----------
  function chromeOnce(t) {
    if (!$('#scrollbar')) document.body.insertAdjacentHTML('afterbegin', '<div id="scrollbar" aria-hidden="true"></div><div id="spot" aria-hidden="true"></div>');
    let dock = $('#dock');
    if (!dock) { document.body.insertAdjacentHTML('beforeend', '<div id="dock"></div>'); dock = $('#dock'); }
    const c = window.NOVA_SITE || {};
    const tel = (c.contactPhone || '').replace(/[^\d+]/g, '');
    dock.innerHTML = `${tel ? `<a href="tel:${tel}" aria-label="${t('callUs')}" title="${t('callUs')}">📞</a>` : ''}
      ${c.contactEmail ? `<a href="mailto:${c.contactEmail}" aria-label="${t('mailUs')}" title="${t('mailUs')}">✉️</a>` : ''}
      <button class="top" aria-label="${t('toTop')}" title="${t('toTop')}">↑</button>`;
    $('.top', dock).onclick = () => (lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: 'smooth' }));
  }
  function scrollUi() {
    const bar = $('#scrollbar'), dock = $('#dock');
    const f = () => { const h = document.documentElement.scrollHeight - innerHeight; const p = h > 0 ? scrollY / h : 0;
      bar.style.transform = `scaleX(${p})`; dock.classList.toggle('show', scrollY > 500); $('#nav')?.classList.toggle('scrolled', scrollY > 20); };
    on(window, 'scroll', f, { passive: true }); f();
  }

  // ---------- cursor spotlight + magnetic buttons ----------
  function pointer() {
    if (!fine || reduce) return;
    const spot = $('#spot');
    on(window, 'pointermove', (e) => { spot.style.setProperty('--x', e.clientX + 'px'); spot.style.setProperty('--y', e.clientY + 'px'); spot.classList.add('on'); }, { passive: true });
    $$('.btn').forEach((b) => {
      on(b, 'pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`; });
      on(b, 'pointerleave', () => { b.style.translate = ''; });
    });
  }

  // ---------- typewriter in the hero ----------
  function typewriter(words) {
    const el = $('#typer'); if (!el || !words?.length) return;
    if (reduce) { el.textContent = words[0]; return; }
    let w = 0, i = 0, del = false, timer;
    const step = () => { const s = words[w]; i += del ? -1 : 1; el.textContent = s.slice(0, i);
      let d = del ? 35 : 75; if (!del && i === s.length) { del = true; d = 1500; } else if (del && i === 0) { del = false; w = (w + 1) % words.length; d = 300; }
      timer = setTimeout(step, d); };
    step(); offs.push(() => clearTimeout(timer));
  }

  // ---------- confetti on calls to action ----------
  function confetti() {
    $$('a.btn[href="download.html"], a.btn[href^="download"]').forEach((a) => on(a, 'click', (e) => {
      if (reduce || !window.confetti) return;
      const r = a.getBoundingClientRect();
      window.confetti({ particleCount: 90, spread: 75, startVelocity: 38, origin: { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight }, colors: ['#7c4dff', '#00a09d', '#ec4899', '#facc15', '#2563eb'] });
      if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); setTimeout(() => { location.href = a.href; }, 650); }
    }));
  }

  // ---------- video showcase ----------
  function showcase(ctx) {
    const box = $('#showcase'); if (!box) return;
    const st = { fmt: 'full', vl: ctx.lang === 'ar' ? 'ar' : 'en' };
    const vid = $('video', box), chap = $('.chapters2', box), li = ctx.li;
    const src = () => `videos/${st.fmt === 'full' ? 'novashop' : 'reel'}_${st.vl}`;
    chap.innerHTML = CH.map(([ic, s, n], k) => `<button data-t="${s}" style="--d:${k * 0.03}s"><i>${ic}</i><span>${n[li]}</span><small>${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}</small></button>`).join('');
    const load = (keep) => {
      const tcur = keep ? vid.currentTime : 0, playing = keep && !vid.paused;
      box.dataset.fmt = st.fmt; vid.poster = src() + '.jpg'; vid.src = src() + '.mp4';
      $('.dlvid', box).href = src() + '.mp4';
      $$('[data-fmt]', box).forEach((b) => b.setAttribute('aria-pressed', b.dataset.fmt === st.fmt));
      $$('[data-vl]', box).forEach((b) => b.setAttribute('aria-pressed', b.dataset.vl === st.vl));
      vid.addEventListener('loadedmetadata', () => { if (tcur) vid.currentTime = tcur; if (playing) vid.play().catch(() => {}); }, { once: true });
    };
    on(box, 'click', (e) => {
      const f = e.target.closest('[data-fmt]'), l = e.target.closest('[data-vl]'), c = e.target.closest('[data-t]'), p = e.target.closest('.bigplay');
      if (f && f.dataset.fmt !== st.fmt) { st.fmt = f.dataset.fmt; load(true); }
      if (l && l.dataset.vl !== st.vl) { st.vl = l.dataset.vl; load(true); }
      if (c) { vid.currentTime = +c.dataset.t; vid.muted = false; vid.play().catch(() => {}); }
      if (p) { vid.muted = false; vid.play().catch(() => {}); }
    });
    on(vid, 'play', () => box.classList.add('playing')); on(vid, 'pause', () => box.classList.remove('playing'));
    on(vid, 'timeupdate', () => { let k = 0; CH.forEach((c, i) => { if (vid.currentTime >= c[1]) k = i; });
      $$('button', chap).forEach((b, i) => b.classList.toggle('on', i === k)); });
    const share = $('.sharevid', box);
    if (navigator.share) on(share, 'click', () => navigator.share({ title: 'NOVA SHOP', text: ctx.t('vidTitle'), url: location.origin + location.pathname.replace(/[^/]*$/, '') + src() + '.mp4' }).catch(() => {}));
    else share.remove();
    load(false);
    // pause any video that scrolls out of view
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (!en.isIntersecting && !en.target.paused && en.target.id !== 'promo') en.target.pause(); }), { threshold: 0.15 });
    io.observe(vid); offs.push(() => io.disconnect());
  }

  // ---------- scroll-driven animation (GSAP) ----------
  function scrollAnims() {
    const g = window.gsap, ST = window.ScrollTrigger; if (!g || !ST || reduce) return;
    g.registerPlugin(ST);
    ST.getAll().forEach((s) => s.kill());
    const art = $('.heroart'); if (art) g.to(art, { yPercent: 12, scale: 0.94, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    const ht = $('.herotext'); if (ht) g.to(ht, { yPercent: -10, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    $$('main h2').forEach((h) => g.fromTo(h, { backgroundSize: '0% 6px' }, { backgroundSize: '100% 6px', ease: 'none', scrollTrigger: { trigger: h, start: 'top 85%', end: 'top 55%', scrub: true } }));
    const sc = $('#showcase .screen2'); if (sc) g.fromTo(sc, { rotateX: 18, scale: 0.88, y: 60 }, { rotateX: 0, scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: '#showcase', start: 'top 95%', end: 'top 35%', scrub: true } });
    const rail = $('.rail > div'); if (rail) g.to(rail, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: '.rail', start: 'top bottom', end: 'bottom top', scrub: true } });
    $$('.steps .step').forEach((s, i) => g.fromTo(s, { y: 80, rotate: i % 2 ? 4 : -4 }, { y: 0, rotate: 0, scrollTrigger: { trigger: '.steps', start: 'top 90%', end: 'top 50%', scrub: true } }));
    ST.refresh();
  }

  function init(ctx) {
    offs.forEach((f) => f()); offs = [];
    smooth(); chromeOnce(ctx.t); scrollUi(); pointer(); confetti(); showcase(ctx);
    typewriter(ctx.words); requestAnimationFrame(scrollAnims);
  }
  window.NovaFX = { init };
})();
