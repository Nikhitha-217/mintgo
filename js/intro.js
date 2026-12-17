/* Mintgo: the opening film on the home page. The film plays, the logo appears, and the logo opens onto the website. It plays once for each visit.
   Add ?intro to the address to see it again. Visitors who ask for less motion
   or have data saving on go straight to the website. */
(() => {
  const root = document.documentElement, net = navigator.connection || {};
  const again = new URLSearchParams(location.search).has('intro');
  let seen = false;
  try { seen = sessionStorage.getItem('mg-intro') === '1'; } catch (e) {}
  let inside = false;
  try { inside = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
  if (!again && (seen || inside || location.hash || document.prerendering || net.saveData || /2g/.test(net.effectiveType || '') || matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  try { sessionStorage.setItem('mg-intro', '1'); } catch (e) {}

  const css = document.createElement('style');
  css.textContent = `
@property --hole{syntax:'<length>';inherits:false;initial-value:0px}
html.intro-on,html.intro-on body{overflow:hidden}
#intro{position:fixed;inset:0;z-index:999;background:#12392E;color:#FFFFFF;overflow:hidden;font:15px/1.5 Inter,system-ui,sans-serif}
#intro video,#intro .poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#intro .poster{background:center/cover no-repeat}
#intro .shade{position:absolute;inset:0;background:linear-gradient(0deg,rgba(8,28,22,.72),rgba(8,28,22,0) 38%)}
#intro .cap{position:absolute;left:clamp(20px,6vw,96px);bottom:clamp(84px,11vh,110px);margin:0;max-width:min(560px,84vw);font:400 clamp(24px,2.7vw,40px)/1.15 Fraunces,Georgia,serif;letter-spacing:-.01em;opacity:0;transform:translateY(14px);transition:opacity .45s,transform .6s cubic-bezier(.2,.75,.2,1)}
#intro .cap.on{opacity:1;transform:none}
#intro .cap em{color:#B9D9C6;white-space:nowrap}
#intro .skip{position:absolute;right:max(clamp(16px,3vw,40px),env(safe-area-inset-right));bottom:calc(clamp(20px,4vh,36px) + env(safe-area-inset-bottom));min-height:44px;padding:0 20px;border:1px solid rgba(255,255,255,.5);border-radius:99px;background:rgba(18,57,46,.55);color:#FFFFFF;font:500 14px/1 Inter,system-ui,sans-serif;cursor:pointer;z-index:3;transition:background .2s,opacity .3s}
#intro .skip:hover{background:#12392E}
#intro .skip:focus-visible{outline:2px solid #B9D9C6;outline-offset:3px}
#intro .bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.16);z-index:1;transition:opacity .3s}
#intro .bar i{display:block;height:100%;background:#B9D9C6;transform:scaleX(0);transform-origin:0 50%}
#intro.wait .bar i{animation:mg-wait 1.1s ease-in-out infinite}
@keyframes mg-wait{0%{transform:translateX(-100%) scaleX(.4)}to{transform:translateX(100%) scaleX(.4)}}
#intro video{opacity:0;transition:opacity .35s}
#intro.on video{opacity:1}
@media(max-height:480px){#intro .cap{bottom:28px;max-width:60vw;font-size:22px}}
#intro .cover{position:absolute;inset:0;background:#FFFFFF;clip-path:circle(0 at var(--cx,50%) var(--cy,62%));transition:clip-path .75s cubic-bezier(.6,0,.2,1);display:grid;place-items:center;z-index:2}
#intro.logo .cover{clip-path:circle(150vmax at var(--cx,50%) var(--cy,62%))}
#intro .mark{position:relative;width:min(74vw,62vh,440px);aspect-ratio:900/583;transform:translateY(-2vh)}
#intro .mark img{position:absolute;inset:0;width:100%;height:100%;display:block}
#intro .mark .top{clip-path:inset(0 100% 47.5% 0)}
#intro .mark .low{clip-path:inset(52.5% 0 0 0);opacity:0;transform:translateY(16px)}
#intro.logo .mark .top{animation:mg-draw 1s .3s cubic-bezier(.55,.1,.25,1) forwards}
#intro.logo .mark .low{animation:mg-up .6s .9s cubic-bezier(.2,.75,.2,1) forwards}
@keyframes mg-draw{to{clip-path:inset(0 0 47.5% 0)}}
@keyframes mg-up{to{opacity:1;transform:none}}
#intro.open{--hole:150vmax;pointer-events:none;transition:--hole .95s cubic-bezier(.7,0,.25,1);-webkit-mask:radial-gradient(circle at 50% 46%,transparent var(--hole),#000 calc(var(--hole) + 1px));mask:radial-gradient(circle at 50% 46%,transparent var(--hole),#000 calc(var(--hole) + 1px))}
#intro.open .mark{transform:scale(1.5);opacity:0;transition:transform .7s cubic-bezier(.6,0,.4,1),opacity .35s}
#intro.open .skip,#intro.logo .skip{opacity:0;pointer-events:none}`;
  const tall = innerHeight > innerWidth, name = tall ? 'film-tall' : 'film';
  const el = document.createElement('div');
  el.id = 'intro'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Opening film');
  el.style.setProperty('--cx', tall ? '50%' : '47%'); el.style.setProperty('--cy', tall ? '60%' : '74%');
  el.innerHTML = `<div class="poster"></div><video muted playsinline preload="auto" aria-hidden="true" tabindex="-1"></video><div class="shade"></div>
<p class="cap" data-a=".25" data-b="1.75">One fine mist. <em>Under ½ litre.</em></p><p class="cap" data-a="2.1" data-b="4.3">Plant polymer, a soft cloth, <em>a dry floor.</em></p><p class="cap" data-a="5.4" data-b="7.3">From front to back, <em>clean and shining.</em></p>
<div class="bar"><i></i></div>
<div class="cover"><div class="mark"><img class="top" src="assets/logo.webp" alt=""><img class="low" src="assets/logo.webp" alt="Mintgo, doorstep waterless car care"></div></div>
<button class="skip" type="button">Skip</button>`;
  el.querySelector('.poster').style.backgroundImage = `url(assets/${name}.webp)`;
  el.className = 'wait'; root.classList.add('intro-on'); root.append(css, el);

  const v = el.querySelector('video'), caps = [...el.querySelectorAll('.cap')];
  let stage = 0, raf = 0; // 0 film, 1 logo, 2 opening
  const open = () => {
    if (stage > 1) return; stage = 2; cancelAnimationFrame(raf); v.pause();
    el.classList.add('open'); root.classList.remove('intro-on');
    setTimeout(() => { el.remove(); css.remove(); v.removeAttribute('src'); v.load(); }, 1050);
    removeEventListener('keydown', key); removeEventListener('wheel', skip);
  };
  const logo = () => { if (stage) return; stage = 1; caps.forEach(c => c.classList.remove('on')); el.classList.add('logo'); setTimeout(open, 2150); };
  const skip = () => { if (stage < 1) { stage = 1; el.classList.add('logo'); } open(); };
  const key = e => { if (e.key === 'Escape') skip(); };
  const line = el.querySelector('.bar i');
  const tick = () => { const t = v.currentTime; if (v.duration) line.style.transform = `scaleX(${t / v.duration})`; caps.forEach(c => c.classList.toggle('on', t >= +c.dataset.a && t < +c.dataset.b)); if (v.duration && t > v.duration - .45) return logo(); raf = requestAnimationFrame(tick); };
  el.querySelector('.skip').addEventListener('click', skip);
  addEventListener('keydown', key); addEventListener('wheel', skip, { passive: true });
  v.addEventListener('waiting', () => el.classList.add('wait'));
  v.addEventListener('playing', () => { el.classList.remove('wait'); el.classList.add('on'); clearTimeout(wait); cancelAnimationFrame(raf); tick(); });
  v.addEventListener('ended', logo); v.addEventListener('error', logo);
  let wait = setTimeout(logo, 3500);   // slow connection: show the logo and open the website
  setTimeout(() => { if (!stage) logo(); }, 15000); // the film never holds anyone longer than this
  v.muted = true; v.src = `assets/${name}.mp4`;
  const p = v.play(); if (p) p.catch(() => { if (!stage) logo(); });
})();
