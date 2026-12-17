/* Mintgo: lets the first screen appear, then starts the rest of the scripts. */
{
const list = document.currentScript.dataset.src.split(' ');
let gone = false;
const go = () => { if (gone) return; gone = true; for (const src of list) { const e = document.createElement('script'); e.src = src; e.async = false; document.body.append(e); } };
requestAnimationFrame(() => setTimeout(go, 0));
setTimeout(go, 250); // pages prepared in the background do not draw frames
}
