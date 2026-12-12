(() => {
  'use strict';
  const LANGS = ['ar', 'en', 'fr'];
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
  const q = new URLSearchParams(location.search).get('lang');
  let lang = [q, store('nova_site_lang'), (navigator.language || 'en').slice(0, 2)].find((l) => LANGS.includes(l)) || 'en';
  const li = () => LANGS.indexOf(lang);

  const S = {
    home: ['الرئيسية', 'Home', 'Accueil'], features: ['الخدمات والدروس', 'Services & lessons', 'Services et leçons'], offers: ['عروض الشركات', 'Business offers', 'Offres entreprises'], download: ['التحميل والاشتراك', 'Download & pricing', 'Télécharger et tarifs'],
    cta: ['جرّب مجاناً', 'Try it free', 'Essai gratuit'], lessons: ['شاهد الدروس', 'Watch the lessons', 'Voir les leçons'],
    heroKicker: ['نظام إدارة المتاجر والشركات', 'Store and business management', 'Gestion de commerce et d’entreprise'],
    heroA: ['كل تجارتك', 'Your whole business', 'Toute votre activité'], heroB: ['في برنامج واحد', 'in one program', 'dans un seul logiciel'],
    heroP: ['مبيعات ومخزون وفواتير وزبائن وشحن وموارد بشرية — بشرح مبسّط ومتحرك لكل خدمة، ويعمل حتى دون إنترنت.', 'Sales, stock, invoices, customers, shipping and HR — every service explained with a short animated lesson, and it keeps working offline.', 'Ventes, stock, factures, clients, livraison et RH — chaque service expliqué par une courte leçon animée, même hors ligne.'],
    statModules: ['خدمة رئيسية', 'core services', 'services'], statSubs: ['فرعاً مشروحاً', 'sections explained', 'rubriques expliquées'], statLang: ['لغات', 'languages', 'langues'], statPacks: ['حزمة دولة', 'country packs', 'packs pays'],
    allTitle: ['كل ما يقدمه البرنامج', 'Everything the program does', 'Tout ce que fait le logiciel'], allSub: ['اضغط على أي خدمة لتشاهد درسها خطوة بخطوة.', 'Pick a service to watch its step-by-step lesson.', 'Choisissez un service pour voir sa leçon.'],
    tourTitle: ['جولة قصيرة داخل التطبيق', 'A short tour inside the app', 'Petite visite de l’application'],
    howTitle: ['ابدأ في ثلاث خطوات', 'Start in three steps', 'Démarrez en trois étapes'],
    how1: ['حمّل النسخة', 'Get the app', 'Téléchargez'], how1p: ['اختر منصتك من صفحة التحميل.', 'Choose your platform on the download page.', 'Choisissez votre plateforme.'],
    how2: ['جرّب بحرية', 'Try freely', 'Essayez'], how2p: ['أدخل منتجاتك وابدأ البيع.', 'Add your products and start selling.', 'Ajoutez vos produits et vendez.'],
    how3: ['فعّل اشتراكك', 'Activate', 'Activez'], how3p: ['ادفع وأدخل السيريال داخل التطبيق.', 'Pay, then enter your serial in the app.', 'Payez puis saisissez votre clé.'],
    platforms: ['ويندوز · أندرويد · آيفون · الويب', 'Windows · Android · iOS · Web', 'Windows · Android · iOS · Web'],
    newBadge: ['جديد', 'New', 'Nouveau'], watch: ['شاهد الدرس', 'Watch lesson', 'Voir la leçon'], sections: ['فروع', 'sections', 'rubriques'],
    featTitle: ['دروس مبسّطة لكل خدمة وفرع', 'Simple lessons for every service and section', 'Des leçons simples pour chaque rubrique'], featSub: ['اختر خدمة، ثم تنقّل بين فروعها. فعّل التعليق الصوتي إن أحببت.', 'Pick a service, then move through its sections. Turn narration on if you like.', 'Choisissez un service puis parcourez ses rubriques. Activez la narration si vous voulez.'],
    search: ['ابحث عن خدمة أو فرع…', 'Search a service or section…', 'Rechercher un service…'], noResult: ['لا توجد نتيجة.', 'Nothing found.', 'Aucun résultat.'],
    prev: ['السابق', 'Previous', 'Précédent'], next: ['التالي', 'Next', 'Suivant'], playPause: ['تشغيل أو إيقاف', 'Play or pause', 'Lecture ou pause'], narration: ['تعليق صوتي', 'Narration', 'Narration'], fullscreen: ['ملء الشاشة', 'Full screen', 'Plein écran'],
    offTitle: ['عروض خاصة للشركات', 'Special offers for companies', 'Offres spéciales entreprises'], offSub: ['للشركات ومتعددة الفروع والموزعين.', 'For companies, multi-branch businesses and resellers.', 'Pour les entreprises, réseaux et revendeurs.'],
    offNone: ['لا توجد عروض منشورة حالياً. اطلب عرضاً مخصصاً لشركتك.', 'No offers are published right now. Request a tailored quote.', 'Aucune offre publiée pour le moment. Demandez un devis.'],
    offUntil: ['ينتهي في', 'Ends', 'Fin'], offTake: ['استفد من العرض', 'Get this offer', 'Profiter de l’offre'],
    quote: ['اطلب عرض سعر لشركتك', 'Request a company quote', 'Demandez un devis'], company: ['اسم الشركة', 'Company name', 'Société'], yourName: ['اسمك', 'Your name', 'Votre nom'], branches: ['عدد الفروع', 'Number of branches', 'Nombre de sites'], users: ['عدد المستخدمين', 'Number of users', 'Nombre d’utilisateurs'], need: ['ماذا تحتاج؟', 'What do you need?', 'Votre besoin'],
    sendMail: ['إرسال بالبريد', 'Send by email', 'Envoyer par e-mail'], sendWa: ['إرسال عبر واتساب', 'Send on WhatsApp', 'Envoyer par WhatsApp'], copy: ['نسخ الطلب', 'Copy request', 'Copier la demande'], copied: ['تم النسخ ✓', 'Copied ✓', 'Copié ✓'],
    noContact: ['ستُنشر وسيلة الاتصال قريباً. يمكنك الآن نسخ طلبك.', 'A contact address will be published soon. You can copy your request now.', 'Un contact sera publié bientôt. Vous pouvez copier votre demande.'],
    dlTitle: ['حمّل النسخة التجريبية', 'Download the trial', 'Téléchargez la version d’essai'], dlSub: ['النسخة نفسها تتحول إلى كاملة عند تفعيل الاشتراك.', 'The same install becomes the full version when you activate.', 'La même installation devient complète à l’activation.'],
    dlBtn: ['تحميل', 'Download', 'Télécharger'], open: ['افتح الآن', 'Open now', 'Ouvrir'], soon: ['قريباً', 'Coming soon', 'Bientôt'], version: ['الإصدار', 'Version', 'Version'],
    plans: ['الاشتراكات', 'Subscriptions', 'Abonnements'], plansNone: ['تُعلن الأسعار قريباً. اطلب عرض سعر وسنرد عليك.', 'Prices will be announced soon. Request a quote.', 'Tarifs bientôt annoncés. Demandez un devis.'], choose: ['اختر الخطة', 'Choose plan', 'Choisir'], free: ['مجاناً', 'Free', 'Gratuit'], trialDays: ['يوم تجربة', 'trial days', 'jours d’essai'],
    addons: ['ميزات إضافية: ادفع فقط مقابل ما تحتاجه', 'Add-ons: pay only for what you need', 'Modules : payez seulement l’utile'],
    pay: ['طرق الدفع', 'Payment methods', 'Moyens de paiement'], payNone: ['تظهر طرق الدفع هنا فور نشرها من لوحة التحكم.', 'Payment methods appear here once published.', 'Les moyens de paiement apparaîtront ici.'],
    activate: ['بعد الدفع تستلم سيريالاً بصيغة NOVA-XXXXX وتدخله في: الإعدادات ← الاشتراك.', 'After payment you receive a NOVA-XXXXX serial; enter it under Settings → Subscription.', 'Après paiement, saisissez votre clé NOVA-XXXXX dans Réglages → Abonnement.'],
    month: ['شهرياً', 'per month', 'par mois'], year: ['سنوياً', 'per year', 'par an'],
    withSound: ['شاهد الفيلم بالصوت', 'Watch with sound', 'Regarder avec le son'], realTab: ['من داخل التطبيق', 'Inside the app', 'Dans l’application'], animTab: ['شرح متحرك لكل فرع', 'Animated, section by section', 'Animation par rubrique'],
    screens: ['شاشات حقيقية من البرنامج', 'Real screens from the program', 'De vrais écrans du logiciel'], demoNote: ['البيانات الظاهرة بيانات تجريبية.', 'The data shown is sample data.', 'Les données affichées sont fictives.'], menu: ['القائمة', 'Menu', 'Menu'],
    foot: ['برنامج واحد لإدارة تجارتك.', 'One program to run your business.', 'Un logiciel pour gérer votre activité.'],
    interval_month: ['شهرياً', 'per month', 'par mois'],
    vidTitle: ['شاهد NOVA SHOP في 90 ثانية', 'See NOVA SHOP in 90 seconds', 'Découvrez NOVA SHOP en 90 secondes'],
    vidSub: ['كل الوحدات والميزات في فيلم واحد. اختر الصيغة واللغة، أو اقفز مباشرة إلى الوحدة التي تهمك.', 'Every module and feature in one film. Pick the format and language, or jump straight to the module you care about.', 'Tous les modules dans un seul film. Choisissez le format et la langue, ou allez directement au module qui vous intéresse.'],
    vidFull: ['🖥️ الفيلم الكامل', '🖥️ Full film', '🖥️ Film complet'], vidReel: ['📱 ريلز', '📱 Reels', '📱 Reels'],
    vidDl: ['⬇ تحميل الفيديو', '⬇ Download video', '⬇ Télécharger'], vidShare: ['↗ مشاركة', '↗ Share', '↗ Partager'], vidPlay: ['تشغيل الفيديو', 'Play video', 'Lire la vidéo'],
    callUs: ['اتصل بنا', 'Call us', 'Appelez-nous'], mailUs: ['راسلنا', 'Email us', 'Écrivez-nous'], toTop: ['إلى الأعلى', 'Back to top', 'Haut de page'],
    typeWords: ['نقطة بيع سريعة|مخزون ذكي|فواتير وزبائن|CRM متكامل|تجارة إلكترونية|موارد بشرية ورواتب|عروض وتخفيضات|تقارير فورية', 'Fast point of sale|Smart inventory|Invoices & customers|Full CRM|E-commerce|HR & payroll|Offers & discounts|Live reports', 'Caisse rapide|Stock intelligent|Factures et clients|CRM complet|E-commerce|RH et paie|Offres et remises|Rapports en direct'],
  };
  const t = (k) => (S[k] || [k, k, k])[li()];
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const https = (u) => { try { return new URL(u).protocol === 'https:' ? u : ''; } catch { return ''; } };
  const cfg = window.NOVA_SITE || {};
  const mods = window.NOVA_MODULES;
  const page = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  let live = { offers: [], videos: {}, plans: [], paymentMethods: [], supportContact: '', releases: {} };
  let cleanups = [];

  const videoFor = (id) => https(live.videos?.[id]?.[lang] || live.videos?.[id]?.default || '');
  // Recorded inside the app, narrated in the visitor's language.
  const clip = (id, ext = 'mp4') => `videos/${id}_${lang}.${ext}`;
  const vl = () => (lang === 'ar' ? 'ar' : 'en'); // the promo film exists in Arabic and English
  const player = (host, mod, opts = {}) => cleanups.push(window.NovaPlayer.mount(host, mod, { lang, li: li(), t, videoUrl: videoFor(mod.id), ...opts }));
  const money = (minor, cur) => { if (!Number(minor)) return t('free'); try { const f = new Intl.NumberFormat(lang === 'ar' ? 'ar-u-nu-latn' : lang, { style: 'currency', currency: cur }); return f.format(minor / 10 ** f.resolvedOptions().maximumFractionDigits); } catch { return `${minor / 100} ${cur}`; } };
  const pick = (o) => (typeof o === 'string' ? o : o?.[lang] || o?.en || o?.ar || o?.fr || '');

  function chrome() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const links = [['index.html', 'home'], ['features.html', 'features'], ['offers.html', 'offers'], ['download.html', 'download']];
    $('#nav').innerHTML = `<a class="logo" href="index.html"><img src="assets/icon.png" alt="" width="34" height="34">NOVA <b>SHOP</b></a>
      <button class="burger" aria-label="${t('menu')}" aria-expanded="false">☰</button>
      <nav>${links.map(([h, k]) => `<a href="${h}" ${page === k ? 'aria-current="page"' : ''}>${t(k)}</a>`).join('')}</nav>
      <div class="tools"><select aria-label="Language">${[['ar', 'العربية'], ['en', 'English'], ['fr', 'Français']].map(([v, n]) => `<option value="${v}" ${v === lang ? 'selected' : ''}>${n}</option>`).join('')}</select>
      <a class="btn sm" href="download.html">${t('cta')}</a></div>`;
    $('#nav select').onchange = (e) => { lang = e.target.value; store('nova_site_lang', lang); render(); };
    $('#nav .burger').onclick = (e) => e.currentTarget.setAttribute('aria-expanded', String($('#nav').classList.toggle('open')));
    $('#foot').innerHTML = `<div><b>NOVA SHOP</b><p>${t('foot')}</p></div><div>${links.map(([h, k]) => `<a href="${h}">${t(k)}</a>`).join('')}</div><div>© ${new Date().getFullYear()} NOVA SHOP</div>`;
  }

  const moduleCards = () => mods.map((m, n) => `<a class="mcard reveal tilt" style="--accent:${m.color};--d:${(n % 4) * .08}s" href="features.html#${m.id}">
    <span class="thumb"><img src="${clip(m.id, 'jpg')}" alt="" loading="lazy"></span><span class="ico">${m.icon}</span>${m.isNew ? `<em class="new">${t('newBadge')}</em>` : ''}<h3>${m.name[li()]}</h3><p>${m.tag[li()]}</p>
    <small>${m.subs.length} ${t('sections')} · ▶ ${t('watch')}</small></a>`).join('');

  const offerCards = () => live.offers.map((o) => `<article class="offer reveal tilt">${o.badge ? `<em class="ribbon">${esc(o.badge)}</em>` : ''}<h3>${esc(pick(o.title))}</h3><p>${esc(pick(o.body))}</p>
    ${o.endsAt ? `<small>⏳ ${t('offUntil')} ${esc(new Date(o.endsAt).toLocaleDateString(lang === 'ar' ? 'ar-u-nu-latn' : lang))}</small>` : ''}
    <a class="btn" href="${esc(https(o.ctaUrl) || 'offers.html#quote')}">${t('offTake')}</a></article>`).join('');

  const pages = {
    home(main) {
      const subs = mods.reduce((n, m) => n + m.subs.length, 0);
      main.innerHTML = `<section class="hero"><div class="herotext"><span class="kicker">${t('heroKicker')}</span><h1>${t('heroA')}<span class="grad">${t('heroB')}</span></h1><p class="typeline">✓ <span id="typer" class="typer"></span></p><p>${t('heroP')}</p>
        <div class="actions"><a class="btn big" href="download.html">⬇ ${t('cta')}</a><a class="btn big ghost" href="features.html">▶ ${t('lessons')}</a></div><small>${t('platforms')}</small></div>
        <div class="heroart"><div class="film"><video id="promo" src="videos/novashop_${vl()}.mp4" poster="videos/novashop_${vl()}.jpg" autoplay muted loop playsinline preload="metadata"></video><button class="btn sound">🔊 ${t('withSound')}</button></div></div></section>
        <div class="marquee" aria-hidden="true"><div>${[...mods, ...mods].map((m) => `<span>${m.icon} ${m.name[li()]}</span>`).join('')}</div></div>
        <section class="stats">${[[mods.length, 'statModules'], [subs, 'statSubs'], [3, 'statLang'], [22, 'statPacks']].map(([n, k]) => `<div class="reveal"><b data-to="${n}">0</b><span>${t(k)}</span></div>`).join('')}</section>
        <section id="showcase" data-fmt="full"><h2 class="reveal">${t('vidTitle')}</h2><p class="sub reveal">${t('vidSub')}</p>
          <div class="vtabs"><div class="seg"><button data-fmt="full" aria-pressed="true">${t('vidFull')}</button><button data-fmt="reel" aria-pressed="false">${t('vidReel')}</button></div>
          <div class="seg"><button data-vl="ar" aria-pressed="false">العربية</button><button data-vl="en" aria-pressed="false">English</button></div></div>
          <div class="vwrap"><div class="screen2"><video controls playsinline preload="metadata"></video><button class="bigplay" aria-label="${t('vidPlay')}">▶</button></div>
          <div class="vside"><div class="chapters2"></div><div class="vacts"><a class="btn ghost dlvid" download>${t('vidDl')}</a><button class="btn ghost sharevid">${t('vidShare')}</button></div></div></div></section>
        ${live.offers.length ? `<section><h2 class="reveal">${t('offTitle')}</h2><div class="offers">${offerCards()}</div></section>` : ''}
        <section><h2 class="reveal">${t('allTitle')}</h2><p class="sub reveal">${t('allSub')}</p><div class="mgrid">${moduleCards()}</div></section>
        <section><h2 class="reveal">${t('screens')}</h2><p class="sub reveal">${t('demoNote')}</p><div class="rail"><div>${[...mods, ...mods].map((m) => `<a href="features.html#${m.id}"><img src="${clip(m.id, 'jpg')}" alt="${m.name[li()]}" loading="lazy"></a>`).join('')}</div></div></section>
        <section><h2 class="reveal">${t('howTitle')}</h2><div class="steps">${[1, 2, 3].map((n) => `<div class="step reveal" style="--d:${n * .12}s"><i>${n}</i><h3>${t('how' + n)}</h3><p>${t(`how${n}p`)}</p></div>`).join('')}</div></section>
        <section class="band reveal"><h2>${t('offTitle')}</h2><p>${t('offSub')}</p><a class="btn big" href="offers.html">${t('quote')}</a></section>`;
      const film = $('#promo');
      $('.sound').onclick = (e) => { film.muted = false; film.loop = false; film.controls = true; film.currentTime = 0; film.play(); e.currentTarget.remove(); };
    },

    features(main) {
      main.innerHTML = `<section class="head"><h1>${t('featTitle')}</h1><p class="sub">${t('featSub')}</p></section>
        <section class="lab"><aside><input type="search" id="find" placeholder="${t('search')}" aria-label="${t('search')}"><div id="list"></div></aside>
        <div class="viewer"><div id="lesson"></div><div id="detail"></div></div></section>`;
      let stop = null, mode = 'real';
      const current = () => mods.find((m) => m.id === location.hash.slice(1)) || mods[0];
      const list = (term = '') => {
        const f = term.trim().toLowerCase();
        const hit = mods.filter((m) => !f || [m.name, m.tag, ...m.subs.flatMap((s) => [s[1], s[2]])].some((x) => x.join(' ').toLowerCase().includes(f)));
        $('#list').innerHTML = hit.map((m) => `<a href="#${m.id}" class="${m.id === current().id ? 'on' : ''}" style="--accent:${m.color}"><span>${m.icon}</span>${m.name[li()]}${m.isNew ? `<em class="new">${t('newBadge')}</em>` : ''}</a>`).join('') || `<p class="sub">${t('noResult')}</p>`;
      };
      const open = () => {
        const m = current(); stop?.(); stop = null;
        const box = $('#lesson');
        box.innerHTML = `<div class="modes">${['real', 'anim'].map((k) => `<button data-mode="${k}" aria-pressed="${mode === k}">${k === 'real' ? '🎬' : '✨'} ${t(k + 'Tab')}</button>`).join('')}</div><div id="stagebox"></div>`;
        const host = $('#stagebox');
        if (mode === 'anim' || videoFor(m.id)) stop = window.NovaPlayer.mount(host, m, { lang, li: li(), t, videoUrl: mode === 'real' ? videoFor(m.id) : '' });
        else {
          host.innerHTML = `<div class="film"><video src="${clip(m.id)}" poster="${clip(m.id, 'jpg')}" controls playsinline preload="metadata" aria-label="${m.name[li()]}"></video></div><p class="note">${t('demoNote')}</p>`;
          if (navigator.userActivation?.hasBeenActive) $('video', host).play().catch(() => {});
        }
        box.onclick = (e) => { const b = e.target.closest('[data-mode]'); if (b) { mode = b.dataset.mode; open(); } };
        $('#detail').innerHTML = `<h2>${m.icon} ${m.name[li()]}</h2><p class="sub">${m.tag[li()]}</p><div class="sublist">${m.subs.map((s, n) => `<button class="subcard" data-go="${n}" style="--accent:${m.color};--d:${n * .05}s"><i>${n + 1}</i><b>${s[1][li()]}</b><p>${s[2][li()]}</p></button>`).join('')}</div>`;
        list($('#find').value);
      };
      $('#detail').onclick = (e) => { const b = e.target.closest('[data-go]'); if (!b) return; if (mode !== 'anim') { mode = 'anim'; open(); }
        const c = $(`#lesson [data-n="${b.dataset.go}"]`); c?.click(); $('#lesson').scrollIntoView({ behavior: 'smooth' }); };
      $('#find').oninput = (e) => list(e.target.value);
      const onHash = () => { open(); $('#lesson').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
      addEventListener('hashchange', onHash);
      cleanups.push(() => { stop?.(); removeEventListener('hashchange', onHash); });
      open();
    },

    offers(main) {
      const email = cfg.contactEmail || (/^[^\s@]+@[^\s@]+$/.test(live.supportContact) ? live.supportContact : '');
      const wa = String(cfg.contactWhatsapp || (/^\+?[\d\s()-]{8,20}$/.test(live.supportContact) ? live.supportContact : '')).replace(/\D/g, '');
      main.innerHTML = `<section class="head"><h1>${t('offTitle')}</h1><p class="sub">${t('offSub')}</p></section>
        <section>${live.offers.length ? `<div class="offers">${offerCards()}</div>` : `<p class="empty reveal">🎁 ${t('offNone')}</p>`}</section>
        <section id="quote"><h2 class="reveal">${t('quote')}</h2><form class="form reveal">
        <label>${t('company')}<input name="company" required></label><label>${t('yourName')}<input name="yourName" required></label>
        <label>${t('branches')}<input name="branches" type="number" min="1"></label><label>${t('users')}<input name="users" type="number" min="1"></label>
        <label class="wide">${t('need')}<textarea name="need" rows="4"></textarea></label>
        <div class="wide actions">${email ? `<button class="btn" data-send="mail">✉ ${t('sendMail')}</button>` : ''}${wa ? `<button class="btn" data-send="wa">💬 ${t('sendWa')}</button>` : ''}<button class="btn ghost" data-send="copy">⧉ ${t('copy')}</button></div>
        ${!email && !wa ? `<p class="wide sub">${t('noContact')}</p>` : ''}</form></section>`;
      $('form', main).onsubmit = async (e) => {
        e.preventDefault();
        const how = e.submitter?.dataset.send;
        const data = new FormData(e.target);
        const body = ['company', 'yourName', 'branches', 'users', 'need'].map((k) => `${t(k)}: ${data.get(k) || '-'}`).join('\n');
        if (how === 'mail') location.href = `mailto:${email}?subject=${encodeURIComponent('NOVA SHOP — ' + t('quote'))}&body=${encodeURIComponent(body)}`;
        else if (how === 'wa') window.open(`https://wa.me/${wa}?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
        else { try { await navigator.clipboard.writeText(body); e.submitter.textContent = t('copied'); } catch { prompt(t('copy'), body); } }
      };
    },

    download(main) {
      const dl = [['windows', '🪟', 'Windows'], ['android', '🤖', 'Android'], ['ios', '🍎', 'iOS'], ['web', '🌐', 'Web']];
      const addons = ['smartstock', 'ecommerce', 'hr', 'money', 'reports', 'loyalty', 'branches', 'sales', 'automation'].map((id) => mods.find((m) => m.id === id));
      const plans = live.plans.filter((p) => !String(p.code).startsWith('addon-'));
      const addonPlans = live.plans.filter((p) => String(p.code).startsWith('addon-'));
      main.innerHTML = `<section class="head"><h1>${t('dlTitle')}</h1><p class="sub">${t('dlSub')}</p></section>
        <section class="dls">${dl.map(([k, ico, name], n) => { const r = live.releases[k]; const url = https(r?.downloadUrl) || https(cfg.downloads?.[k]); return `<div class="dl reveal tilt" style="--d:${n * .1}s"><span class="ico">${ico}</span><h3>${name}</h3><small>${r?.version ? `${t('version')} ${esc(r.version)}` : '&nbsp;'}</small>${url ? `<a class="btn" href="${esc(url)}" rel="noopener">⬇ ${t(k === 'web' ? 'open' : 'dlBtn')}</a>` : `<span class="btn off">${t('soon')}</span>`}${r?.checksumSha256 ? `<code title="SHA-256">${esc(r.checksumSha256)}</code>` : ''}</div>`; }).join('')}</section>
        <section><h2 class="reveal">${t('plans')}</h2>${plans.length ? `<div class="plans">${plans.map((p) => `<article class="plan reveal tilt"><h3>${esc(p.name)}</h3><div class="price">${esc(money(p.price_minor, p.currency))}<small>${p.billing_interval === 'month' ? t('month') : p.billing_interval === 'year' ? t('year') : ''}</small></div><p>${esc(p.description || '')}</p>${p.trial_days ? `<small>🎁 ${Number(p.trial_days)} ${t('trialDays')}</small>` : ''}<a class="btn" href="#pay">${t('choose')}</a></article>`).join('')}</div>` : `<p class="empty reveal">💳 ${t('plansNone')} <a href="offers.html#quote">${t('quote')}</a></p>`}</section>
        <section><h2 class="reveal">${t('addons')}</h2><div class="chips">${addonPlans.length ? addonPlans.map((p) => `<span class="chip reveal">${esc(p.name)} · <b>${esc(money(p.price_minor, p.currency))}</b></span>`).join('') : addons.map((m) => `<a class="chip reveal" href="features.html#${m.id}">${m.icon} ${m.name[li()]}</a>`).join('')}</div></section>
        <section id="pay"><h2 class="reveal">${t('pay')}</h2>${live.paymentMethods.length ? `<div class="plans">${live.paymentMethods.map((p) => `<article class="plan reveal"><h3>${esc(p.name)}</h3><p>${esc(p.instructions)}</p><code>${esc(p.account_details)}</code></article>`).join('')}</div>` : `<p class="empty reveal">🏦 ${t('payNone')}</p>`}<p class="note reveal">🔑 ${t('activate')}</p></section>`;
    },
  };

  function effects() {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      const n = e.target.querySelector('[data-to]');
      if (n) { const to = +n.dataset.to, t0 = performance.now(); const f = (now) => { const p = Math.min(1, (now - t0) / 1200); n.textContent = Math.round(to * p); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());
    document.querySelectorAll('.tilt').forEach((c) => {
      c.onpointermove = (e) => { if (e.pointerType !== 'mouse') return; const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.style.setProperty('--rx', `${(0.5 - y) * 8}deg`); c.style.setProperty('--ry', `${(x - 0.5) * 8}deg`); c.style.setProperty('--mx', `${x * 100}%`); c.style.setProperty('--my', `${y * 100}%`); };
      c.onpointerleave = () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); };
    });
  }

  /* Animated particle network behind every page. */
  function background() {
    const c = $('#bg'); if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const x = c.getContext('2d'); let w, h, pts, mouse = { x: -999, y: -999 };
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; pts = Array.from({ length: Math.min(80, Math.round(w * h / 18000)) }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, c: i % 3 ? '0,160,157' : '178,110,160' })); };
    addEventListener('resize', size); addEventListener('pointermove', (e) => { mouse = { x: e.clientX, y: e.clientY }; }); size();
    const draw = () => {
      x.clearRect(0, 0, w, h);
      pts.forEach((p, i) => {
        p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h;
        x.fillStyle = `rgba(${p.c},.7)`; x.beginPath(); x.arc(p.x, p.y, 1.8, 0, 7); x.fill();
        for (let j = i + 1; j < pts.length; j++) { const o = pts[j], d = Math.hypot(p.x - o.x, p.y - o.y); if (d < 120) { x.strokeStyle = `rgba(${p.c},${(1 - d / 120) * .22})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(o.x, o.y); x.stroke(); } }
        const m = Math.hypot(p.x - mouse.x, p.y - mouse.y); if (m < 170) { x.strokeStyle = `rgba(${p.c},${(1 - m / 170) * .55})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(mouse.x, mouse.y); x.stroke(); }
      });
      requestAnimationFrame(draw);
    };
    draw();
  }

  function render() {
    cleanups.forEach((f) => f()); cleanups = [];
    chrome();
    document.title = `NOVA SHOP — ${t(page)}`;
    pages[page]($('#main'));
    effects();
    window.NovaFX?.init({ lang, li: li(), t, words: t('typeWords').split('|') });
  }

  async function loadLive() {
    const base = https(cfg.apiBase) || (/^http:\/\/localhost(:\d+)?$/.test(cfg.apiBase) ? cfg.apiBase : '');
    if (!base) return;
    const get = (p) => fetch(`${base.replace(/\/+$/, '')}/api/ops${p}`, { signal: AbortSignal.timeout(20000) }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    const [shop, win, and, ios, web] = await Promise.all([get('/storefront'), ...['windows', 'android', 'ios', 'web'].map((p) => get(`/releases/latest?platform=${p}`))]);
    if (!shop && !win) return;
    live = { offers: shop?.offers || [], videos: shop?.videos || {}, plans: shop?.plans || [], paymentMethods: shop?.paymentMethods || [], supportContact: shop?.supportContact || '', releases: { windows: win, android: and, ios, web } };
    render();
  }


  render(); background(); loadLive();
})();
