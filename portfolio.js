"use strict";
const by = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const dlg = by('#detail'), body = by('#detail-body'), extra = by('#additional-projects');
const nav = by('.nav nav'), toggle = by('.navtoggle');
let data, language = 'fr', current = null, opener;
const value = (pair) => pair?.[language] ?? pair?.fr;
function add(tag, text, parent, cls) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (typeof text === 'string') e.textContent = text;
  parent.append(e); return e;
}
function url(s) {
  try { const u = new URL(s); return u.protocol === 'https:' ? u.href : null; } catch { return null; }
}
function renderDialog() {
  const project = value(data?.projets?.[current]); if (!project) return;
  by('#detail-label').textContent = project.label ?? '';
  by('#dialog-title').textContent = project.title ?? '';
  body.replaceChildren();
  for (const b of project.blocks ?? []) {
    switch (b.type) {
      case 'heading': add('h3', b.text, body); break;
      case 'note': add('p', b.text, body, 'detail-note'); break;
      case 'paragraph': add('p', b.text, body); break;
      case 'list': { const ul = add('ul', null, body); for (const t of b.items ?? []) add('li', t, ul); break; }
      case 'image': if (/^assets\/[a-z0-9-]+\.(?:png|jpe?g|webp|svg)$/i.test(b.src)) {
        const img = add('img', null, body); img.src = b.src; img.alt = b.alt ?? '';
      } break;
      case 'link': { const href = url(data.liens?.[b.link]); if (!href) break;
        const a = add('a', b.text, body, 'button primary'); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; break; }
    }
  }
}
function renderExtra() {
  extra.replaceChildren();
  for (const entry of data.projetsSupplementaires ?? []) {
    const p = value(entry);
    if (!p?.titre) continue;
    const card = add('article', null, extra, 'project');
    const c = add('div', null, card, 'project-content');
    add('h3', p.titre, c); add('p', p.description, c);
    const href = url(entry.url);
    if (href) {const a = add('a', language === 'en' ? 'View project' : 'Voir le projet', c, 'textbutton'); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';}
  }
  extra.hidden = !extra.children.length;
}
function setLanguage(lang) {
  language = lang === 'en' ? 'en' : 'fr';
  document.documentElement.lang = language;
  for (const prop of ['text', 'alt', 'aria-label', 'content']) {
    for (const el of all('[data-i18n-' + prop + ']')) {
      const v = value(data.textes?.[el.getAttribute('data-i18n-' + prop)]);
      if (typeof v !== 'string') continue;
      if (prop === 'text') el.textContent = v; else el.setAttribute(prop, v);
    }
  }
  for (const btn of all('[data-lang]')) btn.setAttribute('aria-pressed', String(btn.dataset.lang === language));
  if (dlg.open) renderDialog();
  renderExtra();
  try { localStorage.setItem('portfolio-language', language); } catch {}
}
toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', String(nav.classList.toggle('open'))));
for (const a of nav.querySelectorAll('a')) a.addEventListener('click', () => {nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false');});
for (const b of all('.close,.dialog-close')) b.addEventListener('click', () => dlg.close());
dlg.addEventListener('click', (e) => {
  if (e.target !== dlg) return; const r = dlg.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
});
dlg.addEventListener('close', () => {document.body.style.overflow=''; current=null; opener?.focus();});
const controls = all('[data-lang],[data-open]');
controls.forEach(b => b.disabled = true);
fetch('./content.json').then(r => {if (!r.ok) throw new Error('Unable to load content');return r.json();}).then(c => {
  if (!c || !c.textes || !c.projets) throw new Error('Invalid content file');
  data = c;
  for (const a of all('[data-link]')) {const href = url(data.liens?.[a.dataset.link]);if (href) a.href = href;}
  for (const b of all('[data-open]')) b.addEventListener('click', () => {
    if (!data.projets[b.dataset.open]) return;
    current = b.dataset.open; opener=b; renderDialog(); dlg.showModal(); dlg.scrollTop=0; document.body.style.overflow='hidden';
  });
  for (const b of all('[data-lang]')) b.addEventListener('click', () => setLanguage(b.dataset.lang));
  let preferred; try {preferred = localStorage.getItem('portfolio-language');} catch {}
  setLanguage(preferred);
  controls.forEach(b => b.disabled = false);
}).catch(() => {
  for (const b of all('[data-open]')) b.hidden = true;
  add('p','Version française affichée. Les fiches détaillées ne sont pas disponibles pour le moment.',by('footer'));
});
