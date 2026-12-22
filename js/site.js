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
    let sent = false;
    const showThanks = () => {
      const n = ($('f-name').value.trim().split(' ')[0]) || '';
      let ov = $('ty');
      if (!ov) {
        ov = document.createElement('div');
        ov.id = 'ty';
        ov.setAttribute('role', 'dialog');
        ov.setAttribute('aria-modal', 'true');
        ov.innerHTML = '<div class="ty-box"><img src="images/logo.jpg" alt=""><h2></h2>' +
          '<p>Your enquiry has been saved with DA-Crysta Realty &amp; Decor, and WhatsApp has opened with your details. Please tap <b>Send</b> there.</p>' +
          '<p class="ty-small">We will get back to you soon. Thank you for choosing DA-Crysta.</p>' +
          '<div class="ty-acts"><a class="btn gold" id="ty-wa" target="_blank" rel="noopener">Open WhatsApp again</a><a class="btn line" href="index.html">Back to home</a></div></div>';
        document.body.appendChild(ov);
      }
      ov.querySelector('h2').textContent = n ? 'Thank you, ' + n + '!' : 'Thank you!';
      $('ty-wa').href = waBtn.href;
      ov.classList.add('on');
      $('thanks').hidden = false;
    };
    const submitEnquiry = e => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (preview) { note.textContent = 'Preview only: nothing was sent.'; return; }
      build();
      // 1. open WhatsApp right away (inside the tap, so phones allow it)
      const w = window.open(waBtn.href, '_blank');
      // 2. save the enquiry as a new row in the studio's Google Sheet
      if (!sent && form.dataset.sheet) {
        sent = true;
        saveToSheet(form.dataset.sheet, [...new FormData(form)], ok => {
          note.textContent = ok ? 'Saved \u2713 Your details are with the studio.' : 'Saved on this phone. It will reach the studio automatically.';
        });
      }
      // 3. thank-you message on the website
      const send = $('f-send');
      send.disabled = true; send.textContent = 'Sent ✓';
      note.textContent = 'Saving your details\u2026';
      showThanks();
      if (!w) setTimeout(() => { location.href = waBtn.href; }, 2500);
    };
    form.addEventListener('submit', submitEnquiry);
    waBtn.addEventListener('click', submitEnquiry);
  }
}

// ---------- Phone layout helpers ----------
(() => {
  if (!matchMedia('(max-width:760px)').matches) return;
  // keep only photos inside project photo rows
  for (const pj of document.querySelectorAll('.proj')) {
    for (const el of [...pj.children].reverse()) if (el.tagName !== 'BUTTON') { el.classList.add('projnote'); pj.after(el); }
  }
  // dots under swipe rows
  for (const row of document.querySelectorAll('.glance,.sectors,.tiles,.reels,.combos,.steps,.why,.proj')) {
    const items = [...row.children];
    if (items.length < 2) continue;
    const dots = document.createElement('div');
    dots.className = 'sdots';
    dots.setAttribute('aria-hidden', 'true');
    items.forEach(() => dots.appendChild(document.createElement('i')));
    row.after(dots);
    const hint = document.createElement('span');
    hint.className = 'swipehint';
    hint.textContent = 'Swipe \u2192';
    dots.after(hint);
    const mark = () => {
      const x = row.scrollLeft, w = items[0].offsetWidth + 12;
      const i = Math.min(items.length - 1, Math.round(x / w));
      [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
      if (x > 20) hint.style.display = 'none';
    };
    row.addEventListener('scroll', mark, { passive: true });
    mark();
  }
  // services: show one service at a time, with tabs
  const svcs = [...document.querySelectorAll('.svcd')];
  if (svcs.length > 1) {
    const bar = document.createElement('div');
    bar.className = 'svtabs';
    bar.setAttribute('role', 'tablist');
    const wrap = svcs[0].parentElement;
    wrap.classList.add('svtabbed');
    const show = id => {
      svcs.forEach(s => s.classList.toggle('on', s.id === id));
      [...bar.children].forEach(b => b.classList.toggle('on', b.dataset.id === id));
      const b = bar.querySelector('.on'); if (b) b.scrollIntoView({ inline: 'center', block: 'nearest' });
    };
    svcs.forEach(s => {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.id = s.id;
      b.textContent = s.querySelector('h2').textContent;
      b.addEventListener('click', () => { show(s.id); history.replaceState(null, '', '#' + s.id); });
      bar.appendChild(b);
    });
    wrap.prepend(bar);
    const fromHash = () => {
      const id = location.hash.slice(1);
      if (svcs.some(s => s.id === id)) { show(id); bar.scrollIntoView({ block: 'start' }); }
    };
    show(svcs[0].id);
    fromHash();
    addEventListener('hashchange', fromHash);
  }
  // interiors: jump buttons to each project
  const projs = [...document.querySelectorAll('section[id] .phead h2')].map(h => h.closest('section'));
  const hero = document.querySelector('.phero');
  if (projs.length > 2 && hero) {
    let nav = document.querySelector('nav.jump');
    if (nav) nav.innerHTML = '';
    else { nav = document.createElement('nav'); nav.className = 'jump'; hero.after(nav); }
    nav.setAttribute('aria-label', 'Jump to project');
    projs.forEach(s => {
      const a = document.createElement('a');
      a.href = '#' + s.id;
      a.textContent = s.querySelector('h2').textContent;
      nav.appendChild(a);
    });
  }
})();


// ---------- Reliable saving to the Google Sheet ----------
// Many people can send at the same moment. If Google is busy, the save is
// retried with growing waits; if it still fails, it is kept on the phone and
// sent the next time any page of the site opens.
function saveToSheet(url, pairs, done, id) {
  id = id || 'dac-p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  try { localStorage.setItem(id, JSON.stringify({ url, pairs })); } catch (e) {}   // keep a copy until Google confirms
  let n = 0;
  const attempt = () => {
    const body = new FormData();
    for (const [k, v] of pairs) body.append(k, v);
    fetch(url, { method: 'POST', body })
      .then(r => r.text())
      .then(t => {
        if (t.trim() !== 'ok') throw new Error('busy');
        try { localStorage.removeItem(id); } catch (e) {}
        done && done(true);
      })
      .catch(() => {
        n++;
        if (n < 6) setTimeout(attempt, Math.min(30000, 1500 * 2 ** n) + Math.random() * 1500);
        else done && done(false);                      // stays saved on the phone
      });
  };
  attempt();
}

// send anything left on this phone from an earlier visit
(() => {
  let keys = [];
  try { keys = Object.keys(localStorage).filter(k => k.startsWith('dac-p-')); } catch (e) { return; }
  keys.forEach((k, i) => {
    let x; try { x = JSON.parse(localStorage.getItem(k)); } catch (e) {}
    if (x && x.url) setTimeout(() => saveToSheet(x.url, x.pairs, null, k), 2000 + i * 1500);
  });
})();
