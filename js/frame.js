/* Mintgo: the icons, header, mobile menu and footer that every page shares.
   The server builds them into the page so they show at once. In a static copy
   of the website, site.js builds them in the browser from this same file. */
(root => {
const PAGES = [
  { id: 'home', href: 'index.html', name: 'Home' },
  { id: 'services', href: 'services.html', name: 'Services' },
  { id: 'how', href: 'how-it-works.html', name: 'How it works' },
  { id: 'plans', href: 'plans.html', name: 'Packages' },
  { id: 'insurance', href: 'insurance.html', name: 'Insurance' },
  { id: 'about', href: 'about.html', name: 'About' },
  { id: 'blog', href: 'blog.html', name: 'Blog' },
  { id: 'help', href: 'help.html', name: 'Help' }
];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = (n, st = '') => `<svg class="ic" aria-hidden="true"${st ? ` style="${st}"` : ''}><use href="#i-${n}"/></svg>`;
const ar = `<span class="ar">${ic('arrow')}</span>`;
const frame = (M, page) => {
const C = M.contact;
const brand = () => `<a class="logo" href="index.html" aria-label="Mintgo home"><img class="lm" src="assets/logo-mark.webp" alt="" width="440" height="188"><span><img class="lw" src="assets/logo-word.webp" alt="Mintgo" width="480" height="144">${M.tagline ? `<small>${esc(M.tagline)}</small>` : ''}</span></a>`;
const wa = t => `https://wa.me/${C.whatsapp.length === 10 ? '91' + C.whatsapp : C.whatsapp}?text=${encodeURIComponent(t)}`;
const links = PAGES.slice(1).map(p => `<a href="${p.href}"${p.id === page ? ' aria-current="page"' : ''}>${p.name}</a>`).join('');
const SOC = [['instagram', 'Instagram'], ['facebook', 'Facebook'], ['youtube', 'YouTube'], ['linkedin', 'LinkedIn'], ['whatsapp', 'WhatsApp']];
const soc = `<div class="soc">${SOC.map(([k, n]) => C[k] ? `<a href="${k === 'whatsapp' ? wa('Hi Mintgo, I have a question.') : esc(C[k])}" target="_blank" rel="noopener" aria-label="Mintgo on ${n}">${ic(k)}</a>` : `<span role="img" aria-label="${n}, coming soon" title="${n}: coming soon">${ic(k)}</span>`).join('')}</div>`;
return {
top: `
<header class="nav" id="nav">${M.announce.on && M.announce.text ? `<a class="ann" href="${esc(M.announce.link || 'book.html')}">${esc(M.announce.text)}${ic('arrow')}</a>` : ''}<div class="bar">
${brand()}
<nav class="links" aria-label="Main">${links}</nav>
<a class="btn sm" href="book.html">Free trial${ar}</a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu" id="menuBtn">${ic('menu')}<span class="sr">Menu</span></button>
</div></header>
<nav class="menu" id="menu" aria-label="Mobile">
<button class="x" type="button" id="menuX">${ic('x')}<span class="sr">Close menu</span></button>
${PAGES.map(p => `<a href="${p.href}"${p.id === page ? ' aria-current="page"' : ''}>${p.name}</a>`).join('')}
<a class="btn acc" href="book.html">Start 7-day free trial${ar}</a>
</nav>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-drop" viewBox="0 0 24 24"><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
<symbol id="i-cam" viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
<symbol id="i-pause" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/></symbol>
<symbol id="i-refund" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/><path d="M12 8v8M14.5 9.5h-3.2a1.5 1.5 0 0 0 0 3h1.4a1.5 1.5 0 0 1 0 3H9.5"/></symbol>
<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.7.8 2.7 2.5 3 5.2"/></symbol>
<symbol id="i-rain" viewBox="0 0 24 24"><path d="M7 15a4.5 4.5 0 1 1 1.2-8.8A5.5 5.5 0 0 1 18.6 8 3.5 3.5 0 0 1 18 15z"/><path d="M8 18l-1 2M12 18l-1 2M16 18l-1 2"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></symbol>
<symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 18.5V6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H8z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/></symbol>
<symbol id="i-build" viewBox="0 0 24 24"><path d="M4 21V5l8-2v18M12 8l8 2v11M3 21h18M7.5 8v.01M7.5 12v.01M7.5 16v.01M16 13v.01M16 17v.01"/></symbol>
<symbol id="i-wrench" viewBox="0 0 24 24"><path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 0-2-2z"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
<symbol id="i-back" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol>
<symbol id="i-send" viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2.5-6.5z"/></symbol>
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></symbol>
<symbol id="i-gauge" viewBox="0 0 24 24"><path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5"/></symbol>
<symbol id="i-leaf" viewBox="0 0 24 24"><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19c3-4 6-6 9-8"/></symbol>
<symbol id="i-car" viewBox="0 0 24 24"><path d="M3 16v-3l2-5h14l2 5v3H3z"/><path d="M3 13h18"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/></symbol>
<symbol id="i-spark" viewBox="0 0 24 24"><path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z"/></symbol>
<symbol id="i-logo" viewBox="0 0 40 24"><path d="M11 6a6 6 0 1 0 0 12c4 0 6-3 9-6s5-6 9-6a6 6 0 1 1 0 12c-4 0-6-3-9-6s-5-6-9-6z"/></symbol>
<symbol id="i-wheel" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3v5.5M12 15.5V21M3 12h5.500M15.500 12H21"/></symbol>
<symbol id="i-dash" viewBox="0 0 24 24"><circle cx="12" cy="13" r="7.500"/><circle cx="12" cy="13" r="2"/><path d="M4.700 11.500L10 12.500M19.300 11.500L14 12.500M12 15v5.500M3 5h18"/></symbol>
<symbol id="i-vac" viewBox="0 0 24 24"><path d="M4 20h7l-1.500-4h-4zM7.500 16L14 5a2.500 2.500 0 0 1 4.500 2L17 11"/><rect x="14.500" y="11" width="5" height="8" rx="2.500"/></symbol>
<symbol id="i-seat" viewBox="0 0 24 24"><path d="M8 4h4a1.500 1.500 0 0 1 1.500 1.700L12.500 13H17a2 2 0 0 1 2 2v2H8.500a2 2 0 0 1-2-1.700L5.500 6.500A2 2 0 0 1 8 4zM9 17v3M17 17v3"/></symbol>
<symbol id="i-under" viewBox="0 0 24 24"><path d="M3 11l2-5h14l2 5v3H3z"/><path d="M6 14v2M18 14v2M4 20h16M8 18l1.500 2M12 18l1.500 2M16 18l1.500 2"/></symbol>
<symbol id="i-instagram" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.700"/><path d="M16.700 7.300h.01"/></symbol>
<symbol id="i-facebook" viewBox="0 0 24 24"><path d="M14.500 21v-7.500h2.700l.5-3.200h-3.200V8.400c0-1 .5-1.700 1.800-1.700h1.500V3.900c-.7-.1-1.400-.2-2.200-.2-2.500 0-4 1.500-4 4.200v2.400H8.800v3.200h2.800V21"/></symbol>
<symbol id="i-youtube" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12.500" rx="4"/><path d="M10.300 9.500l4.700 2.750-4.700 2.750z"/></symbol>
<symbol id="i-linkedin" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 11v5.500M8 7.800h.01M11.500 16.500V11M11.500 13.500c0-1.600 1-2.600 2.400-2.600s2.100 1 2.100 2.500v3.100"/></symbol>
<symbol id="i-whatsapp" viewBox="0 0 24 24"><path d="M4 20l1.200-4A8 8 0 1 1 8.200 19z"/><path d="M9 8.800c-.4 2.700 3 6.300 6 6.200l.9-1.700-2-1-.9.9c-1-.4-1.900-1.300-2.300-2.300l.9-.9-.9-2z"/></symbol>
</svg>`,
bottom: `
<footer class="foot"><div class="wrap">
<div class="cols">
<div class="brand">
<a class="plate" href="index.html" aria-label="Mintgo home"><img src="assets/logo.webp" alt="Mintgo, doorstep waterless car care" width="900" height="583" loading="lazy" decoding="async"></a>
<p>Waterless morning car care for Hyderabad's gated communities. In your bay, between 5 and 10 AM.</p>
<p class="motto">Shine. Clean. Protective.</p>${soc}
</div>
<div><h4>Mintgo</h4><a href="services.html">Services</a><a href="plans.html">Packages and prices</a><a href="how-it-works.html">How it works</a><a href="insurance.html">Insurance</a><a href="about.html">About us</a></div>
<div><h4>Get started</h4><a href="book.html">Book a free trial</a><a href="blog.html">Blog</a><a href="help.html">Help and FAQs</a><a href="help.html#contact">Contact us</a></div>
<div class="touch"><h4>Get in touch</h4><a href="mailto:${esc(C.email)}"><b>${esc(C.email)}</b></a>${C.phone ? `<a href="tel:${esc(C.phone.replace(/ /g, ''))}"><b>${esc(C.phone)}</b></a>` : ''}${C.whatsapp ? `<a href="${wa('Hi Mintgo, I have a question.')}"><b>WhatsApp us</b></a>` : ''}<a href="#" data-chat><b>Ask our mascot</b></a><span>${esc(C.address)}</span></div>
</div>
<div class="wmbox" aria-hidden="true"><span class="wm">Mintgo</span></div>
<div class="base"><span>© ${new Date().getFullYear()} Mintgo Mobility Technologies Pvt. Ltd. All rights reserved.</span><span class="dev">Developed by <a href="https://brandiqcreativestudio.in/" target="_blank" rel="noopener">BrandIQ Creative Studio</a></span><span class="bl"><a href="#" id="toTop">Back to top</a></span></div>
</div></footer>`
};
};
if (typeof module === 'object' && module.exports) module.exports = frame; else root.mgFrame = frame;
})(typeof window === 'object' ? window : globalThis);
