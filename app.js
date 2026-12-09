/* ع الطريق — نسخة 22 */
(function () {
  'use strict';

  var D = window.ALA_DATA;
  var REMOTE = 'https://aahsdfsdfha123-ops.github.io/Al-tarreq/data.js';
  var TRIP_KEY = 'alaTrips22';
  var LAST_ROUTE_KEY = 'alaLastRoute22';
  var LIMIT = 6;

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function arDate(iso) {
    var p = String(iso || '').split('-');
    if (p.length < 3) return iso || '';
    return parseInt(p[2], 10) + ' ' + (MONTHS[parseInt(p[1], 10) - 1] || '') + ' ' + p[0];
  }
  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ')
      .trim();
  }

  var company = function (id) {
    for (var i = 0; i < D.companies.length; i++) if (D.companies[i].id === id) return D.companies[i];
    return { id: id, name: id, type: 'bus' };
  };
  function modeName(m) { return m === 'train' ? 'قطار' : 'أتوبيس'; }
  function routeById(id) {
    for (var i = 0; i < D.routes.length; i++) if (D.routes[i].id === id) return D.routes[i];
    return null;
  }
  function offersOf(r, mode) {
    return r.offers.filter(function (o) { return mode === 'all' || o.mode === mode; });
  }
  function tripsCount(r, mode) {
    return offersOf(r, mode).reduce(function (n, o) { return n + o.trips.length; }, 0);
  }
  function money(n) {
    var r = Math.round(n * 100) / 100;
    return (r % 1 === 0) ? String(r) : r.toFixed(2);
  }
  function priceText(p) {
    if (!p) return '';
    var s = String(p).trim();
    var nums = s.match(/\d+(?:\.\d+)?/g);
    if (!nums) return s;
    var vals = nums.map(Number);
    var min = Math.min.apply(null, vals);
    if (vals.length === 1) return money(min) + ' ج';
    return 'من ' + money(min) + ' ج';
  }

  // ---------- الحفظ ----------
  var saved = [];
  try { saved = JSON.parse(localStorage.getItem(TRIP_KEY) || '[]') || []; } catch (e) { saved = []; }
  function persist() {
    try { localStorage.setItem(TRIP_KEY, JSON.stringify(saved)); } catch (e) {}
    paintSavedBadge();
  }
  function tripKey(routeId, offerId, t) { return routeId + '|' + offerId + '|' + t.dep + '|' + (t.no || t.type || ''); }
  function isSaved(k) {
    for (var i = 0; i < saved.length; i++) if (saved[i].k === k) return true;
    return false;
  }
  function toggleSave(route, offer, t) {
    var k = tripKey(route.id, offer.id, t);
    var i = -1;
    for (var j = 0; j < saved.length; j++) if (saved[j].k === k) { i = j; break; }
    if (i >= 0) { saved.splice(i, 1); }
    else {
      saved.unshift({
        k: k, routeId: route.id, from: route.from, to: route.to,
        companyId: offer.companyId, mode: offer.mode,
        dep: t.dep, arr: t.arr || '', dur: t.dur || '', type: t.type || '',
        no: t.no || '', price: t.price || '', note: t.note || '', savedAt: Date.now()
      });
    }
    persist();
    return i < 0;
  }
  function paintSavedBadge() {
    var btn = document.querySelector('.tabbar button[data-tab="trips"]');
    if (!btn) return;
    var b = btn.querySelector('.cnt');
    if (!saved.length) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('span'); b.className = 'cnt'; btn.appendChild(b); }
    b.textContent = saved.length;
  }

  // ---------- الحالة ----------
  var state = {
    tab: 'home',
    routeId: null,
    mode: 'all',
    company: 'all',
    query: '',
    open: {},     // offerId -> كل الرحلات؟
    filter: {},   // offerId -> group id
  };
  try { state.routeId = localStorage.getItem(LAST_ROUTE_KEY); } catch (e) {}
  if (!routeById(state.routeId)) state.routeId = D.routes[0].id;

  // ---------- أيقونات ----------
  var ICON = {
    train: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3.5" width="14" height="13" rx="3"/><path d="M5 11h14M9 20l1.6-3.5M15 20l-1.6-3.5"/></svg>',
    bus: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3.5" width="16" height="14" rx="3"/><path d="M4 11h16M7 17.5v2.5M17 17.5v2.5"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10a1 1 0 011 1v15l-6-4-6 4V5a1 1 0 011-1z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>'
  };
  function logoHTML(c) {
    if (c.logo) return '<span class="logo-tile"><img src="' + esc(c.logo) + '" alt="شعار ' + esc(c.name) + '"></span>';
    return '<span class="logo-tile ph">' + (c.type === 'train' ? ICON.train : ICON.bus) + '</span>';
  }

  // ---------- شرائح الخطوط السريعة ----------
  var QUICK = ['cairo-alexandria', 'alex-cairo', 'cairo-assiut', 'cairo-minya', 'cairo-luxor', 'cairo-aswan'];
  function paintChips() {
    var box = $('quickChips');
    box.innerHTML = '';
    QUICK.forEach(function (id) {
      var r = routeById(id);
      if (!r) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (id === state.routeId && state.tab === 'home' && !state.query ? ' on' : '');
      b.innerHTML = esc(r.from) + ' <span class="ar">←</span> ' + esc(r.to);
      b.addEventListener('click', function () {
        state.routeId = id;
        state.mode = 'all';
        state.company = 'all';
        state.query = '';
        $('q').value = '';
        $('qx').hidden = true;
        try { localStorage.setItem(LAST_ROUTE_KEY, id); } catch (e) {}
        showTab('home');
        paintAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      box.appendChild(b);
    });
  }

  // ---------- الرئيسية ----------
  function paintRouteHead() {
    var r = routeById(state.routeId);
    var tCount = tripsCount(r, 'train'), bCount = tripsCount(r, 'bus');
    var bits = [];
    if (tCount) bits.push(tCount + ' قطار');
    if (bCount) bits.push(bCount + ' أتوبيس');
    var seg = '';
    if (tCount && bCount) {
      seg = '<div class="segmented" id="seg">' +
        ['all', 'train', 'bus'].map(function (m) {
          return '<button type="button" data-mode="' + m + '"' + (state.mode === m ? ' class="on"' : '') + '>' +
            (m === 'all' ? 'الكل' : m === 'train' ? 'قطارات' : 'أتوبيسات') + '</button>';
        }).join('') + '</div>';
    }
    var cos = [];
    offersOf(r, state.mode).forEach(function (o) {
      if (!cos.some(function (x) { return x.id === o.companyId; })) cos.push({ id: o.companyId, name: company(o.companyId).name });
    });
    if (!cos.some(function (x) { return x.id === state.company; })) state.company = 'all';
    var coRow = cos.length > 1
      ? '<div class="trip-filters co-filter" id="coFilter">' +
          '<button type="button" data-co="all"' + (state.company === 'all' ? ' class="on"' : '') + '>كل الشركات</button>' +
          cos.map(function (x) {
            return '<button type="button" data-co="' + esc(x.id) + '"' + (state.company === x.id ? ' class="on"' : '') + '>' + esc(x.name) + '</button>';
          }).join('') + '</div>'
      : '';
    $('routeHead').innerHTML =
      '<div class="route-line">' + esc(r.from) + ' <span class="arrow">←</span> ' + esc(r.to) + '</div>' +
      '<p class="route-sub">' + bits.join(' · ') + ' · من مواقع الشركات الرسمية</p>' + seg + coRow;
    var s = $('seg');
    if (s) s.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      state.mode = b.getAttribute('data-mode');
      state.company = 'all';
      paintRouteHead();
      paintOffers();
    });
    var cf = $('coFilter');
    if (cf) cf.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      state.company = b.getAttribute('data-co');
      paintRouteHead();
      paintOffers();
    });
  }

  function tripRow(r, o, t) {
    var k = tripKey(r.id, o.id, t);
    var on = isSaved(k);
    var bits = ['<b>' + esc(t.type || modeName(o.mode)) + '</b>'];
    if (t.no) bits.push('<span class="no">' + esc(t.no) + '</span>');
    if (t.dur) bits.push('<span>' + esc(t.dur) + '</span>');
    var mid = bits.join('<i class="dot">·</i>') + (t.note ? '<span class="tn">' + esc(t.note) + '</span>' : '');
    return '<li class="trip">' +
      '<span class="times"><b>' + esc(t.dep) + '</b>' + (t.arr ? '<i>←</i><b>' + esc(String(t.arr).replace(/\s*\(.*\)\s*$/, '')) + '</b>' : '') + '</span>' +
      '<span class="mid">' + mid + '</span>' +
      '<span class="price">' + esc(priceText(t.price)) + '</span>' +
      '<button type="button" class="save' + (on ? ' on' : '') + '" data-k="' + esc(k) + '" aria-label="حفظ الرحلة في رحلاتي" aria-pressed="' + on + '">' + ICON.bookmark + '</button>' +
      '</li>';
  }

  function offerCard(r, o) {
    var c = company(o.companyId);
    var gid = state.filter[o.id] || 'all';
    var open = !!state.open[o.id];
    var groups = (o.groups || []).filter(function (g) { return o.trips.some(function (t) { return t.group === g.id; }); });
    var trips = o.trips.filter(function (t) { return gid === 'all' || t.group === gid; })
      .slice().sort(function (a, b) { return a.dep < b.dep ? -1 : 1; });
    var shown = open ? trips : trips.slice(0, LIMIT);

    var h = '<article class="offer" data-offer="' + esc(o.id) + '">' +
      '<div class="offer-head">' + logoHTML(c) +
      '<div class="offer-title"><h3>' + esc(c.name) + ' <span class="tag ' + (o.mode === 'train' ? '' : 'bus') + '">' + modeName(o.mode) + '</span></h3></div>' +
      (c.site ? '<a class="site-btn" href="' + esc(c.site) + '" target="_blank" rel="noopener">الموقع ↗</a>' : '') +
      '</div>' +
      (o.note ? '<p class="offer-note">' + esc(o.note) + '</p>' : '');

    if (groups.length > 1) {
      h += '<div class="trip-filters">' +
        '<button type="button" data-g="all"' + (gid === 'all' ? ' class="on"' : '') + '>الكل</button>' +
        groups.map(function (g) {
          return '<button type="button" data-g="' + esc(g.id) + '"' + (gid === g.id ? ' class="on"' : '') + '>' + esc(g.label) + '</button>';
        }).join('') + '</div>';
    }

    h += '<ul class="trips">' + shown.map(function (t) { return tripRow(r, o, t); }).join('') + '</ul>';

    if (trips.length > LIMIT) {
      h += '<button type="button" class="more">' + (open ? 'عرض أقل' : 'عرض كل الرحلات (' + trips.length + ')') + '</button>';
    }
    if (o.classes && o.classes.length) {
      h += '<details class="classes"><summary>أنواع ' + (o.mode === 'train' ? 'القطارات' : 'الأتوبيسات') + ' والأسعار</summary><div class="classes-list">' +
        o.classes.map(function (k) {
          var pr = (k.prices || []).map(function (p) { return esc(p.cls) + ' ' + esc(p.egp) + ' ج'; }).join(' / ');
          return '<div class="cls"><b>' + esc(k.name) + '</b>' + (pr ? '<span>' + pr + '</span>' : '') + '</div>';
        }).join('') + '</div></details>';
    }
    return h + '</article>';
  }

  function paintOffers() {
    var r = routeById(state.routeId);
    var list = offersOf(r, state.mode).filter(function (o) {
      return state.company === 'all' || o.companyId === state.company;
    });
    $('offers').innerHTML = list.length
      ? list.map(function (o) { return offerCard(r, o); }).join('')
      : '<p class="empty">مفيش عروض للنوع ده على الخط ده.</p>';
  }

  // ---------- البحث ----------
  function paintSearch() {
    var q = norm(state.query);
    var list = $('searchList');
    if (!q) { $('searchPanel').hidden = true; $('routePanel').hidden = false; return; }
    $('searchPanel').hidden = false;
    $('routePanel').hidden = true;
    var hits = D.routes.filter(function (r) {
      return norm(r.from + ' ' + r.to).indexOf(q) >= 0 || norm(r.from).indexOf(q) >= 0 || norm(r.to).indexOf(q) >= 0;
    });
    if (!hits.length) {
      list.innerHTML = '<p class="empty">مفيش خط بالاسم ده. جرّب اسم مدينة تانية زي القاهرة أو الإسكندرية.</p>';
      return;
    }
    list.innerHTML = hits.map(function (r) {
      var n = r.offers.reduce(function (a, o) { return a + o.trips.length; }, 0);
      return '<button type="button" class="res" data-route="' + esc(r.id) + '">' +
        '<span class="rt">' + esc(r.from) + ' ← ' + esc(r.to) + '</span>' +
        '<span class="rc">' + n + ' رحلة</span></button>';
    }).join('');
  }

  // ---------- رحلاتي ----------
  function nextRun(hhmm) {
    var p = String(hhmm || '').split(':');
    var now = new Date();
    var t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), parseInt(p[0] || 0, 10), parseInt(p[1] || 0, 10), 0, 0);
    if (t.getTime() <= now.getTime()) t.setDate(t.getDate() + 1);
    return t;
  }
  function leftText(ms) {
    var min = Math.max(1, Math.round(ms / 60000));
    var h = Math.floor(min / 60), m = min % 60;
    return h ? h + ' ساعة' + (m ? ' و' + m + ' دقيقة' : '') : m + ' دقيقة';
  }
  function dayWord(d) {
    var now = new Date();
    var a = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var b = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var diff = Math.round((b - a) / 86400000);
    return diff === 0 ? 'النهاردة' : diff === 1 ? 'بكرة' : '';
  }

  function paintSaved() {
    var box = $('savedList');
    $('tripsCount').textContent = saved.length ? saved.length + ' رحلة محفوظة على جهازك' : '';
    if (!saved.length) {
      box.innerHTML = '<p class="empty">لسه محفظتش رحلات. افتح أي خط من الرئيسية واضغط علامة الحفظ جنب الرحلة، وهتلاقيها هنا.<br>الرحلات المحفوظة بتفضل على جهازك حتى لو قفلت التطبيق.</p>';
      return;
    }
    box.innerHTML = saved.map(function (s, i) {
      var c = company(s.companyId);
      var nx = nextRun(s.dep);
      var ms = nx.getTime() - Date.now();
      var word = dayWord(nx);
      var when = word + ' ' + s.dep;
      return '<article class="card">' +
        '<div class="saved-head">' + logoHTML(c) +
        '<div style="flex:1;min-width:0"><div class="rt">' + esc(s.from) + ' ← ' + esc(s.to) + '</div>' +
        '<div class="saved-meta">' + esc(c.name) + ' · ' + modeName(s.mode) + (s.no ? ' · ' + esc(s.no) : '') + ' · ' + esc(dayWord(nx)) + '</div></div>' +
        '<button type="button" class="del" data-i="' + i + '" aria-label="شيل الرحلة من رحلاتي">' + ICON.trash + '</button></div>' +
        '<div class="saved-times"><b>' + esc(s.dep) + '</b><i>←</i><b>' + esc(s.arr || '—') + '</b>' +
        (s.dur ? '<span class="muted small">' + esc(s.dur) + '</span>' : '') +
        (s.price ? '<span class="muted small">· ' + esc(priceText(s.price)) + '</span>' : '') + '</div>' +
        (s.note ? '<div class="saved-meta">' + esc(s.note) + '</div>' : '') +
        '<div class="countdown">⏱ باقي ' + leftText(ms) + '</div>' +
        '</article>';
    }).join('');
  }

  // ---------- الشركات ----------
  function paintCompanies() {
    $('companyList').innerHTML = D.companies.map(function (c) {
      return '<article class="card">' +
        '<div class="co-head">' + logoHTML(c) +
        '<div style="flex:1;min-width:0"><h3 class="card-title" style="margin:0">' + esc(c.name) + ' <span class="tag ' + (c.type === 'train' ? '' : 'bus') + '">' + modeName(c.type) + '</span></h3>' +
        (c.full && c.full !== c.name ? '<div class="saved-meta">' + esc(c.full) + '</div>' : '') + '</div>' +
        (c.site ? '<a class="site-btn" href="' + esc(c.site) + '" target="_blank" rel="noopener">الموقع ↗</a>' : '') +
        '</div>' +
        (c.note ? '<p class="co-note">' + esc(c.note) + '</p>' : '') +
        ((c.phones && c.phones.length) ? '<p class="co-note">' + c.phones.map(function (p) {
          return esc(p.label) + ': <a href="tel:' + esc(p.num) + '">' + esc(p.num) + '</a>';
        }).join(' · ') + '</p>' : '') +
        '</article>';
    }).join('');
  }

  // ---------- المصادر ----------
  function paintSources() {
    var keys = Object.keys(D.sources);
    $('sourceList').innerHTML = keys.map(function (k, i) {
      var s = D.sources[k];
      return '<article class="card src-card"><span class="num">' + (i + 1) + '</span><div style="flex:1;min-width:0">' +
        '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a>' +
        '<div class="u">' + esc(s.url) + '</div>' +
        '<div class="saved-meta">اتفتح بتاريخ ' + esc(arDate(s.date)) + '</div></div></article>';
    }).join('') +
      '<p class="small muted" style="text-align:center;padding:4px 8px">البيانات اللي في التطبيق اتجمعت من المصادر دي بتاريخ ' + esc(arDate(D.lastChecked)) + '.</p>';
  }

  // ---------- معلومات ----------
  function paintInfo() {
    $('dataDate').textContent = arDate(D.lastChecked);
    $('version').textContent = 'ع الطريق · الإصدار ' + (D.app.version || '22');
    $('netState').textContent = navigator.onLine
      ? 'التطبيق شغال من غير نت. البيانات محفوظة جوه التطبيق، والتحديث بيتم لما تضغط الزرار.'
      : 'مفيش نت دلوقتي، وده مش مشكلة: كل المواعيد محفوظة جوه التطبيق.';
  }
  function parseData(txt) {
    try {
      var i = txt.indexOf('window.ALA_DATA');
      if (i < 0) return null;
      var d = JSON.parse(txt.slice(txt.indexOf('=', i) + 1, txt.lastIndexOf(';')));
      if (!d || !Array.isArray(d.routes) || !d.routes.length || !Array.isArray(d.companies) || !d.sources) return null;
      return d;
    } catch (e) { return null; }
  }
  function officialOnly(d) {
    var okIds = {}, okCo = {};
    Object.keys(D.sources).forEach(function (k) { okIds[k] = 1; });
    D.companies.forEach(function (c) { okCo[c.id] = 1; });
    return d.routes.every(function (r) {
      return r.offers && r.offers.every(function (o) {
        return o.companyId in okCo && o.source && o.source.every(function (s) { return s in okIds; });
      });
    });
  }
  function refresh() {
    var btn = $('refreshBtn'), msg = $('refreshMsg');
    btn.disabled = true;
    msg.className = 'small muted';
    msg.textContent = 'بنجيب أحدث نسخة…';
    var done = function (text, bad) {
      btn.disabled = false;
      msg.className = 'small ' + (bad ? '' : 'muted');
      msg.textContent = text;
    };
    if (!navigator.onLine) { done('مفيش نت دلوقتي. البيانات اللي على جهازك شغالة لحد ' + arDate(D.lastChecked) + '.', true); return; }
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
    fetch(REMOTE + '?t=' + Date.now(), { cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error('http'); return r.text(); })
      .then(function (txt) {
        clearTimeout(timer);
        var d = parseData(txt);
        if (!d) throw new Error('bad');
        if (!officialOnly(d)) throw new Error('unofficial');
        if (String(d.lastChecked) < String(D.lastChecked)) throw new Error('old');
        if (String(d.lastChecked) === String(D.lastChecked)) {
          done('مفيش تحديث أحدث. بياناتك محدثة حتى ' + arDate(D.lastChecked) + '.');
          return;
        }
        D = d;
        window.ALA_DATA = d;
        try { localStorage.removeItem('alaRemote22'); } catch (e) {}
        paintAll();
        done('اتحدثت البيانات حتى ' + arDate(d.lastChecked) + '.');
      })
      .catch(function () {
        clearTimeout(timer);
        done('مش قادر يجيب تحديث دلوقتي. البيانات اللي معاك شغالة لحد ' + arDate(D.lastChecked) + '.', true);
      });
  }

  // ---------- التبويبات ----------
  var SCREENS = { home: 's-home', trips: 's-trips', companies: 's-companies', sources: 's-sources', info: 's-info' };
  function showTab(tab) {
    state.tab = tab;
    Object.keys(SCREENS).forEach(function (k) { $(SCREENS[k]).hidden = k !== tab; });
    Array.prototype.forEach.call(document.querySelectorAll('.tabbar button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-tab') === tab);
    });
    if (tab === 'trips') paintSaved();
    if (tab === 'companies') paintCompanies();
    if (tab === 'sources') paintSources();
    if (tab === 'info') paintInfo();
    paintChips();
    window.scrollTo({ top: 0 });
  }

  function paintAll() {
    paintChips();
    paintRouteHead();
    paintOffers();
    paintSearch();
    paintSavedBadge();
  }

  // ---------- الأحداث ----------
  $('tabbar').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) showTab(b.getAttribute('data-tab'));
  });

  $('offers').addEventListener('click', function (e) {
    var r = routeById(state.routeId);
    var saveBtn = e.target.closest('.save');
    if (saveBtn) {
      var card = saveBtn.closest('.offer');
      var o = r.offers.filter(function (x) { return x.id === card.getAttribute('data-offer'); })[0];
      var t = null;
      var key = saveBtn.getAttribute('data-k');
      o.trips.forEach(function (x) { if (tripKey(r.id, o.id, x) === key) t = x; });
      if (!t) return;
      var nowOn = toggleSave(r, o, t);
      saveBtn.classList.toggle('on', nowOn);
      saveBtn.setAttribute('aria-pressed', String(nowOn));
      return;
    }
    var g = e.target.closest('.trip-filters button');
    if (g) {
      var card2 = g.closest('.offer');
      state.filter[card2.getAttribute('data-offer')] = g.getAttribute('data-g');
      paintOffers();
      return;
    }
    var more = e.target.closest('.more');
    if (more) {
      var card3 = more.closest('.offer');
      var id = card3.getAttribute('data-offer');
      state.open[id] = !state.open[id];
      paintOffers();
    }
  });

  $('q').addEventListener('input', function (e) {
    state.query = e.target.value;
    $('qx').hidden = !state.query;
    paintSearch();
  });
  $('qx').addEventListener('click', function () {
    state.query = '';
    $('q').value = '';
    $('qx').hidden = true;
    paintSearch();
    $('q').focus();
  });
  $('searchList').addEventListener('click', function (e) {
    var b = e.target.closest('.res');
    if (!b) return;
    state.routeId = b.getAttribute('data-route');
    state.mode = 'all';
    state.query = '';
    $('q').value = '';
    $('qx').hidden = true;
    try { localStorage.setItem(LAST_ROUTE_KEY, state.routeId); } catch (e2) {}
    paintAll();
    $('q').blur();
  });
  $('savedList').addEventListener('click', function (e) {
    var b = e.target.closest('.del');
    if (!b) return;
    saved.splice(parseInt(b.getAttribute('data-i'), 10), 1);
    persist();
    paintSaved();
  });
  $('refreshBtn').addEventListener('click', refresh);
  window.addEventListener('online', paintInfo);
  window.addEventListener('offline', paintInfo);
  window.addEventListener('scroll', function () {
    $('topbar').classList.toggle('stuck', window.scrollY > 4);
  }, { passive: true });

  // ---------- التشغيل ----------
  var hashTab = (location.hash || '').replace('#', '');
  if (SCREENS[hashTab] && hashTab !== 'home') showTab(hashTab);
  paintAll();
  paintInfo();
  paintCompanies();
  paintSources();
  setInterval(function () { if (state.tab === 'trips' && saved.length) paintSaved(); }, 60000);
})();


/* تسجيل البيانات وزرار تحميل الـ APK: من الموقع بس، والتطبيق مش بيستخدمهم. */
(function () {
  'use strict';
  var D = window.ALA_DATA || {}, ap = D.app || {};
  var form = document.getElementById('signupForm');
  if (form) {
    var inp = form.querySelector('input[type=email],input[type=tel]');
    var msg = form.querySelector('.sgmsg');
    form.addEventListener('change', function (e) {
      if (e.target.type !== 'radio') return;
      var em = e.target.value === 'email';
      inp.type = em ? 'email' : 'tel';
      inp.inputMode = em ? 'email' : 'tel';
      inp.placeholder = em ? 'name@example.com' : '01xxxxxxxxx';
      inp.value = '';
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = inp.value.trim(), em = inp.type === 'email';
      var ok = em ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val) : /^\+?[0-9]{8,15}$/.test(val.replace(/[\s-]/g, ''));
      if (!ok) { msg.textContent = em ? 'اكتب إيميل صحيح.' : 'اكتب رقم موبايل صحيح.'; return; }
      var ep = ap.signupEndpoint || '', key = ap.signupKey || '';
      if (!ep || !key) { msg.textContent = 'التسجيل لسه مش شغال. هيتفعل قريبًا.'; return; }
      var btn = form.querySelector('button[type=submit]');
      if (btn) btn.disabled = true;
      msg.textContent = 'جاري الإرسال...';
      var body = { access_key: key, subject: 'تسجيل جديد في ع الطريق', from_name: 'ع الطريق', type: em ? 'إيميل' : 'رقم موبايل', value: val, botcheck: '' };
      if (em) body.email = val;
      fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (x) {
          if (x.ok && x.j && x.j.success) { msg.textContent = 'تم التسجيل. شكرًا!'; inp.value = ''; }
          else { msg.textContent = 'التسجيل ما تمش. جرب تاني بعد شوية.'; }
        })
        .catch(function () { msg.textContent = 'مفيش اتصال بالنت أو حصل خطأ. جرب تاني.'; })
        .then(function () { if (btn) btn.disabled = false; });
    });
  }
  var apk = document.getElementById('dlApk');
  if (apk) {
    var inApp = location.protocol === 'file:' || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
    if (!inApp) apk.hidden = false;
    var v = document.getElementById('apkVer');
    if (v && ap.version) v.textContent = 'نسخة ' + ap.version + ' · ملف APK';
  }
})();
