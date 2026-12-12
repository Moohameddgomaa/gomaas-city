(function () {
  'use strict';

  var HOMES = [
    { id: 'crescent-villa', cat: 'villa', name: 'Crescent Signature Villa', tag: 'Limited release', price: 'EGP 18.5M', area: '540 sqm', beds: 5, fin: 'Core & shell', when: 'Phase I', img: 18, desc: 'Private landscape frontage, a grand arrival court and access to the residents’ clubhouse.' },
    { id: 'parkline', cat: 'apartment', name: 'Parkline Residence', tag: 'Park facing', price: 'EGP 6.2M', area: '180 sqm', beds: 3, fin: 'Premium finished', when: '2029 delivery', img: 19, desc: 'A double-height lobby, a wellness floor and a garden boulevard address.' },
    { id: 'atria-tower', cat: 'tower', name: 'Atria Tower Residence', tag: 'Sky collection', price: 'EGP 9.8M', area: '165 sqm', beds: 2, fin: 'Luxury finished', when: '2028 delivery', img: 20, desc: 'A tower apartment with a skyline outlook, private lounge and concierge services.' },
    { id: 'garden-court', cat: 'compound', name: 'Garden Court Residence', tag: 'Family living', price: 'EGP 7.1M', area: '210 sqm', beds: 3, fin: 'Premium finished', when: '2029 delivery', img: 21, desc: 'Set on walkable streets with children’s lawns and secure on-site services.' },
    { id: 'horizon-villa', cat: 'villa', name: 'Horizon Courtyard Villa', tag: 'Private court', price: 'EGP 22.4M', area: '620 sqm', beds: 6, fin: 'Core & shell', when: 'Phase II', img: 22, desc: 'An estate-inspired home with a grand arrival, a family lounge pavilion and deep gardens.' },
    { id: 'sky-suite', cat: 'tower', name: 'Executive Sky Suite', tag: 'Investor favourite', price: 'EGP 11.3M', area: '150 sqm', beds: 2, fin: 'Luxury finished', when: '2028 delivery', img: 23, desc: 'A high-floor unit above the business district with hotel-level services and rooftop wellness access.' },
    { id: 'terrace-home', cat: 'apartment', name: 'Terrace Garden Home', tag: 'Garden level', price: 'EGP 5.8M', area: '140 sqm', beds: 2, fin: 'Premium finished', when: '2029 delivery', img: 24, desc: 'A low-rise home opening onto private outdoor space and landscaped pedestrian routes.' },
    { id: 'promenade-family', cat: 'compound', name: 'Promenade Family Residence', tag: 'Ready for families', price: 'EGP 8.4M', area: '260 sqm', beds: 4, fin: 'Semi finished', when: '2030 delivery', img: 25, desc: 'A family home minutes from schools, wellness clubs, retail lanes and community gardens.' }
  ];
  var CATS = [['', 'All'], ['villa', 'Villas'], ['apartment', 'Apartments'], ['tower', 'Towers'], ['compound', 'Compound']];
  var CATNAME = { villa: 'Villa', apartment: 'Apartment', tower: 'Tower', compound: 'Compound living' };
  var COLLECTIONS = [
    { img: 14, name: 'Signature Villas', from: 'From EGP 18.5M', cat: 'villa', text: 'Private plots, landscaped courts and clubhouse-linked living.' },
    { img: 15, name: 'Sky Residences', from: 'From EGP 6.2M', cat: 'apartment', text: 'Park-facing apartments with resident lounges and panoramic terraces.' },
    { img: 16, name: 'Elite Towers', from: 'From EGP 9.8M', cat: 'tower', text: 'Concierge arrivals, sky amenities and skyline views.' },
    { img: 17, name: 'Family Residences', from: 'From EGP 7.1M', cat: 'compound', text: 'Mid-rise homes near schools, parks and community gardens.' }
  ];
  var DISTRICTS = [
    [8, 'Private Villa Districts', 'Low-density enclaves with curated landscaping and private clubhouse access.'],
    [9, 'Sky Residences', 'Apartment communities shaped around park-facing boulevards and wellness amenities.'],
    [10, 'Elite Towers', 'Vertical living with elevated views, concierge standards and premium amenities.'],
    [11, 'Retail Promenade', 'Open-air streets with dining, curated boutiques and places to gather.'],
    [12, 'Business District', 'Executive offices, flexible workspaces and hotel-calibre public spaces.'],
    [13, 'Wellness, Education and Care', 'Schools, medical services and fitness pavilions woven into everyday life.']
  ];
  var NEAR = [
    [39, 'Executive Boulevard', 'A premium business corridor with offices and hospitality.'],
    [40, 'Grand Retail Avenue', 'Flagship retail, dining terraces and event-ready public space.'],
    [41, 'Academic Quarter', 'International schools and learning institutions close by.'],
    [42, 'Wellness & Medical Hub', 'Advanced care and wellness operators for daily convenience.']
  ];
  var LIFE = [
    [27, 'Grand Landscapes', 'Green corridors, pocket gardens and shaded promenades.'],
    [26, 'Private Clubhouse', 'Residents-only lounges, event spaces and wellness suites.'],
    [29, 'Retail Promenade', 'Boutiques, destination dining and social streets.'],
    [30, 'Wellness & Fitness', 'Spas, training studios and outdoor fitness trails.'],
    [31, 'Family Enrichment', 'Play lawns, learning hubs and safe, walkable circulation.'],
    [28, 'Smart Security', 'Managed gateways, intelligent systems and round-the-clock oversight.']
  ];
  var GALLERY = [[43, 'Promenade at dusk'], [44, 'Garden residence'], [45, 'Clubhouse lounge'], [46, 'Masterplan aerial'], [47, 'Sky lounge'], [48, 'Villa entrance'], [49, 'Waterfront district'], [50, 'Lakeside gardens']];
  var GALTALL = { 1: true, 5: true };
  var WHY = [
    ['Strategic positioning', 'Set in an expanding premium corridor supported by mobility access and destination demand.'],
    ['Integrated infrastructure', 'Utilities, security and mobility are planned at destination scale from day one.'],
    ['Capital appreciation potential', 'A mix of residential, retail, wellness and business supports lasting demand.'],
    ['Asset management mindset', 'Public realm quality and community operations are curated to protect long-term value.']
  ];
  var STEPS = [
    ['Q3 2026', 'Flagship launch', 'Masterplan reveal, private consultations and the first residential collections.'],
    ['Q1 2027', 'Infrastructure starts', 'Utility networks, principal roads and gatehouses move into execution.'],
    ['Q4 2027', 'Clubhouse and promenade shells', 'Community anchors begin taking shape early.'],
    ['Q2 2028', 'Towers and villas progress', 'Vertical progress across the first tower phase and villa neighbourhoods.'],
    ['Q4 2028', 'Landscape and amenities', 'Parks, wellness courts, promenades and family assets near completion.'],
    ['2029 onwards', 'Phased handovers', 'Residential delivery alongside retail and district activation.']
  ];
  var FAQ = [
    ['Which home types are available?', 'Signature villas, premium apartments, family residences and elite tower homes, all within one mixed-use masterplan.'],
    ['Are flexible payment plans available?', 'Yes. Payment structures are discussed during a consultation and tailored to the collection and your ownership plans.'],
    ['What services are planned inside the compound?', 'A clubhouse, wellness and fitness areas, a retail promenade, a business district, schools, medical support, smart security and extensive landscaping.'],
    ['Can investors get a tailored consultation?', 'Yes. Private consultations cover acquisition guidance across residential, mixed-use and long-hold opportunities.'],
    ['How is long-term community value protected?', 'Through disciplined planning, premium operations, active amenities and a careful approach to public spaces and service quality.']
  ];
  var INTERESTS = ['Signature Villas', 'Sky Residences', 'Elite Towers', 'Compound Living', 'Investment Opportunities'];
  var BUDGETS = ['EGP 6M to 10M', 'EGP 10M to 18M', 'EGP 18M to 30M', 'EGP 30M+'];
  var DAYS = ['Today', 'Tomorrow', 'This weekend', 'Next week'];
  var KEY = 'gomaa-city-app';

  var screens = document.getElementById('screens');
  var sheet = document.getElementById('sheet');
  var backdrop = document.getElementById('backdrop');
  var toastEl = document.getElementById('toast');
  var badge = document.getElementById('badge');
  var tabs = document.querySelectorAll('.tab');

  var store = { favs: [], reqs: [] };
  try {
    var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (saved && Array.isArray(saved.favs) && Array.isArray(saved.reqs)) store = saved;
  } catch (e) { /* storage unavailable: keep in memory */ }
  function persist() { try { sessionStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* ignore */ } }

  function byId(id) { for (var i = 0; i < HOMES.length; i++) if (HOMES[i].id === id) return HOMES[i]; return null; }
  function isFav(id) { return store.favs.indexOf(id) !== -1; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function img(n, alt, w, h) { return '<img src="images/' + n + '.webp" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '" loading="lazy" decoding="async">'; }
  function opts(list) { return list.map(function (d) { return '<option>' + d + '</option>'; }).join(''); }

  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.500-4.400-7.500-10A4.300 4.300 0 0 1 12 7.400 4.300 4.300 0 0 1 19.500 10c0 5.600-7.500 10-7.500 10z"/></svg>';
  var BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';

  function homeCard(h, wide) {
    var on = isFav(h.id);
    return '<a class="card' + (wide ? ' wide' : '') + '" href="#/property/' + h.id + '">' +
      '<div class="card-img land">' + img(h.img, h.name, 1000, 622) + '</div><span class="tag">' + h.tag + '</span>' +
      '<div class="card-body"><h3>' + h.name + '</h3><p class="facts">' + h.beds + ' bedrooms · ' + h.area + ' · ' + h.fin + '</p><p class="price">From ' + h.price + '</p></div>' +
      '<button class="heart' + (on ? ' is-on' : '') + '" data-fav="' + h.id + '" aria-label="' + (on ? 'Remove ' : 'Save ') + h.name + (on ? ' from saved' : ' to saved') + '" aria-pressed="' + on + '">' + HEART + '</button></a>';
  }

  var views = {
    home: function () {
      var feat = HOMES.slice(0, 4).map(function (h) { return homeCard(h, true); }).join('');
      var cols = COLLECTIONS.map(function (c) {
        return '<a class="card wide" href="#/homes/' + c.cat + '"><div class="card-img land">' + img(c.img, c.name, 1000, 622) + '</div>' +
          '<div class="card-body"><h3>' + c.name + '</h3><p class="facts">' + c.text + '</p><p class="price">' + c.from + '</p></div></a>';
      }).join('');
      return '<div class="screen">' +
        '<div class="topbar">' + img('logo', '', 32, 32) + '<b>Gomaa</b></div>' +
        '<section class="hero">' + img(1, 'Gomaa waterfront towers at sunset', 1200, 1490) +
          '<div class="hero-copy"><p class="eyebrow">Flagship launch collection</p><h1>A new standard in destination living.</h1>' +
          '<p>Villas, residences and towers in one master-planned luxury address.</p>' +
          '<div class="hero-actions"><a class="btn" href="#/homes">Browse homes</a><a class="btn btn-ghost" href="#/contact">Consultation</a></div></div></section>' +
        '<div class="stats"><div><b>320</b><span>Prime acres planned</span></div><div><b>18</b><span>Lifestyle and civic zones</span></div><div><b>4,200</b><span>Residences envisioned</span></div></div>' +
        '<div class="section-head"><h2>Collections</h2><a href="#/homes">See all</a></div><div class="rail">' + cols + '</div>' +
        '<div class="section-head"><h2>Featured homes</h2><a href="#/homes">See all</a></div><div class="rail">' + feat + '</div>' +
        '<section class="teaser"><p class="eyebrow">Why invest</p><h2>Planning depth, destination scale, long-term value.</h2>' +
        '<p>Gomaa is designed as both a lifestyle promise and an asset platform.</p><a class="btn" href="#/discover/invest">See the case</a></section>' +
        '<div class="cta-band">' + img(53, 'Gomaa landmark release', 1000, 747) + '<div><h2>Own a place within the landmark release.</h2><a class="btn" href="#/contact">Arrange consultation</a></div></div></div>';
    },

    homes: function (cat) {
      var list = HOMES.filter(function (h) { return !cat || h.cat === cat; });
      var chips = CATS.map(function (c) { return '<a href="#/homes' + (c[0] ? '/' + c[0] : '') + '"' + ((cat || '') === c[0] ? ' class="is-on" aria-current="true"' : '') + '>' + c[1] + '</a>'; }).join('');
      return '<div class="screen"><h1 class="page-title">Homes</h1><nav class="chipbar" aria-label="Home type">' + chips + '</nav>' +
        '<div class="stack">' + list.map(function (h) { return homeCard(h); }).join('') + '</div></div>';
    },

    property: function (id) {
      var h = byId(id);
      if (!h) return views.homes();
      var on = isFav(h.id);
      var more = HOMES.filter(function (x) { return x.cat === h.cat && x.id !== h.id; });
      return '<div class="screen"><div class="detail-img">' + img(h.img, h.name, 1000, 622) +
        '<button class="round-btn back" data-back aria-label="Back">' + BACK + '</button>' +
        '<button class="round-btn heart-btn' + (on ? ' is-on' : '') + '" data-fav="' + h.id + '" aria-label="' + (on ? 'Remove from saved' : 'Save') + '" aria-pressed="' + on + '">' + HEART + '</button></div>' +
        '<div class="detail-body"><p class="eyebrow">' + CATNAME[h.cat] + ' · ' + h.tag + '</p><h1>' + h.name + '</h1>' +
        '<p class="price">From ' + h.price + '</p><p>' + h.desc + '</p>' +
        '<div class="chips"><span class="chip">' + h.beds + ' bedrooms</span><span class="chip">' + h.area + '</span><span class="chip">' + h.fin + '</span><span class="chip">' + h.when + '</span></div></div>' +
        '<div class="detail-actions"><button class="btn btn-wide" data-request="' + h.id + '">Book a private viewing</button>' +
        '<a class="btn btn-wide btn-line" href="#/homes/' + h.cat + '">More ' + CATNAME[h.cat].toLowerCase() + ' homes</a></div>' +
        (more.length ? '<div class="section-head"><h2>You may also like</h2></div><div class="rail">' + more.map(function (x) { return homeCard(x, true); }).join('') + '</div>' : '') + '</div>';
    },

    discover: function (sec) {
      sec = sec || 'masterplan';
      var segs = [['masterplan', 'Plan'], ['lifestyle', 'Life'], ['gallery', 'Gallery'], ['timeline', 'Timeline']];
      var head = '<div class="screen"><h1 class="page-title">Discover</h1><nav class="seg four" aria-label="Section">' + segs.map(function (s) {
        return '<a href="#/discover/' + s[0] + '"' + (sec === s[0] ? ' class="is-on" aria-current="true"' : '') + '>' + s[1] + '</a>';
      }).join('') + '</nav>';
      var body = '';
      if (sec === 'lifestyle') {
        body = '<div class="stack">' + LIFE.map(function (l) { return '<article class="tile-card"><div class="ph">' + img(l[0], l[1], 1000, 747) + '</div><div class="tx"><h3>' + l[1] + '</h3><p>' + l[2] + '</p></div></article>'; }).join('') + '</div>' +
          '<div class="copy"><p class="eyebrow">Architectural philosophy</p><h2>Material calm, balanced proportion, natural light.</h2><p>Generous glazing, sculpted massing, elegant setbacks and a close bond between building and landscape.</p></div>' +
          '<div class="wide-img">' + img(37, 'Gomaa architecture', 1000, 1241) + '</div>';
      } else if (sec === 'gallery') {
        body = '<div class="gal">' + GALLERY.map(function (g, i) { return '<button class="' + (GALTALL[i] ? 'tall' : '') + '" data-view="' + g[0] + '" data-cap="' + esc(g[1]) + '" aria-label="Open ' + esc(g[1]) + '">' + img(g[0], g[1], 1000, 747) + '</button>'; }).join('') + '</div>' +
          '<p class="credit">Tap a picture to see it larger.</p>';
      } else if (sec === 'timeline') {
        body = '<ol class="timeline">' + STEPS.map(function (s) { return '<li><time>' + s[0] + '</time><h3>' + s[1] + '</h3><p>' + s[2] + '</p></li>'; }).join('') + '</ol>';
      } else if (sec === 'invest') {
        body = '<div class="wide-img">' + img(33, 'Gomaa investment district', 1000, 1241) + '</div><div class="copy"><p class="eyebrow">Why invest in Gomaa</p><h2>Built on planning depth and destination scale.</h2></div><div class="section-head"><h2>Four reasons</h2></div><div class="pillars">' +
          WHY.map(function (w) { return '<article class="pillar"><h3>' + w[0] + '</h3><p>' + w[1] + '</p></article>'; }).join('') + '</div>' +
          '<div class="copy"><a class="btn btn-wide" href="#/contact">Ask for an investor briefing</a></div>';
      } else {
        body = '<div class="wide-img">' + img(7, 'Gomaa masterplan overview', 1000, 558) + '</div>' +
          '<div class="copy"><p class="eyebrow">Master development</p><h2>One complete ecosystem, planned district by district.</h2><p>Residential neighbourhoods, towers, workplaces, retail streets and wellness venues sit in one composition linked by green mobility corridors.</p></div>' +
          '<div class="section-head"><h2>Districts</h2></div><div class="stack">' + DISTRICTS.map(function (d) { return '<article class="tile-card"><div class="ph">' + img(d[0], d[1], 1000, 747) + '</div><div class="tx"><h3>' + d[1] + '</h3><p>' + d[2] + '</p></div></article>'; }).join('') + '</div>' +
          '<div class="section-head"><h2>Around the destination</h2></div><div class="stack">' + NEAR.map(function (n) { return '<div class="mini">' + img(n[0], '', 76, 64) + '<div><b>' + n[1] + '</b><small>' + n[2] + '</small></div></div>'; }).join('') + '</div>';
      }
      return head + body + '</div>';
    },

    saved: function () {
      var favs = store.favs.map(byId).filter(Boolean);
      var out = '<div class="screen"><h1 class="page-title">Saved</h1>';
      if (!favs.length) {
        out += '<div class="empty"><h2>Nothing saved yet</h2><p>Tap the heart on any home to keep it here.</p><a class="btn" href="#/homes">Browse homes</a></div>';
      } else {
        out += '<div class="stack">' + favs.map(function (h) { return homeCard(h); }).join('') + '</div>';
      }
      if (store.reqs.length) {
        out += '<div class="section-head"><h2>Your requests</h2></div><div class="req-list">' + store.reqs.map(function (r) {
          var h = r.id ? byId(r.id) : null;
          var pic = h ? img(h.img, '', 52, 60) : img(53, '', 52, 60);
          var title = h ? h.name : 'Private consultation';
          return '<a class="req" href="' + (h ? '#/property/' + h.id : '#/contact') + '">' + pic + '<div><b>' + title + '</b><small>' + esc(r.day) + ' · for ' + esc(r.name) + '</small></div></a>';
        }).join('') + '</div><p class="credit">Preview only. These requests live in this browser tab and were not sent anywhere.</p>';
      }
      return out + '</div>';
    },

    contact: function () {
      return '<div class="screen"><h1 class="page-title">Contact</h1>' +
        '<div class="copy"><p class="eyebrow">Private consultation</p><h2>Secure your introduction to the flagship destination.</h2><p>Receive collection briefs, guidance and tailored recommendations for your lifestyle or investment goals.</p></div>' +
        '<div class="section-head"><h2>Request a consultation</h2></div><form class="form-wrap" id="c-form" novalidate>' +
        '<div class="field"><label for="c-name">Full name</label><input id="c-name" autocomplete="name" placeholder="e.g. Sara Ahmed" maxlength="40"></div>' +
        '<div class="field"><label for="c-int">I am interested in</label><select id="c-int">' + opts(INTERESTS) + '</select></div>' +
        '<div class="field"><label for="c-bud">Budget range</label><select id="c-bud">' + opts(BUDGETS) + '</select></div>' +
        '<div class="field"><label for="c-day">Preferred day</label><select id="c-day">' + opts(DAYS) + '</select></div>' +
        '<button class="btn btn-wide" type="submit">Arrange consultation</button><p class="note">Preview only. Nothing is sent anywhere.</p></form>' +
        '<div class="section-head"><h2>Questions</h2></div><div class="faq">' + FAQ.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div>' +
        '<p class="credit">Built by <a href="https://development.themgtechnology.com" target="_blank" rel="noopener">The Mind Gate Technology</a></p></div>';
    }
  };

  var lastTab = 'home';
  function route() {
    closeSheet();
    var parts = (location.hash || '#/home').replace(/^#\/?/, '').split('/');
    var name = parts[0] || 'home';
    if (!views[name]) name = 'home';
    screens.innerHTML = views[name](parts[1]);
    screens.scrollTop = 0;
    var tab = name === 'property' ? (lastTab === 'saved' ? 'saved' : lastTab === 'home' ? 'home' : 'homes') : name;
    if (name !== 'property') lastTab = name;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-tab') === tab;
      t.classList.toggle('is-active', on);
      if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
    updateBadge();
  }
  function updateBadge() { badge.hidden = !store.favs.length; badge.textContent = store.favs.length; }

  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2200);
  }
  function toggleFav(id) {
    var i = store.favs.indexOf(id);
    if (i === -1) { store.favs.push(id); toast('Saved to your list'); } else { store.favs.splice(i, 1); toast('Removed from saved'); }
    persist(); updateBadge();
    var on = isFav(id);
    document.querySelectorAll('[data-fav="' + id + '"]').forEach(function (b) { b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
    if ((location.hash || '').indexOf('#/saved') === 0) route();
  }

  var returnFocus = null;
  function openSheet(html) {
    returnFocus = document.activeElement;
    toastEl.hidden = true; clearTimeout(toastTimer);
    sheet.innerHTML = '<div class="grab"></div>' + html;
    sheet.hidden = false; backdrop.hidden = false;
    var f = sheet.querySelector('input, select, button'); if (f) f.focus({ preventScroll: true });
  }
  function closeSheet() {
    if (sheet.hidden) return;
    sheet.hidden = true; backdrop.hidden = true; sheet.innerHTML = '';
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
  }
  function doneHtml(title, line) {
    return '<div class="done"><div class="tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></div>' +
      '<h2 id="sheet-title">' + title + '</h2><p class="sub">' + line + '</p><button class="btn btn-wide" data-close>Done</button><p class="note">Preview only. Find it under Saved.</p></div>';
  }
  function requestSheet(id) {
    var h = byId(id); if (!h) return;
    openSheet('<h2 id="sheet-title">Book a private viewing</h2><p class="sub">' + h.name + ' · ' + h.tag + '</p>' +
      '<form id="req-form" novalidate><div class="field"><label for="f-name">Your name</label><input id="f-name" autocomplete="name" placeholder="e.g. Omar Hassan" maxlength="40"></div>' +
      '<div class="field"><label for="f-day">Preferred day</label><select id="f-day">' + opts(DAYS) + '</select></div>' +
      '<button class="btn btn-wide" type="submit">Send request</button><p class="note">Preview only. Nothing is sent anywhere.</p></form>');
    document.getElementById('req-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('f-name').value.trim() || 'You';
      var day = document.getElementById('f-day').value;
      store.reqs.unshift({ id: h.id, name: name, day: day }); persist();
      sheet.innerHTML = '<div class="grab"></div>' + doneHtml('Request received', esc(h.name) + ' · ' + esc(day) + '. In the real app, the advisory team would confirm with you.');
      var b = sheet.querySelector('[data-close]'); if (b) b.focus({ preventScroll: true });
    });
  }

  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'c-form') return;
    e.preventDefault();
    var name = document.getElementById('c-name').value.trim() || 'You';
    var day = document.getElementById('c-day').value;
    store.reqs.unshift({ id: null, name: name, day: day }); persist();
    openSheet(doneHtml('Consultation requested', esc(document.getElementById('c-int').value) + ' · ' + esc(day) + '. In the real app, an advisor would contact you.'));
    e.target.reset();
  });

  document.addEventListener('click', function (e) {
    var t = e.target;
    var fav = t.closest && t.closest('[data-fav]');
    if (fav) { e.preventDefault(); e.stopPropagation(); toggleFav(fav.getAttribute('data-fav')); return; }
    if (t.closest && t.closest('[data-back]')) { e.preventDefault(); if (history.length > 1) history.back(); else location.hash = '#/homes'; return; }
    var req = t.closest && t.closest('[data-request]');
    if (req) { requestSheet(req.getAttribute('data-request')); return; }
    var v = t.closest && t.closest('[data-view]');
    if (v) { openSheet('<div class="viewer"><h2 id="sheet-title">' + v.getAttribute('data-cap') + '</h2><p class="sub">Gomaa gallery</p>' + img(v.getAttribute('data-view'), v.getAttribute('data-cap'), 1000, 747).replace(' loading="lazy"', '') + '<button class="btn btn-wide" data-close>Close</button></div>'); return; }
    if (t === backdrop || (t.closest && t.closest('[data-close]'))) closeSheet();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
  window.addEventListener('hashchange', route);

  route();
})();
