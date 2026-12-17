/* Mintgo motion: service pictures, reveals and hover effects.
   The site works fully without this file. Nothing moves when the visitor's
   device asks for reduced motion. */
{
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

/* ---------- one small animated picture per service, chosen by its icon ---------- */
const CAR = `<path class="f1" d="M6 54c0-12 6-17 22-20l30-5C74 13 88 7 112 7s42 7 57 23l18 4c11 3 13 9 13 20l-3 5H9z"/><path class="f4" d="M67 29c11-10 22-14 41-14v14zM115 15c17 0 28 5 39 14h-39z"/><path class="l4" d="M111 33v22M122 38h9"/>${[46, 160].map(x => `<circle class="f1" cx="${x}" cy="58" r="15"/><circle class="f3" cx="${x}" cy="58" r="8"/>`).join('')}`;
const star = (x, y, s, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="f3 twinkle" style="--d:${d}s" d="M0-12C1-3 3-1 12 0 3 1 1 3 0 12-1 3-3 1-12 0-3-1-1-3 0-12z"/></g>`;
const ground = '<path class="l2" d="M30 148h260"/>';
const SCENE = {
  drop: `${ground}<g transform="translate(57 74)">${CAR}<clipPath id="cb"><path d="M6 54c0-12 6-17 22-20l30-5C74 13 88 7 112 7s42 7 57 23l18 4c11 3 13 9 13 20l-3 5H9z"/></clipPath><g clip-path="url(#cb)"><path class="f3 glint" d="M-40 80L0-10h22L-18 80z"/></g></g>${times(9, i => `<path class="f3 fall" style="--d:${(i * .37) % 2.4}s" d="M${72 + i * 22} ${26 + (i % 3) * 9}c4 6 6 8 6 11a6 6 0 0 1-12 0c0-3 2-5 6-11z"/>`)}${star(238, 66, .9, .4)}${star(92, 84, .6, 1.3)}`,
  gauge: `<path class="l2 thick" d="M90 138a70 70 0 1 1 140 0"/><path class="l1 thick sweep" pathLength="100" d="M90 138a70 70 0 1 1 140 0"/>${times(9, i => `<path class="l1" transform="rotate(${-90 + i * 22.5} 160 138)" d="M160 86v7"/>`)}<g class="needle"><path class="f1" d="M155 138l5-56 5 56z"/></g><circle class="f1" cx="160" cy="138" r="10"/><circle class="f3" cx="160" cy="138" r="4"/><g class="pop3"><rect class="f3" x="218" y="38" width="72" height="34" rx="17"/><text class="t" x="254" y="60">33 PSI</text></g>`,
  cam: `<g class="bob"><rect class="f1" x="112" y="16" width="96" height="150" rx="16"/><rect class="f3" x="119" y="23" width="82" height="136" rx="10"/><rect class="f2" x="126" y="32" width="68" height="46" rx="7"/><rect class="f4" x="126" y="84" width="68" height="46" rx="7"/><g transform="translate(130 46) scale(.29)">${CAR}</g><g transform="translate(130 98) scale(.29)">${CAR}</g><rect class="f3 flash" x="119" y="23" width="82" height="136" rx="10"/><path class="l1" d="M128 141h40M128 149h26"/></g><g class="pop3"><rect class="f3" x="190" y="50" width="114" height="36" rx="18"/><circle class="f1" cx="210" cy="68" r="10"/><path class="l3" d="M205 68l4 4 7-8"/><text class="t" x="260" y="73">5:48 AM</text></g>`,
  wheel: `${ground}<circle class="f1" cx="160" cy="90" r="62"/><circle class="l2" cx="160" cy="90" r="53"/><g class="spin"><circle class="f3" cx="160" cy="90" r="42"/>${times(5, i => `<path class="f2" transform="rotate(${i * 72} 160 90)" d="M153 84l-5-32h24l-5 32z"/>`)}<circle class="f1" cx="160" cy="90" r="11"/></g><path class="l3 thick orbit" pathLength="100" d="M160 33a57 57 0 1 1-.1 0"/>${star(230, 46, 1.1, .2)}${star(88, 120, .7, 1.2)}`,
  dash: `<path class="f2" d="M-4 80c60-30 268-30 328 0v104H-4z"/><path class="f1" d="M-4 86c60-28 268-28 328 0v11C264 72 56 72-4 97z"/><rect class="f3" x="226" y="98" width="56" height="36" rx="8"/><path class="l1" d="M236 110h24M236 120h34"/><g class="steer"><circle class="l1 rim" cx="132" cy="112" r="46"/><path class="f1" d="M88 106l34-2h20l34 2v9l-30 5-5 36h-18l-5-36-30-5z"/><circle class="f3" cx="132" cy="113" r="7"/></g><path class="f3 wipe" d="M196 64c20 0 42 2 60 6l-2 9c-18-4-40-6-58-6z"/>${star(60, 56, .9, .3)}${star(264, 52, .7, 1.1)}`,
  vac: `<rect class="f2" x="40" y="126" width="240" height="30" rx="10"/>${times(10, i => `<path class="l4" d="M${58 + i * 23} 133v16"/>`)}${times(8, i => `<circle class="f1 dust" style="--d:${(i * .36).toFixed(2)}s" cx="${72 + i * 26}" cy="${118 - (i % 3) * 7}" r="${3 + i % 2}"/>`)}<g class="push"><path class="f1" d="M62 126l8-18h44l8 18z"/><path class="l1 rim" d="M94 108L128 40"/><rect class="f3" x="112" y="22" width="30" height="44" rx="13" transform="rotate(26 127 44)"/><circle class="f1" cx="126" cy="46" r="5"/></g>`,
  seat: `<path class="l2" d="M50 164h220"/><rect class="f1" x="138" y="12" width="44" height="26" rx="11"/><path class="l1" d="M150 36v12M170 36v12"/><path class="f1" d="M124 46h72c10 0 15 6 16 15l5 55H103l5-55c1-9 6-15 16-15z"/><path class="f2" d="M134 56h52l4 52h-60z"/><path class="f1" d="M100 110h120c12 0 18 7 18 17v9c0 10-7 16-17 16H99c-10 0-17-6-17-16v-9c0-10 6-17 18-17z"/><path class="f2" d="M112 120h96l5 20H107z"/><path class="l4" d="M147 60l-3 44M173 60l3 44M160 60v44"/><g class="wipe2"><rect class="f3" x="112" y="58" width="96" height="14" rx="7"/></g>${star(246, 56, 1.2, 0)}${star(66, 92, .9, .7)}${star(262, 106, .7, 1.3)}`,
  under: `<g class="lift"><g transform="translate(57 24)">${CAR}</g></g><path class="l2" d="M30 156h260"/><g class="push"><path class="l1 rim" d="M20 146h66"/><rect class="f1" x="76" y="130" width="62" height="10" rx="5"/>${times(9, i => `<path class="l3" d="M${81 + i * 6.5} 130v-9"/>`)}</g>${times(7, i => `<circle class="f3 puff" style="--d:${(i * .41).toFixed(2)}s" cx="${96 + i * 24}" cy="112" r="3.500"/>`)}`,
  shield: `${ground}<g transform="translate(57 76)">${CAR}</g><path class="l3 dome" d="M38 148C38 10 282 10 282 148"/><path class="l3 dome b" d="M26 148C26-8 294-8 294 148"/>${times(8, i => { const x = 62 + i * 28, y = 44 + Math.abs(i - 3.5) ** 2 * 2.6; return `<path class="l1 rain" style="--d:${((i * .53) % 1.6).toFixed(2)}s;--x:${(i - 3.5) * 5}px;--y:${y - 8}px" d="M${x}-12v13"/>`; })}`,
  clock: `<circle class="f1" cx="160" cy="90" r="60"/><circle class="f3" cx="160" cy="90" r="48"/><g class="spin"><path class="l1 rim" d="M160 90V54"/></g><g class="spin slow"><path class="l1 rim" d="M160 90h24"/></g><circle class="f1" cx="160" cy="90" r="6"/>`,
  rain: `<g class="bob"><path class="f1" d="M110 108a30 30 0 0 1 3-60 42 42 0 0 1 80 5 28 28 0 0 1 17 55z"/></g>${times(6, i => `<path class="f3 fall" style="--d:${i * .4}s" d="M${112 + i * 20} 108c4 6 6 8 6 11a6 6 0 0 1-12 0c0-3 2-5 6-11z"/>`)}`
};
const other = i => `<circle class="l3 ring" cx="160" cy="90" r="50"/><circle class="l3 ring b" cx="160" cy="90" r="50"/><circle class="f1" cx="160" cy="90" r="44"/><svg class="own bob" x="134" y="64" width="52" height="52"><use href="#i-${i.replace(/[^a-z]/g, '')}"/></svg>${star(232, 50, 1, .3)}${star(86, 124, .8, 1.1)}`;
$$('[data-scene]').forEach(e => { e.innerHTML = `<svg viewBox="0 0 320 180" aria-hidden="true">${SCENE[e.dataset.scene] || other(e.dataset.scene)}</svg>`; });

/* pictures only run while they are on screen */
if (!still) {
  const run = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('run', e.isIntersecting)), { rootMargin: '40px' });
  $$('[data-scene],.dawn,.cbox,.phead,.kit').forEach(e => run.observe(e));
}

/* the infinity line drawn behind every page heading */
$$('.phead').forEach(p => p.insertAdjacentHTML('afterbegin', `<svg class="trace" viewBox="-14 -14 828 348" aria-hidden="true">${['', ' class="go"'].map(c => `<path${c} pathLength="100" d="M400 160C470 60 540 30 610 30a130 130 0 0 1 0 260C540 290 470 260 400 160S260 30 190 30a130 130 0 0 0 0 260C260 290 330 260 400 160Z"/>`).join('')}</svg>`));

if (!still) {
  /* headings arrive word by word */
  const split = h => {
    let n = 0; const w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(t => {
      const f = document.createDocumentFragment();
      t.data.split(/(\s+)/).forEach(s => { if (!s.trim()) { f.append(s); return; } const e = document.createElement('span'); e.className = 'w'; e.style.setProperty('--i', n++); e.textContent = s; f.append(e); });
      t.replaceWith(f);
    });
    h.classList.add('words');
  };
  const heads = $$('main h2:not(.sr):not(.wiz h2)').filter(h => !h.closest('.phead,.dawn'));
  heads.forEach(split);

  /* groups arrive one after another */
  const GROUPS = '.svf,.svl,.plans,.tl,.steps,.stats,.guar,.zones,.swap,.loop .lt,.faq,.chatmock,.foot .cols,.gal,.mosaic,.posts,.foot .soc,.mx tbody,.calc,.cta,.phead .lead,.who .lead,.sh .lead,.find,.seg,.kit,.town,.cbox,.form>*';
  const one = new Set(['lead', 'find', 'seg', 'kit', 'town', 'cbox']);
  const items = [];
  $$(GROUPS).forEach(g => {
    const self = [...g.classList].some(c => one.has(c)) || g.parentElement.matches('.form');
    (self ? [g] : [...g.children]).forEach((e, i) => {
      if (e.closest('.phead,.dawn') || e.matches('[hidden],.chatx')) return; // the first screen is already showing
      e.classList.remove('rv'); e.classList.add('an'); e.style.setProperty('--i', Math.min(i, 9)); items.push(e);
    });
  });
  const see = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target; see.unobserve(t); t.classList.add(t.classList.contains('an') ? 'here' : 'in');
    // hand the element back to its own hover effects once it has arrived
    if (t.classList.contains('an')) setTimeout(() => t.classList.remove('an', 'here'), 1700);
  }), { threshold: .08, rootMargin: '0px 0px -5% 0px' });
  [...heads, ...items].forEach(e => see.observe(e));
  // anything the observer never reaches still becomes readable when printed
  addEventListener('beforeprint', () => [...heads, ...items].forEach(e => e.classList.add(e.classList.contains('an') ? 'here' : 'in')));

  /* cards lean towards the pointer, with a soft light under it */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const CARDS = '.svf>li,.plan,.guar .card,.zones .card';
    document.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest(CARDS); if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--px', x * 100 + '%'); c.style.setProperty('--py', y * 100 + '%');
      c.style.setProperty('--rx', (.5 - y) * 5 + 'deg'); c.style.setProperty('--ry', (x - .5) * 6 + 'deg');
    }, { passive: true });
    document.addEventListener('pointerout', e => { const c = e.target.closest && e.target.closest(CARDS); if (c && !c.contains(e.relatedTarget)) ['--rx', '--ry'].forEach(p => c.style.removeProperty(p)); });

    /* the menu highlight slides to the link under the pointer */
    const nav = document.querySelector('.links');
    if (nav) {
      const pill = document.createElement('i'); pill.className = 'glide'; pill.setAttribute('aria-hidden', 'true'); nav.prepend(pill);
      nav.addEventListener('pointerover', e => { const a = e.target.closest('a'); if (!a) return; pill.style.cssText = `width:${a.offsetWidth}px;height:${a.offsetHeight}px;transform:translate(${a.offsetLeft}px,${a.offsetTop}px);opacity:1`; });
      nav.addEventListener('pointerleave', () => { pill.style.opacity = 0; });
    }
  }
}
}
