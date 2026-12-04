/* Motion-graphics lesson player: each sub-section is an animated scene of the app screen,
   with captions, chapters and optional narration. A real recording replaces it when a
   video URL is published from NOVA Control. */
(() => {
  'use strict';
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const bar = (w) => `<i class="ln" style="width:${w}%"></i>`;
  const d = (i, s = 0.12) => `style="--d:${(i * s).toFixed(2)}s"`;
  const TILE = ['☕', '🥐', '🧃', '🍫', '🧴', '🥫', '🍎', '🧀'];

  const SCENES = {
    pos: () => `<div class="sc sc-pos"><div class="grid">${rep(8, (i) => `<div class="tile pop ${i === 2 ? 'hit' : ''}" ${d(i, .07)}><b>${TILE[i]}</b>${bar(60)}</div>`)}</div>
      <div class="cart">${rep(3, (i) => `<div class="row slide" ${d(i + 7, .2)}>${bar(55)}${bar(18)}</div>`)}<div class="total pop" style="--d:2.2s"><span data-count="1250">0</span></div><div class="btn pulse">✓</div></div><div class="scan"></div></div>`,
    cash: () => `<div class="sc sc-cash"><div class="register pop"><div class="screen"><span data-count="4860">0</span></div><div class="keys">${rep(12, (i) => `<i class="pop" ${d(i, .05)}></i>`)}</div></div>
      <div class="coins">${rep(9, (i) => `<b class="coin" ${d(i, .22)}>●</b>`)}</div><div class="ok pop" style="--d:2.4s">✓</div></div>`,
    doc: () => `<div class="sc sc-doc"><div class="printer"></div><div class="paper">${bar(40)}${rep(6, (i) => `<div class="row slide" ${d(i + 2, .22)}>${bar(50 - i * 3)}${bar(16)}</div>`)}<div class="qr pop" style="--d:2.3s">${rep(25, (i) => `<i class="${(i * 7) % 3 ? 'on' : ''}"></i>`)}</div></div><div class="ok pop" style="--d:2.8s">✓</div></div>`,
    table: () => `<div class="sc sc-table"><div class="search pop">🔍 <i class="typing"></i></div>${rep(5, (i) => `<div class="tr slide ${i === 2 ? 'focus' : ''}" ${d(i + 1, .18)}><b></b>${bar(30)}${bar(22)}${bar(12)}<em class="${i % 3 === 1 ? 'w' : ''}"></em></div>`)}</div>`,
    alert: () => `<div class="sc sc-table">${rep(4, (i) => `<div class="tr slide ${i === 1 ? 'danger' : ''}" ${d(i, .18)}><b></b>${bar(34)}${bar(20)}${bar(14)}<em class="${i === 1 ? 'w' : ''}"></em></div>`)}<div class="toastx pop" style="--d:1.4s"><span class="bell">🔔</span>${bar(60)}</div></div>`,
    flow: () => `<div class="sc sc-flow"><svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet"><path class="draw" d="M90 150 C180 40 240 40 300 150 S420 260 510 150"/><circle class="packet" r="9"><animateMotion dur="2.6s" repeatCount="indefinite" path="M90 150 C180 40 240 40 300 150 S420 260 510 150"/></circle></svg>
      ${['📥', '⚙️', '✅'].map((e, i) => `<div class="node pop n${i}" ${d(i, .6)}>${e}</div>`).join('')}</div>`,
    chart: () => `<div class="sc sc-chart"><div class="kpis">${[820, 64, 312].map((n, i) => `<div class="kpi pop" ${d(i, .15)}><span data-count="${n}">0</span>${bar(60)}</div>`).join('')}</div>
      <div class="bars">${[35, 52, 44, 70, 61, 83, 76, 96].map((h, i) => `<i class="grow" style="--h:${h}%;--d:${i * .12}s"></i>`).join('')}<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline class="draw" points="3,70 16,55 29,61 42,38 55,45 68,22 81,28 97,6"/></svg></div></div>`,
    cards: () => `<div class="sc sc-cards">${['👤', '🏢', '⭐', '🎯', '💼', '📌'].map((e, i) => `<div class="cardx flip" ${d(i, .18)}><b>${e}</b>${bar(70)}${bar(45)}</div>`).join('')}</div>`,
    kanban: () => `<div class="sc sc-kan">${rep(3, (c) => `<div class="col"><h6></h6>${rep(3 - c, (i) => `<div class="k pop" ${d(c * 2 + i, .13)}>${bar(75)}${bar(40)}</div>`)}</div>`)}<div class="k mover">${bar(75)}${bar(40)}<b>★</b></div></div>`,
    calendar: () => `<div class="sc sc-cal">${rep(28, (i) => `<i class="pop ${[3, 9, 10, 11, 18, 24].includes(i) ? 'ev' : ''}" ${d(i, .035)}>${i + 1}</i>`)}</div>`,
    chat: () => `<div class="sc sc-chat">${[0, 1, 0, 1].map((m, i) => `<div class="msg ${m ? 'me' : ''} pop" ${d(i, .65)}>${bar(m ? 70 : 90)}${bar(50)}</div>`).join('')}<div class="dots"><i></i><i></i><i></i></div></div>`,
    phone: () => `<div class="sc sc-phone"><div class="phone pop">${rep(4, (i) => `<div class="row slide" ${d(i + 2, .25)}><b></b>${bar(55)}</div>`)}<div class="btn pulse">➤</div></div><div class="fly">✉️</div><div class="desk pop" style="--d:2.3s">🖥️ ✓</div></div>`,
    map: () => `<div class="sc sc-map"><svg viewBox="0 0 600 300"><path class="road" d="M20 250 L150 200 L210 90 L360 120 L430 220 L580 60"/><path class="draw" d="M20 250 L150 200 L210 90 L360 120 L430 220 L580 60"/><circle class="packet" r="10"><animateMotion dur="3.4s" repeatCount="indefinite" path="M20 250 L150 200 L210 90 L360 120 L430 220 L580 60"/></circle></svg>
      ${[[25, 66], [35, 30], [60, 40], [93, 20]].map(([x, y], i) => `<b class="pin drop" style="left:${x}%;top:${y}%;--d:${i * .5}s">📍</b>`).join('')}</div>`,
  };

  function countUp(root) {
    root.querySelectorAll('[data-count]').forEach((el) => {
      const to = Number(el.dataset.count); const t0 = performance.now();
      const step = (t) => { const p = Math.min(1, (t - t0) / 1800); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1 && el.isConnected) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }

  const SPEECH = { ar: 'ar-SA', en: 'en-US', fr: 'fr-FR' };
  const DURATION = 6000;

  /** Mounts a lesson for `mod` into `host`. Returns a destroy function. */
  function mount(host, mod, { lang, li, t, videoUrl, autoplay = true, compact = false }) {
    if (videoUrl) { host.innerHTML = ''; host.appendChild(videoElement(videoUrl, mod.name[li])); return () => {}; }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0, playing = autoplay && !reduced, elapsed = 0, last = null, raf = 0, voice = false, visible = false;
    host.innerHTML = `<div class="player" style="--accent:${mod.color}">
      <div class="win"><span></span><span></span><span></span><em>NOVA SHOP · ${mod.name[li]}</em></div>
      <div class="stage" aria-hidden="true"></div>
      <div class="caption" aria-live="polite"><b></b><p></p></div>
      <div class="progress">${mod.subs.map(() => '<i><u></u></i>').join('')}</div>
      <div class="controls"><button data-a="prev" aria-label="${t('prev')}">⏮</button><button data-a="play" aria-label="${t('playPause')}"></button><button data-a="next" aria-label="${t('next')}">⏭</button>
        <span class="count"></span><button data-a="voice" aria-pressed="false">🔈 ${t('narration')}</button><button data-a="full" aria-label="${t('fullscreen')}">⛶</button></div>
      ${compact ? '' : `<div class="chapters">${mod.subs.map((s, n) => `<button data-n="${n}"><i>${n + 1}</i>${s[1][li]}</button>`).join('')}</div>`}</div>`;
    const el = host.firstElementChild;
    const stage = el.querySelector('.stage'), cap = el.querySelector('.caption');
    const segs = [...el.querySelectorAll('.progress i')];

    const speak = () => {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      if (!voice || !playing) return;
      const s = mod.subs[i]; const u = new SpeechSynthesisUtterance(`${s[1][li]}. ${s[2][li]}`);
      u.lang = SPEECH[lang]; speechSynthesis.speak(u);
    };
    const show = (n) => {
      i = (n + mod.subs.length) % mod.subs.length; elapsed = 0;
      const s = mod.subs[i];
      stage.innerHTML = (SCENES[s[0]] || SCENES.table)() + '<div class="cursor">➤</div>';
      countUp(stage);
      cap.querySelector('b').textContent = s[1][li]; cap.querySelector('p').textContent = s[2][li];
      cap.classList.remove('in'); void cap.offsetWidth; cap.classList.add('in');
      segs.forEach((g, k) => { g.firstChild.style.width = k < i ? '100%' : '0'; });
      el.querySelector('.count').textContent = `${i + 1} / ${mod.subs.length}`;
      el.querySelectorAll('.chapters button').forEach((b, k) => b.classList.toggle('on', k === i));
      speak();
    };
    const paint = () => { el.classList.toggle('paused', !playing); el.querySelector('[data-a=play]').textContent = playing ? '⏸' : '▶'; };
    const tick = (now) => {
      if (!el.isConnected) return;
      if (playing && visible && last !== null) {
        elapsed += Math.min(100, now - last);
        const talking = voice && window.speechSynthesis && speechSynthesis.speaking;
        segs[i].firstChild.style.width = `${Math.min(100, (elapsed / DURATION) * 100)}%`;
        if (elapsed >= DURATION && !talking) show(i + 1);
      }
      last = now; raf = requestAnimationFrame(tick);
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.n !== undefined) { show(Number(b.dataset.n)); return; }
      const a = b.dataset.a;
      if (a === 'prev') show(i - 1);
      if (a === 'next') show(i + 1);
      if (a === 'play') { playing = !playing; paint(); speak(); }
      if (a === 'voice') { voice = !voice; b.setAttribute('aria-pressed', String(voice)); b.classList.toggle('on', voice); if (voice) { playing = true; paint(); show(i); } else window.speechSynthesis?.cancel(); }
      if (a === 'full') document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen?.();
    });
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (!visible && voice) window.speechSynthesis?.cancel(); }, { threshold: 0.25 });
    io.observe(el);
    show(0); paint(); raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.speechSynthesis?.cancel(); };
  }

  /** Only https media or YouTube links are embedded. */
  function videoElement(url, title) {
    const wrap = document.createElement('div'); wrap.className = 'realvideo';
    const yt = url.match(/^https:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
    let node;
    if (yt) { node = document.createElement('iframe'); node.src = `https://www.youtube-nocookie.com/embed/${yt[1]}`; node.allow = 'fullscreen; picture-in-picture'; node.title = title; }
    else { node = document.createElement('video'); node.src = url; node.controls = true; node.preload = 'metadata'; node.playsInline = true; }
    wrap.appendChild(node); return wrap;
  }

  window.NovaPlayer = { mount };
})();
