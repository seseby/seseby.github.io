// Las animaciones funcionan en CSS. Solo se recuerda la activación explícita.
(() => {
  const toggle = document.querySelector('#motion-switch');
  const requested = new URLSearchParams(location.search).get('animaciones') === '1';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'portfolio-motion';
  let enabled = false;
  try { enabled = localStorage.getItem(key) === 'on'; } catch {}
  toggle.checked = requested || enabled || !reduced.matches;
  function save() {
    try {
      if (toggle.checked) localStorage.setItem(key, 'on');
      else localStorage.removeItem(key);
    } catch { /* La selección sigue funcionando sin almacenamiento. */ }
  }
  if (requested) save();
  toggle.addEventListener('change', save);
})();

const menu = document.querySelector('.menu');
const nav = document.querySelector('#links');
const desktop = matchMedia('(min-width: 960px)');


function setOpen(value) {
  menu.setAttribute('aria-expanded', String(value));
  menu.textContent = value ? '× Cerrar' : '☰ Menú';
}

menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', () => setOpen(false));
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && !nav.contains(event.target)) setOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setOpen(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && !nav.contains(event.target)) setOpen(false);
});
desktop.addEventListener?.('change', () => setOpen(false));

