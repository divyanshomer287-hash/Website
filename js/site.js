{
  const WA = '919450610631';
  const pre = 'Hello DA-Crysta, I would like to talk about an interior project.';
  const $ = id => document.getElementById(id);
  for (const a of document.querySelectorAll('a.wa')) a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(pre);

  // header turns solid after the hero
  const hd = $('hd');
  const hero = document.querySelector('.hero,.phero');
  const onScroll = () => hd.classList.toggle('solid', !hero || scrollY > hero.offsetHeight - 120);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // overlay menu
  const menu = $('menu'), ov = $('ov');
  const setOv = o => {
    ov.classList.toggle('on', o);
    ov.setAttribute('aria-hidden', !o);
    menu.setAttribute('aria-expanded', o);
    document.body.style.overflow = o ? 'hidden' : '';
    if (o) $('ov-x').focus();
  };
  menu.addEventListener('click', () => setOv(true));
  $('ov-x').addEventListener('click', () => setOv(false));
  ov.addEventListener('click', e => { if (e.target.closest('nav a')) setOv(false); });

  // intro: tap to skip
  const intro = $('intro');
  if (intro) intro.addEventListener('click', () => document.body.classList.add('skip'));

  // hero slider (home)
  const slides = [...document.querySelectorAll('.slide')];
  const dots = $('dots');
  if (slides.length && dots) {
    let si = 0, timer = null;
    dots.innerHTML = slides.map((_, i) => '<button aria-label="Show image ' + (i + 1) + '"></button>').join('');
    const db = [...dots.children];
    const go = i => {
      si = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('on', k === si));
      db.forEach((d, k) => d.classList.toggle('on', k === si));
    };
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = () => { if (!still) { clearInterval(timer); timer = setInterval(() => go(si + 1), 5500); } };
    db.forEach((d, k) => d.addEventListener('click', () => { go(k); start(); }));
    go(0); start();
  }

  // instagram reels (home)
  const rg = $('reel-grid');
  if (rg) {
    const profile = 'https://www.instagram.com/da_crysta_realty_decor/reels/';
    const codes = (window.DAC_REELS || [])
      .map(u => (String(u).match(/instagram\.com\/(?:reel|reels|p)\/([A-Za-z0-9_-]{5,40})/) || [])[1])
      .filter(Boolean).slice(0, 6);
    if (codes.length && !self.claude) {
      rg.innerHTML = codes.map(c => '<div class="emb"><iframe src="https://www.instagram.com/reel/' + c + '/embed" loading="lazy" title="Instagram reel" allowtransparency="true" scrolling="no"></iframe></div>').join('');
    } else {
      const cards = [['villa-lounge', 'Villa living room walkthrough'], ['bedroom-wave', 'Wave headboard bedroom'], ['bath-terracotta-shower', 'Bathroom design ideas']];
      rg.innerHTML = cards.map(([n, t]) => '<a href="' + profile + '" target="_blank" rel="noopener"><img loading="lazy" src="images/' + n + '.jpg" alt=""><span class="play"></span><span class="cap">' + t + '</span></a>').join('');
    }
  }

  // instagram strip (home)
  const fol = $('follow');
  if (fol) {
    const imgs = ['villa-dining', 'bath-terracotta-vanity', 'bedroom-wave', 'villa-lounge', 'bath-green-tile', 'ceiling-cove'];
    fol.innerHTML = imgs.map(n => '<a href="https://www.instagram.com/da_crysta_realty_decor" target="_blank" rel="noopener" aria-label="Open Instagram"><img loading="lazy" src="images/' + n + '.jpg" alt=""></a>').join('');
  }

  // lightbox
  const lb = $('lb'), li = $('lb-img'), lc = $('lb-c');
  let list = [], cur = 0, last = null;
  const show = i => {
    cur = (i + list.length) % list.length;
    li.src = list[cur].src; li.alt = list[cur].alt;
    lc.textContent = list[cur].alt + ' · ' + (cur + 1) + ' / ' + list.length;
  };
  const open = (k, i) => {
    last = document.activeElement;
    list = [...document.querySelectorAll('[data-k="' + k + '"]')]
      .sort((a, b) => a.dataset.i - b.dataset.i)
      .map(b => { const im = b.querySelector('img'); return { src: im.getAttribute('src'), alt: im.alt }; });
    show(i);
    lb.classList.add('on');
    document.body.style.overflow = 'hidden';
    $('lb-x').focus();
  };
  const close = () => { lb.classList.remove('on'); document.body.style.overflow = ''; if (last) last.focus(); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) open(b.dataset.k, +b.dataset.i); });
  $('lb-x').addEventListener('click', close);
  $('lb-p').addEventListener('click', () => show(cur - 1));
  $('lb-n').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('stage')) close(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (lb.classList.contains('on')) close(); else if (ov.classList.contains('on')) setOv(false); }
    if (!lb.classList.contains('on')) return;
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });

  // enquiry form (contact)
  const form = $('enq');
  if (form) {
    const preview = !!self.claude; // inside the Claude preview, nothing is sent
    const ids = ['f-name', 'f-phone', 'f-email', 'f-city', 'f-sector', 'f-type', 'f-prop', 'f-msg'].map($);
    const waBtn = $('f-wa'), note = $('f-note');
    const build = () => {
      const [n, ph, em, c, sec, t, p, m] = ids.map(e => e.value.trim());
      const lines = ['Hello DA-Crysta, I would like to discuss a project.'];
      if (n) lines.push('Name: ' + n);
      if (ph) lines.push('Phone: ' + ph);
      if (em) lines.push('Email: ' + em);
      if (c) lines.push('City: ' + c);
      lines.push('Sector: ' + sec);
      lines.push('Project: ' + t + ' (' + p + ')');
      if (m) lines.push('Details: ' + m);
      waBtn.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n'));
    };
    for (const e of ids) { e.addEventListener('input', build); e.addEventListener('change', build); }
    build();
    if (location.hash === '#thanks') { $('thanks').hidden = false; }
    const want = location.hash.slice(1);
    for (const sel of ['f-type', 'f-sector']) {
      const opt = [...$(sel).options].find(o => o.dataset.k === want);
      if (opt) { opt.selected = true; build(); }
    }
    if (preview) note.textContent = 'Preview: the Send enquiry button emails you once the site is live on GitHub Pages. Send on WhatsApp works here too.';
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (preview) { note.textContent = 'Preview only: nothing was sent.'; return; }
      const send = $('f-send');
      send.disabled = true; send.textContent = 'Sending…';
      build();
      try {
        // save the enquiry as a new row in the studio's Google Sheet
        if (form.dataset.sheet) await fetch(form.dataset.sheet, { method: 'POST', mode: 'no-cors', body: new FormData(form) });
      } catch (err) { /* WhatsApp below still reaches the studio */ }
      $('thanks').hidden = false;
      $('thanks').scrollIntoView({ behavior: 'smooth', block: 'center' });
      note.textContent = 'Opening WhatsApp with your details. Tap Send there to reach the studio.';
      send.textContent = 'Sent ✓';
      setTimeout(() => { location.href = waBtn.href; }, 1500);
    });
  }
}
