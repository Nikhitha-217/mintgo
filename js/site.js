/* Mintgo, shared behaviour for every page.
   Builds the header, footer and chat, then runs the
   parts the current page asks for (body data-page="..."). */
{
const M = window.MG;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rs = n => '₹' + Math.round(n).toLocaleString('en-IN');
const ic = (n, st = '') => `<svg class="ic" aria-hidden="true"${st ? ` style="${st}"` : ''}><use href="#i-${n}"/></svg>`;
const ar = `<span class="ar">${ic('arrow')}</span>`;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const page = document.body.dataset.page;
const C = M.contact, plan0 = Math.max(0, M.plans.findIndex(p => p.feat));
const fancy = t => esc(t).replace(/\*(.+?)\*/g, '<em>$1</em>');
const wa = t => `https://wa.me/${C.whatsapp.length === 10 ? '91' + C.whatsapp : C.whatsapp}?text=${encodeURIComponent(t)}`;
$$('[data-bind]').forEach(el => { el.innerHTML = fancy(el.dataset.bind.split('.').reduce((o, k) => o[k], M)); });
/* sends a form to the server; false means there is no server (static preview) */
async function post(data) {
  let r;
  try { r = await fetch('api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-mintgo': '1' }, body: JSON.stringify(data) }); } catch (e) { return false; }
  if (!(r.headers.get('content-type') || '').includes('json')) return false;
  const j = await r.json();
  if (!r.ok) throw new Error(j.error || 'Something went wrong. Please try again.');
  return j;
}
document.documentElement.classList.add('js');
if (!$('#nav')) { const f = window.mgFrame(M, page); document.body.insertAdjacentHTML('afterbegin', f.top); document.body.insertAdjacentHTML('beforeend', f.bottom); }


/* header and mobile menu */
if ($('.ann')) document.body.classList.add('has-ann');
const menu = $('#menu'), mb = $('#menuBtn');
const setMenu = o => { menu.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; if (o) $('#menuX').focus(); else mb.focus(); };
mb.addEventListener('click', () => setMenu(true));
$('#menuX').addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false); });

/* nav hides on scroll down, returns on scroll up */
let lastY = 0;
const nav = $('#nav');
addEventListener('scroll', () => { const y = scrollY; nav.classList.toggle('hide', y > lastY && y > 300); lastY = y; }, { passive: true });

/* footer */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#toTop').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); });

/* scroll reveal and counters */
const revealer = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  revealer.unobserve(e.target);
  if (e.target.dataset.count) countUp(e.target);
}), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
const watch = () => $$('.rv:not(.in),[data-count]:not(.in)').forEach(el => revealer.observe(el));
function countUp(el) {
  const to = +el.dataset.count, pre = el.dataset.pre || '', suf = el.dataset.suf || '';
  if (calm) { el.textContent = pre + to.toLocaleString('en-IN') + suf; return; }
  const t0 = performance.now(), d = 1600;
  const tick = t => { const k = Math.min(1, (t - t0) / d), v = to * (1 - (1 - k) ** 3); el.textContent = pre + Math.round(v).toLocaleString('en-IN') + suf; if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}

/* area coverage check, shared by home, booking and chat */
const allAreas = M.zones.flatMap(z => z.a.map(a => ({ a, z: z.n })));
const findArea = v => { const s = v.toLowerCase().trim(); return s ? allAreas.find(x => s.includes(x.a.toLowerCase()) || (s.length > 2 && x.a.toLowerCase().startsWith(s))) : null; };
function finder(box) {
  const inp = $('input', box), list = $('.sug', box), out = box.parentElement.querySelector('.fmsg');
  let idx = -1, items = [];
  const close = () => { list.classList.remove('on'); inp.setAttribute('aria-expanded', 'false'); idx = -1; };
  const show = () => {
    const s = inp.value.toLowerCase().trim();
    items = s ? allAreas.filter(x => x.a.toLowerCase().includes(s)).slice(0, 6) : [];
    list.innerHTML = items.map((x, i) => `<li role="option" id="${list.id}-${i}" aria-selected="${i === idx}">${esc(x.a)}<small>${esc(x.z)}</small></li>`).join('');
    list.classList.toggle('on', items.length > 0); inp.setAttribute('aria-expanded', items.length > 0);
  };
  const check = () => {
    const v = inp.value.trim(); close();
    if (!v) { out.textContent = 'Type your society name or area to check morning slots.'; return; }
    const hit = findArea(v);
    store.set('mg-area', v);
    out.innerHTML = hit ? `Good news: <b>${esc(hit.a)}</b> is in our Phase-1 area (${esc(hit.z)}). <a href="book.html">Hold your 5–10 AM slot</a>`
      : `We are opening corridor by corridor. <a href="book.html">Request a trial</a> and we will tell you when ${esc(v)} goes live.`;
    const z = $('#zones'); if (z) markZones(hit && hit.a);
  };
  inp.addEventListener('input', () => { idx = -1; show(); });
  inp.addEventListener('keydown', e => {
    if (!list.classList.contains('on')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; show(); inp.setAttribute('aria-activedescendant', `${list.id}-${idx}`); }
    else if (e.key === 'Enter' && idx > -1) { e.preventDefault(); inp.value = items[idx].a; check(); }
    else if (e.key === 'Escape') close();
  });
  list.addEventListener('mousedown', e => { const li = e.target.closest('li'); if (!li) return; e.preventDefault(); inp.value = items[[...list.children].indexOf(li)].a; check(); });
  inp.addEventListener('blur', () => setTimeout(close, 120));
  $('form', box).addEventListener('submit', e => { e.preventDefault(); check(); });
}
$$('.find').forEach(finder);
function markZones(a) { $$('#zones .locs span').forEach(s => s.classList.toggle('hit', s.textContent === a)); }

/* live morning shift card */
const live = $('#live');
if (live) {
  const upd = () => {
    const d = new Date(), h = d.getHours() + d.getMinutes() / 60;
    const tm = d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    let s;
    if (h >= 5 && h < 10) s = 'Crew on shift now, proof by 10:00 AM';
    else { const nx = new Date(d); if (h >= 10) nx.setDate(nx.getDate() + 1); nx.setHours(5, 0, 0, 0); const m = Math.round((nx - d) / 60000); s = `Next shift starts in ${Math.floor(m / 60)}h ${m % 60}m`; }
    live.innerHTML = `<b><span class="pulse"></span>Morning shift</b><div class="t">${tm}</div><span>${s}</span>`;
  };
  upd(); setInterval(upd, 30000);
}

/* plan cards with car segment toggle (home teaser rows, plans page) */
let seg = store.get('mg-seg', '');
if (!M.segments.includes(seg)) seg = M.segments[1] || M.segments[0];
const price = (pl, s = seg) => pl.prices[M.segments.indexOf(s)];
const incl = pl => M.services.filter(s => pl.inc[s.id]).map(s => [s.n, pl.inc[s.id] === 'Yes' ? '' : pl.inc[s.id]]);
const segBar = (el, onPick) => {
  const draw = () => { el.innerHTML = M.segments.map(s => `<button type="button" aria-pressed="${s === seg}" data-s="${esc(s)}">${esc(s)}</button>`).join(''); };
  draw();
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; seg = b.dataset.s; store.set('mg-seg', seg); draw(); [...el.children][M.segments.indexOf(seg)].focus(); onPick(); });
};
const planGrid = $('#planGrid');
if (planGrid) {
  const draw = () => {
    planGrid.innerHTML = M.plans.map(p => `<article class="plan${p.feat ? ' feat' : ''}"><div class="nm"><h3>${esc(p.n)}</h3>${p.feat ? '<span class="pill">Most chosen</span>' : ''}</div>
<p class="per">${esc(p.d)}</p><div class="pr">${rs(price(p))}<small> a month</small></div>
<ul>${incl(p).map(([n, v]) => `<li>${ic('check')}<span>${esc(n)}</span>${v ? `<b>${esc(v)}</b>` : ''}</li>`).join('')}</ul>
<a class="btn ${p.feat ? '' : 'acc'}" href="book.html#${p.id}">Start free trial${ar}</a></article>`).join('');
  };
  segBar($('#seg'), () => { draw(); calc && calc(); drawMatrix(); });
  draw();
}
/* every service against every package */
function drawMatrix() {
  const mx = $('#matrix'); if (!mx) return;
  mx.innerHTML = `<table class="mx"><thead><tr><th scope="col">Service</th>${M.plans.map(p => `<th scope="col"${p.feat ? ' class="us"' : ''}>${esc(p.n.replace(/^Mintgo /, ''))}</th>`).join('')}</tr></thead><tbody>
${M.services.map(s => `<tr><th scope="row"><span>${ic(s.i)}${esc(s.n)}</span></th>${M.plans.map(p => { const v = p.inc[s.id]; return `<td${p.feat ? ' class="us"' : ''}>${!v ? '<span class="no">Not included</span>' : v === 'Yes' ? ic('check') + '<span class="sr">Included</span>' : esc(v)}</td>`; }).join('')}</tr>`).join('')}
<tr class="tot"><th scope="row">${esc(seg)}, a month</th>${M.plans.map(p => `<td${p.feat ? ' class="us"' : ''}>${rs(price(p))}</td>`).join('')}</tr></tbody></table>`;
}
drawMatrix();

/* services: short list on the home page, full list on the services page */
const inPlans = s => M.plans.map(p => { const v = p.inc[s.id]; return `<li${v ? '' : ' class="off"'}><i>${v ? ic('check') : ''}</i><span>${esc(p.n.replace(/^Mintgo /, ''))}</span><b>${v ? esc(v === 'Yes' ? 'Included' : v) : 'Not included'}</b></li>`; }).join('');
const sv = $('#svcShort');
if (sv) sv.innerHTML = M.services.map(s => `<li>${ic(s.i)}<div><h3>${esc(s.n)}</h3><p>${esc(M.plans.every(p => p.inc[s.id]) ? 'In every package' : M.plans.filter(p => p.inc[s.id]).map(p => p.n.replace(/^Mintgo /, '')).join(' and ') || 'On request')}</p></div></li>`).join('');
const sf = $('#svcFull');
if (sf) sf.innerHTML = M.services.map(s => `<li><div class="stage" data-scene="${esc(s.i)}"></div><h3>${esc(s.n)}</h3><p>${esc(s.d)}</p><ul class="inp" aria-label="Packages with this service">${inPlans(s)}</ul></li>`).join('');

/* before and after photos added from the admin panel */
const gal = $('#gallery');
if (gal && M.gallery.length) { gal.hidden = false; $('.gal', gal).innerHTML = M.gallery.map(g => `<figure><div><img src="${esc(g.before)}" alt="Before: ${esc(g.cap)}" loading="lazy"><img src="${esc(g.after)}" alt="After: ${esc(g.cap)}" loading="lazy"></div><figcaption>${esc(g.cap)}</figcaption></figure>`).join(''); }

/* the 8-minute loop */
const loop = $('#loop');
if (loop) {
  const path = $('#lpath'), run = $('#lrun'), car = $('#lcar'), tabs = $$('[role=tab]', loop), len = path.getTotalLength();
  const stop = [0, .125, .75, 1], show = ['5:00', '0–1', '1–6', '6–8'], unit = ['AM', 'min', 'min', 'min'];
  let at = 0, cur = 0, raf = 0, timer = 0;
  const place = f => { const q = path.getPointAtLength((f % 1) * len); car.setAttribute('transform', `translate(${q.x} ${q.y})`); run.style.strokeDashoffset = 1 - f; at = f; };
  const go = (n, auto) => {
    cur = n; tabs.forEach((t, i) => { t.setAttribute('aria-selected', i === n); t.tabIndex = i === n ? 0 : -1; });
    $('#ltime').textContent = show[n]; $('#lunit').textContent = unit[n];
    cancelAnimationFrame(raf); clearTimeout(timer);
    const from = n === 0 ? 0 : at, to = stop[n], t0 = performance.now(), d = calm ? 1 : 1500;
    const step = t => { const k = Math.min(1, Math.max(0, (t - t0) / d)), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; place(from + (to - from) * e); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    if (auto && !calm) timer = setTimeout(() => go((n + 1) % 4, true), n ? 3800 : 2200);
  };
  const seen = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { seen.disconnect(); go(0, true); } }, { threshold: .3 });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { seen.disconnect(); go(i); });
    t.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + 4) % 4; seen.disconnect(); go(n); tabs[n].focus(); } });
  });
  place(0);
  seen.observe(loop);
}

/* price calculator */
let calc = null;
const cBox = $('#calc');
if (cBox) {
  let plan = plan0, cars = 1;
  const pOpts = $('#cPlan');
  const drawOpts = () => { pOpts.innerHTML = M.plans.map((p, i) => `<button class="opt" type="button" aria-pressed="${i === plan}" data-i="${i}">${esc(p.n)}</button>`).join(''); };
  pOpts.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; plan = +b.dataset.i; drawOpts(); calc(); });
  $('#cMinus').addEventListener('click', () => { cars = Math.max(1, cars - 1); calc(); });
  $('#cPlus').addEventListener('click', () => { cars = Math.min(6, cars + 1); calc(); });
  calc = () => {
    const pr = price(M.plans[plan]), w = M.plans[plan].washes, tot = pr * cars;
    $('#cCars').value = cars;
    $('#cSegName').textContent = seg;
    $('#cTot').textContent = rs(tot);
    $('#cWash').textContent = rs(pr / w);
    $('#cYear').textContent = rs(tot * 12);
    $('#cWater').textContent = (w * 180 * cars * 12).toLocaleString('en-IN') + ' L';
    $('#cWashes').textContent = (w * cars).toLocaleString('en-IN');
  };
  drawOpts(); calc();
}

/* blog: cards on the home page, list and article on the blog page */
const day = s => new Date(s + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const postUrl = p => 'blog.html' + (M.live ? '?post=' : '#') + p.id;
const posts = [...(M.posts || [])].sort((a, b) => b.date.localeCompare(a.date));
const small = s => s.replace(/^(assets\/ph-[a-z0-9]+)\.webp$/, '$1-s.webp');
const postCard = p => `<a class="post" href="${postUrl(p)}"><span class="pi"><img src="${esc(small(p.img || 'assets/ph-light.webp'))}" alt="" loading="lazy" decoding="async"></span><span class="pm2">${esc(p.c)} · ${day(p.date)}</span><h3>${esc(p.t)}</h3><p>${esc(p.s)}</p><span class="more">Read${ic('arrow')}</span></a>`;
const bh = $('#blogHome');
if (bh) { bh.innerHTML = posts.slice(0, 3).map(postCard).join(''); if (!posts.length) bh.closest('section').hidden = true; }
const bl = $('#blog');
if (bl) {
  const want = new URLSearchParams(location.search).get('post') || location.hash.slice(1), p = posts.find(x => x.id === want);
  if (p) {
    $('.phead h1').textContent = p.t; $('.phead .lead').textContent = p.s; document.title = p.t + ' | Mintgo blog';
    const body = p.body.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map(b => b.startsWith('## ') ? `<h2>${esc(b.slice(3))}</h2>` : b.split('\n').every(l => l.startsWith('- ')) ? `<ul>${b.split('\n').map(l => `<li>${esc(l.slice(2))}</li>`).join('')}</ul>` : `<p>${esc(b)}</p>`).join('');
    const rest = posts.filter(x => x !== p).slice(0, 3);
    bl.innerHTML = `<article class="read"><p class="pm2">${esc(p.c)} · ${day(p.date)}</p>${p.img ? `<img src="${esc(p.img)}" alt="">` : ''}${body}<p class="back"><a class="btn" href="blog.html">All articles${ar}</a></p></article>${rest.length ? `<h2 class="nexth">Read next</h2><div class="posts">${rest.map(postCard).join('')}</div>` : ''}`;
  } else bl.innerHTML = posts.length ? `<div class="posts lead1">${posts.map(postCard).join('')}</div>` : '<p class="lead">New articles are on the way.</p>';
  addEventListener('hashchange', () => location.reload());
}

/* home: care window and the daily water figure from the admin panel */
const wn = $('#wNum');
if (wn) {
  $('#mSlots').innerHTML = M.slots.map(s => `<li>${esc(s)}</li>`).join('');
  const w = M.water || {}, n = w.litres || 180;
  if (w.litres) {
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()), washes = Math.round(n / 180);
    $('#wLabel').textContent = !w.date || w.date === today ? 'Water saved today' : 'Water saved on ' + new Date(w.date + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    $('#wText').textContent = (washes > 1 ? `About as much as ${washes.toLocaleString('en-IN')} hose washes would use. ` : '') + 'No wet floors, no algae, no tanker water.';
  }
  const show = v => { wn.textContent = Math.round(v).toLocaleString('en-IN'); };
  show(n);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return;
    o.disconnect(); const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1600); show(n * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, { threshold: .4 }).observe(wn);
}

/* guarantees */
const gl = $('#guar');
if (gl) gl.innerHTML = M.guarantees.map(g => `<div class="card rv" style="display:flex;flex-direction:column;gap:14px"><span class="dot">${ic(g.i)}</span><b>${esc(g.t)}</b><p>${esc(g.p)}</p></div>`).join('');

/* coverage zones */
const zl = $('#zones');
if (zl) zl.innerHTML = M.zones.map((z, i) => `<div class="card rv"><h3>${esc(z.n)}</h3><div class="locs">${z.a.map(a => `<span>${esc(a)}</span>`).join('')}</div></div>`).join('');

/* FAQ with search and categories */
const fq = $('#faqList');
if (fq) {
  const cats = ['All', ...new Set(M.faqs.map(f => f.c))];
  let cat = 'All', q = '';
  const tabs = $('#faqTabs');
  const draw = () => {
    tabs.innerHTML = cats.map(c => `<button class="opt" type="button" aria-pressed="${c === cat}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
    const s = q.toLowerCase();
    const list = M.faqs.filter(f => (cat === 'All' || f.c === cat) && (!s || (f.q + ' ' + f.a).toLowerCase().includes(s)));
    fq.innerHTML = list.length ? list.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary><span>${esc(f.q)}</span><span class="pm">${ic('plus')}</span></summary><p>${esc(f.a)}</p></details>`).join('')
      : `<p style="padding:28px 0">No answer matches “${esc(q)}”. <a href="#" data-chat>Ask our mascot</a>, or write to us and a person from our team will follow up.</p>`;
  };
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cat = b.dataset.c; draw(); });
  $('#faqQ').addEventListener('input', e => { q = e.target.value; draw(); });
  draw();
}
const fqh = $('#faqHome');
if (fqh) fqh.innerHTML = M.faqs.slice(0, 4).map((f, i) => `<details${i === 0 ? ' open' : ''}><summary><span>${esc(f.q)}</span><span class="pm">${ic('plus')}</span></summary><p>${esc(f.a)}</p></details>`).join('');

/* the customer's own "send on WhatsApp" button: shown when Mintgo's number is set and the server is not already alerting the owner */
const waBtn = (r, kind, rows) => !C.whatsapp || (r && r.alert) ? '' : `<p class="fine2">${r ? 'WhatsApp opens with your details too.' : 'One last step: WhatsApp opens with your details.'} Press send there so our team gets them. If it did not open, use this button.</p><a class="btn" href="${esc(wa([`Hi Mintgo, I have sent a request: ${kind}`, ...rows.filter(x => x[1]).map(x => x[0] + ': ' + x[1]), ...(r ? ['Reference: ' + r.ref] : [])].join('\n')))}" target="_blank" rel="noopener">Send on WhatsApp${ar}</a>`;
/* opens that WhatsApp message as soon as the form is sent; if the browser blocks it, the button is still there */
const waOpen = box => { const a = $('a[href^="https://wa.me/"]', box); if (a) window.open(a.href, '_blank', 'noopener'); };
const ASK = { society: 'Society', role: 'Role', cars: 'Cars', name: 'Name', phone: 'Phone', topic: 'Topic', msg: 'Message' };

/* simple validated forms */
const NOTE = C.whatsapp ? '' : '<p class="fine2">Preview: the booking server is not running here, so nothing was sent.</p>';
$$('form[data-save]').forEach(f => {
  f.addEventListener('submit', async e => {
    e.preventDefault();
    let ok = true;
    $$('[required]', f).forEach(inp => {
      const fl = inp.closest('.fl'), er = $('.err', fl);
      let m = '';
      if (!inp.value.trim()) m = 'Please fill this in.';
      else if (inp.type === 'tel' && !/^[6-9]\d{9}$/.test(inp.value.replace(/\D/g, '').slice(-10))) m = 'Enter a 10-digit mobile number.';
      else if (inp.type === 'email' && !/^\S+@\S+\.\S+$/.test(inp.value)) m = 'Enter a valid email.';
      fl.classList.toggle('bad', !!m); if (er) er.textContent = m;
      if (m && ok) { inp.focus(); ok = false; }
    });
    if (!ok) return;
    const data = Object.fromEntries(new FormData(f)), btn = $('button[type=submit]', f);
    btn.disabled = true;
    try {
      const r = await post({ ...data, type: f.dataset.save });
      f.innerHTML = `<div class="ok" role="status"><span class="dot">${ic('check')}</span><h3>Thank you, ${esc(data.name)}.</h3>${r ? `<span class="ref">${esc(r.ref)}</span><p>${esc(f.dataset.done)}</p>` : NOTE}${waBtn(r, f.dataset.save === 'rwa' ? 'society' : 'message', Object.keys(ASK).map(k => [ASK[k], data[k]]))}</div>`;
      waOpen(f);
    } catch (x) { btn.disabled = false; let m = $('.formerr', f); if (!m) { btn.insertAdjacentHTML('beforebegin', '<p class="formerr" role="alert"></p>'); m = $('.formerr', f); } m.textContent = x.message; }
  });
});

/* booking wizard */
const wz = $('#wizard');
if (wz) {
  const pid = location.hash.slice(1);
  const st = Object.assign({ step: 0, society: store.get('mg-area', ''), tower: '', seg, model: '', plan: plan0, slot: M.slots[0], name: '', phone: '' }, store.get('mg-draft', {}));
  const pi = M.plans.findIndex(p => p.id === pid); if (pi > -1) st.plan = pi;
  if (store.get('mg-seg') || !M.segments.includes(st.seg)) st.seg = seg;
  if (!M.plans[st.plan]) st.plan = plan0;
  if (!M.slots.includes(st.slot)) st.slot = M.slots[0];
  const panes = $$('.pane', wz), bars = $$('#prog i');
  const save = () => store.set('mg-draft', st);
  const fmtD = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  const sum = () => {
    const p = M.plans[st.plan], pr = price(p, st.seg);
    const t = new Date(); const day = n => { const d = new Date(t); d.setDate(d.getDate() + n); return d; };
    const cov = findArea(st.society);
    $('#sum').innerHTML = `<span class="eyebrow">Your trial</span><h3>${esc(p.n)}</h3>
<dl><dt>Society</dt><dd>${esc(st.society || '—')}</dd><dt>Coverage</dt><dd>${st.society ? (cov ? 'Phase-1 area' : 'Waitlist') : '—'}</dd><dt>Car</dt><dd>${esc(st.seg)}${st.model ? ', ' + esc(st.model) : ''}</dd><dt>Slot</dt><dd>${esc(st.slot)}</dd></dl>
<div><span class="tot">₹0</span> <span class="mut">today</span></div>
<div class="tl2"><div><span>Free trial</span><b>${fmtD(day(1))} – ${fmtD(day(7))}</b></div><div><span>Reminder</span><b>${fmtD(day(6))}</b></div><div><span>AutoPay from ${fmtD(day(8))}</span><b>${rs(pr)}/mo</b></div></div>`;
  };
  const pickers = () => {
    $('#wSeg').innerHTML = M.segments.map(s => `<button type="button" aria-pressed="${s === st.seg}" data-v="${esc(s)}"><b>${esc(s)}</b><span>${rs(Math.min(...M.plans.map(p => price(p, s))))}+</span></button>`).join('');
    $('#wPlan').innerHTML = M.plans.map((p, i) => `<button type="button" aria-pressed="${i === st.plan}" data-v="${i}"><b>${esc(p.n)}</b><span>${rs(price(p, st.seg))}</span><small>${esc(p.d)}</small></button>`).join('');
    $('#wSlot').innerHTML = M.slots.map(s => `<button class="opt" type="button" aria-pressed="${s === st.slot}" data-v="${esc(s)}">${esc(s)}</button>`).join('');
  };
  const go = n => {
    st.step = n; save();
    panes.forEach((p, i) => p.classList.toggle('on', i === n));
    bars.forEach((b, i) => b.classList.toggle('on', i <= n));
    $('#stepNo').textContent = `Step ${n + 1} of ${panes.length}`;
    const h = panes[n].querySelector('h2'); if (h && document.activeElement !== document.body) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    sum();
  };
  const bind = (id, k, num) => $('#' + id).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st[k] = num ? +b.dataset.v : b.dataset.v; pickers(); save(); sum(); });
  bind('wSeg', 'seg'); bind('wPlan', 'plan', true); bind('wSlot', 'slot');
  $$('[data-k]', wz).forEach(inp => { inp.value = st[inp.dataset.k] || ''; inp.addEventListener('input', () => { st[inp.dataset.k] = inp.value; save(); sum(); }); });
  const need = n => {
    const req = $$('[data-k][required]', panes[n]); let ok = true;
    req.forEach(inp => {
      const fl = inp.closest('.fl'), er = $('.err', fl); let m = '';
      if (!inp.value.trim()) m = 'Please fill this in.';
      else if (inp.type === 'tel' && !/^[6-9]\d{9}$/.test(inp.value.replace(/\D/g, '').slice(-10))) m = 'Enter a 10-digit mobile number.';
      fl.classList.toggle('bad', !!m); er.textContent = m; if (m && ok) { inp.focus(); ok = false; }
    });
    return ok;
  };
  wz.addEventListener('click', async e => {
    const b = e.target.closest('[data-go]'); if (!b) return;
    const n = st.step + +b.dataset.go;
    if (+b.dataset.go > 0 && !need(st.step)) return;
    if (n >= panes.length) {
      b.disabled = true; $('#wErr').textContent = '';
      let r;
      try { r = await post({ type: 'trial', society: st.society, tower: st.tower, segment: st.seg, model: st.model, plan: M.plans[st.plan].n, slot: st.slot, name: st.name, phone: st.phone }); }
      catch (x) { b.disabled = false; $('#wErr').textContent = x.message; return; }
      if (r) store.set('mg-draft', {});
      $('#wizBody').innerHTML = `<div class="ok" role="status"><span class="dot">${ic('check')}</span><h2>Thank you, ${esc(st.name)}.</h2>${r ? `<span class="ref">${esc(r.ref)}</span><p class="lead">Your trial request is in. Our team will confirm your bay and ${esc(st.slot)} slot on WhatsApp. Nothing is due today.</p>` : NOTE}${waBtn(r, 'free trial', [['Name', st.name], ['Phone', st.phone], ['Society', st.society], ['Tower and bay', st.tower], ['Car', [st.seg, st.model].filter(Boolean).join(', ')], ['Package', M.plans[st.plan].n], ['Time', st.slot]])}<a class="btn" href="index.html">Back to home${ar}</a></div>`;
      waOpen($('#wizBody'));
      return;
    }
    go(Math.max(0, n));
  });
  const soc = $('#wSoc'), cov = $('#wCov');
  const covMsg = () => { const h = findArea(soc.value); cov.textContent = !soc.value.trim() ? '' : h ? `${h.a} is in our Phase-1 area.` : 'Not live yet. Book anyway and we will add you to the waitlist.'; };
  soc.addEventListener('input', covMsg);
  pickers(); covMsg(); go(st.step || 0);
}

/* chat with the mascot: real AI when the server has it, built-in answers otherwise */
document.body.insertAdjacentHTML('beforeend', `
<button class="mascot-btn" type="button" id="chatBtn" aria-expanded="false" aria-controls="chat"><img src="assets/mascot-face.webp" alt=""><span>Ask our mascot</span></button>
<section class="chat" id="chat" aria-label="Chat with the Mintgo mascot" role="dialog">
<div class="hd"><img src="assets/mascot-face.webp" alt=""><div><b>Mintgo mascot</b><span>AI assistant, any time of day</span></div><button type="button" id="chatX">${ic('x')}<span class="sr">Close chat</span></button></div>
<div class="log" id="chatLog" aria-live="polite"></div>
<div class="qr" id="chatQr"></div><p class="note2">Answers are automatic and can be wrong. Please do not share payment details.</p>
<form id="chatF"><label class="sr" for="chatIn">Your question</label><input id="chatIn" autocomplete="off" placeholder="Ask about price, timing, EVs…"><button type="submit">${ic('send')}<span class="sr">Send</span></button></form>
</section>`);
const chat = $('#chat'), log = $('#chatLog'), cb = $('#chatBtn');
const say = (t, who) => { log.insertAdjacentHTML('beforeend', `<p class="msg ${who}">${t}</p>`); log.scrollTop = log.scrollHeight; };
const quick = ['Prices', 'Is it really waterless?', 'Check my area', 'EV safe?', 'Book a trial'];
$('#chatQr').innerHTML = quick.map(q => `<button type="button">${q}</button>`).join('');
const faqBy = re => { const f = M.faqs.find(x => re.test(x.q.toLowerCase())) || M.faqs.find(x => re.test(x.a.toLowerCase())); return f ? esc(f.a) : ''; };
const intents = [
  [/^(hi|hey|hello|namaste|hai)\b/, () => 'Hi! I am the Mintgo mascot. Ask me about services, packages, timing or your area.'],
  [/price|cost|plan|package|rate|how much|₹|rupee|subscription/, () => `Packages are priced by car. For a ${esc(seg)}: ${M.plans.map(p => `${esc(p.n)} ${rs(price(p))}`).join(', ')} a month. Every package starts with a 7-day free trial. <a href="plans.html">See what is included</a>`],
  [/service|what do you do|offer|vacuum|wax|interior|underbody|polish/, () => `We do ${M.services.map(s => esc(s.n.toLowerCase())).join(', ')}. <a href="services.html">See all services</a>`],
  [/area|society|available|live in|cover|where|location/, () => `Type your society or area and I will check. We are opening in ${M.zones.flatMap(z => z.a).map(esc).join(', ')}.`],
  [/book|trial|start|sign ?up|join/, () => 'The trial is 7 mornings with ₹0 due today. <a href="book.html">Book it in 60 seconds</a>'],
  [/rwa|committee|secretary|demo|association/, () => 'For your society or committee, please <a href="help.html#contact">write to our team</a> and choose Society or RWA.'],
  [/damage|scratch|insur|broke|claim/, () => faqBy(/damage/) + ' <a href="insurance.html">See how you are covered</a>'],
  [/ev\b|electric|ceramic|ppf|coat|sensor/, () => faqBy(/\bevs?\b|ceramic/)],
  [/rain|monsoon|mud/, () => faqBy(/monsoon|mud|rain/)],
  [/pause|travel|vacation|holiday|away/, () => faqBy(/travel|pause/)],
  [/refund|cancel|bill|autopay|upi|pay/, () => faqBy(/billing|refund/)],
  [/water|waterless|polymer|how .*clean|without/, () => faqBy(/without water|polymer/)],
  [/time|when|morning|slot|hour/, () => faqBy(/when will/)],
  [/who|crew|cleaner|verified|safe/, () => faqBy(/who cleans|verified/)],
  [/human|person|call|contact|email|team/, () => `Write to ${esc(C.email)} and our team will get back to you. <a href="help.html#contact">Contact options</a>`]
];
const reply = t => {
  const s = t.toLowerCase(), a = findArea(t);
  if (a) return `Good news: ${esc(a.a)} is in our Phase-1 area (${esc(a.z)}). <a href="book.html">Hold your 5–10 AM slot</a>`;
  const hit = intents.find(([r]) => r.test(s));
  return (hit && hit[1]()) || `I am not sure about that one. Our team at ${esc(C.email)} can help, or try a quick question below.`;
};
const talk = [];
/* plain text from the AI, with only links to our own pages made clickable */
const rich = t => esc(t).replace(/\[([^\]]{1,80})\]\(([a-z-]+\.html(?:#[a-z]+)?)\)/g, '<a href="$2">$1</a>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n+/g, '<br>');
async function askAI() {
  try {
    const r = await fetch('api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-mintgo': '1' }, body: JSON.stringify({ messages: talk.slice(-11) }) });
    if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) return '';
    return (await r.json()).text || '';
  } catch (e) { return ''; }
}
let waiting = false;
const ask = async t => {
  t = t.trim().slice(0, 600);
  if (!t || waiting) return;
  waiting = true; say(esc(t), 'out'); talk.push({ role: 'user', text: t });
  log.insertAdjacentHTML('beforeend', '<p class="msg in typing" id="typing"><i></i><i></i><i></i></p>'); log.scrollTop = log.scrollHeight;
  const [a] = await Promise.all([askAI(), new Promise(r => setTimeout(r, calm ? 0 : 600))]);
  $('#typing').remove();
  if (a) { talk.push({ role: 'assistant', text: a }); say(rich(a), 'in'); }
  else { talk.pop(); say(reply(t), 'in'); }
  waiting = false;
};
let greeted = false;
const openChat = o => {
  chat.classList.toggle('open', o); cb.setAttribute('aria-expanded', o); cb.style.visibility = o ? 'hidden' : '';
  if (o && !greeted) { say('Hi, I am the Mintgo mascot! Ask me anything about our morning car care, in English, Telugu or Hindi.', 'in'); greeted = true; }
  if (o) $('#chatIn').focus(); else cb.focus();
};
cb.addEventListener('click', () => openChat(true));
$('#chatX').addEventListener('click', () => openChat(false));
document.addEventListener('click', e => { if (e.target.closest('[data-chat]')) { e.preventDefault(); openChat(true); } });
$('#chatQr').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent === 'Check my area' ? 'Which areas do you cover?' : b.textContent); });
$('#chatF').addEventListener('submit', e => { e.preventDefault(); const i = $('#chatIn'); if (waiting) return; ask(i.value); i.value = ''; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && chat.classList.contains('open')) openChat(false); });

/* stacked table labels for phones */
$$('table.stack').forEach(t => { const h = [...t.rows[0].cells].map(c => c.textContent); [...t.tBodies[0].rows].forEach(r => [...r.cells].forEach((c, i) => { if (c.tagName === 'TD') c.dataset.l = h[i]; })); });

watch();
}

/* a link to a part of a page (help.html#contact) stays on that part while the page finishes loading */
{
  const t = /^#[\w-]+$/.test(location.hash) && document.getElementById(location.hash.slice(1));
  if (t) {
    let moved = false;
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(e => addEventListener(e, () => { moved = true; }, { passive: true, once: true }));
    const hold = () => { if (!moved) t.scrollIntoView({ behavior: 'instant' }); };
    hold(); document.fonts.ready.then(hold); addEventListener('load', hold); [300, 900].forEach(ms => setTimeout(hold, ms));
  }
}

/* page loading: a thin line starts at once, and the logo appears only if the next page is slow */
{
  const L = 'M20 12C24 5 27.5 3 31 3a9 9 0 0 1 0 18c-3.5 0-7-2-11-9S12.5 3 9 3a9 9 0 0 0 0 18c3.5 0 7-2 11-9Z';
  let el, t1, t2;
  const stop = () => { clearTimeout(t1); clearTimeout(t2); if (el) el.remove(); el = null; };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
    if (a.origin !== location.origin || !/^https?:$/.test(a.protocol) || (a.pathname === location.pathname && a.search === location.search)) return;
    stop();
    el = document.createElement('div'); el.className = 'pl'; el.setAttribute('role', 'status'); el.setAttribute('aria-label', 'Loading');
    el.innerHTML = `<i></i><svg viewBox="-3 0 46 24" aria-hidden="true"><path class="b" d="${L}"/><path pathLength="1" d="${L}"/></svg>`;
    document.body.append(el);
    t1 = setTimeout(() => el && el.classList.add('slow'), 450);
    t2 = setTimeout(stop, 12000); // the visitor stayed on this page
  });
  addEventListener('pageshow', stop); addEventListener('pagehide', stop);
}
