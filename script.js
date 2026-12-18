const menu = document.querySelector('.menu');
const nav = document.querySelector('#links');
const desktop = matchMedia('(min-width: 960px)');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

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
desktop.addEventListener('change', () => setOpen(false));

// La terminal solo muestra ejemplos de texto.
const examples = [
  ['whoami', 'sebastian'],
  ['ls proyectos/', 'vulnera/  homelab/  writeups/  asir/'],
  ['cat objetivo.txt', 'Soporte IT · Sistemas · Seguridad'],
  ['ls homelab/', 'ssh/  ufw/  nginx/  fail2ban/  copias/  wazuh/']
];
const command = document.querySelector('#tw-cmd');
const output = document.querySelector('#tw-out');
const control = document.querySelector('.motion-control');
const root = document.documentElement;
const key = 'portfolio-motion';
let choice = null;
try { choice = localStorage.getItem(key); } catch { /* Almacenamiento deshabilitado. */ }
let timer;
let index = 0;
let position = 0;

function tick() {
  const [line, result] = examples[index];
  command.textContent = line.slice(0, ++position);
  const complete = position === line.length;
  output.textContent = complete ? result : '';
  if (complete) {
    position = 0;
    index = (index + 1) % examples.length;
  }
  timer = setTimeout(tick, complete ? 1550 : 85);
}

function syncAnimations() {
  clearTimeout(timer);
  const active = choice === 'on' || (choice !== 'off' && !motion.matches);
  root.dataset.motion = active ? 'on' : 'off';
  control.textContent = active ? 'Ⅱ Pausar' : '▶ Activar';
  const label = active ? 'Pausar animaciones' : 'Activar animaciones';
  control.setAttribute('aria-label', label);
  control.title = label;
  if (!active) {
    [command.textContent, output.textContent] = examples[0];
    position = 0;
    index = 0;
  } else if (!document.hidden) {
    tick();
  }
}

control.hidden = false;
control.addEventListener('click', () => {
  choice = root.dataset.motion === 'on' ? 'off' : 'on';
  try { localStorage.setItem(key, choice); } catch { /* Preferencia de esta visita. */ }
  syncAnimations();
});
motion.addEventListener('change', syncAnimations);
document.addEventListener('visibilitychange', syncAnimations);
syncAnimations();
