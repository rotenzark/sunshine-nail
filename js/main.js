/* ===== SUNSHINE NAIL · main.js ===== */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var intro = document.getElementById('intro');
  function closeIntro() { if (intro) { intro.classList.add('done'); setTimeout(function () { intro.style.display = 'none'; }, 750); } }
  if (intro) { if (reduce) intro.style.display = 'none'; else { document.getElementById('intro-skip').addEventListener('click', closeIntro); setTimeout(closeIntro, 2600); } }

  var header = document.getElementById('site-header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 40); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  var burger = document.getElementById('burger'), nav = document.querySelector('.nav');
  burger.addEventListener('click', function () { var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); document.body.style.overflow = ''; }); });

  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (r) { io.observe(r); });
    setTimeout(function () { reveals.forEach(function (r) { if (r.getBoundingClientRect().top < window.innerHeight) r.classList.add('in'); }); }, 1500);
  } else reveals.forEach(function (r) { r.classList.add('in'); });

  // hours: Mon–Sat 9–21, Sun closed
  var TABLE = { 1: [[9, 21]], 2: [[9, 21]], 3: [[9, 21]], 4: [[9, 21]], 5: [[9, 21]], 6: [[9, 21]] };
  var DAYS_IT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  var DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function fmt(h) { var H = Math.floor(h), M = Math.round((h - H) * 60); return H + ':' + (M >= 30 ? '30' : '00'); }
  function romeNow() { return new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Rome' })); }
  function openClose(d) { var w = TABLE[d.getDay()] || [], h = d.getHours() + d.getMinutes() / 60; for (var i = 0; i < w.length; i++) if (h >= w[i][0] && h < w[i][1]) return w[i][1]; return null; }
  function updateLive() {
    var d = romeNow(), close = openClose(d), dot = document.getElementById('live-dot'), txt = document.getElementById('live-text');
    if (!dot) return; var en = LANG === 'en', day = d.getDay(), h = d.getHours() + d.getMinutes() / 60;
    if (close !== null) { dot.className = 'open'; txt.textContent = (en ? 'Open now · closes at ' : 'Aperto ora · chiude alle ') + fmt(close); return; }
    dot.className = 'closed'; var info = null, w = TABLE[day] || [];
    for (var i = 0; i < w.length; i++) if (h < w[i][0]) { info = { d: day, t: w[i][0], off: 0 }; break; }
    if (!info) for (var k = 1; k <= 7; k++) { var nd = (day + k) % 7; if (TABLE[nd]) { info = { d: nd, t: TABLE[nd][0][0], off: k }; break; } }
    var name = info.off === 0 ? (en ? 'today' : 'oggi') : (en ? DAYS_EN[info.d] : DAYS_IT[info.d]);
    txt.textContent = (en ? 'Closed · opens ' + name + ' at ' : 'Chiuso · apre ' + name + ' alle ') + fmt(info.t);
  }

  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lb-img');
  document.querySelectorAll('.g-item').forEach(function (fig) { fig.addEventListener('click', function () { lbImg.src = fig.getAttribute('data-full'); lbImg.alt = (fig.querySelector('img') || {}).alt || ''; lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); }); });
  function closeLb() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); setTimeout(function () { lbImg.src = ''; }, 300); }
  document.getElementById('lb-close').addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });

  var LANG = 'it';
  var EN = {
    'intro.skip': 'Enter →', 'brand.sub': 'Nail bar · Lambrate',
    'nav.alice': 'Meet Alice', 'nav.servizi': 'Services', 'nav.gallery': 'The nails', 'nav.dove': 'Find us', 'cta.book': 'Book',
    'hero.kicker': 'Nail bar · Russian Manicure · Lambrate',
    'hero.title': "Alice's nails,<br>in a <em>good light.</em>",
    'hero.sub': "A little nail bar on Viale delle Rimembranze, where Alice does precise nails that truly last — and always finishes with her massage. Fast, spotless, and with a smile.",
    'hero.cta1': 'Book with Alice', 'hero.cta2': 'See the nails', 'hero.live': 'Checking hours…', 'hero.f2': "★ 4.6 · «a sure thing»",
    'alice.kicker': 'Meet Alice', 'alice.h2': 'A small nail bar,<br>and someone who knows her craft.',
    'alice.p1': "Sunshine Nail is above all <b>Alice</b> — with <b>Matteo</b> — and the clients who have come back for years. Precise, fast, kind: «the best in Milan», they write. A full manicure in a lunch break, and nails that last more than three weeks.",
    'alice.p2': "Then there's the detail everyone remembers: <em>the final little massage</em>. Because leaving with perfect nails is lovely, but leaving relaxed is even better.",
    'alice.b1': 'Russian Manicure', 'alice.b2': 'Precise &amp; long-lasting', 'alice.b3': 'The final massage',
    'servizi.kicker': "What's done", 'servizi.h2': 'Services',
    'sv.1t': 'Russian Manicure', 'sv.1p': 'The speciality: cuticles cleaned to the millimetre and a perfect base that makes the polish last much longer.',
    'sv.2t': 'Gel polish', 'sv.2p': 'Smooth, glossy colour that holds for weeks. Classic shades or the colour of the moment.',
    'sv.3t': 'Extensions &amp; nail art', 'sv.3p': 'Lengthening, tailored shapes and decorations: from a discreet little flower to the cheeriest design.',
    'sv.4t': 'Hands &amp; feet', 'sv.4p': 'Manicure and pedicure with regular or gel polish. And, always, the final massage.',
    'gallery.kicker': 'The nails', 'gallery.h2': 'A little sunshine on your hands',
    'rev.kicker': 'What clients say', 'rev.h2': '4.6 ★ · «a sure thing»',
    'dove.kicker': 'Find us', 'dove.h2': "At the Giardini di Lambrate,<br>with the sun on the sign.",
    'dove.addr': 'Address', 'dove.hours': 'Hours', 'dove.hoursv': 'Mon–Sat 9–21 (all day) · Sun closed', 'dove.phone': 'Phone', 'dove.walk': 'Walk-ins', 'dove.walkv': 'Passers-by are welcome too, when there is room.', 'dove.call': 'Call Alice', 'dove.route': 'Get directions',
    'faq.h2': 'Frequently asked',
    'faq.q1': 'Where is Sunshine Nail?', 'faq.a1': 'At Viale delle Rimembranze di Lambrate 13, in Lambrate (Milan).',
    'faq.q2': 'When are you open?', 'faq.a2': 'Monday to Saturday, all day 9–21. Closed Sunday.',
    'faq.q3': 'What do you do?', 'faq.a3': 'Russian Manicure, gel polish, extensions, nail art and hand & foot treatments. With the final massage.',
    'faq.q4': 'Do I need an appointment?', 'faq.a4': "Best to book on 377 882 9798, but Alice is happy to welcome walk-ins too, when there's room.",
    'foot.sub': 'Nail bar · Lambrate · Milan', 'foot.where': 'Where', 'foot.hours': 'Hours', 'foot.hours2': 'Closed Sunday', 'foot.contact': 'Contact',
    'foot.disclaimer': 'Demo website. Content and photos gathered from public sources (Google Maps); hours, services and prices are indicative, to be confirmed with the salon.',
    'ab.call': 'Call', 'ab.gallery': 'The nails', 'ab.route': 'Directions'
  };
  var IT = {};
  document.querySelectorAll('[data-i18n]').forEach(function (el) { IT[el.getAttribute('data-i18n')] = el.innerHTML; });
  function setLang(lang) {
    LANG = lang; var dict = lang === 'en' ? EN : IT;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'), v = dict[k]; if (v == null && lang === 'en') v = IT[k]; if (v != null) el.innerHTML = v; });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang button').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-lang') === lang); });
    updateLive();
  }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });
  updateLive(); setInterval(updateLive, 60000);
})();
