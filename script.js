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

// Terminal ilustrativa. Los textos son estáticos y no ejecutan comandos.
const examples = [
  ['whoami', 'sebastian'],
  ['ls proyectos/', 'vulnera/  homelab/  writeups/  asir/'],
  ['cat objetivo.txt', 'Soporte IT · Sistemas · Seguridad']
];
const command = document.querySelector('#tw-cmd');
const output = document.querySelector('#tw-out');
let timer;
function animate() {
  clearTimeout(timer);
  if (motion.matches || document.hidden) {
    [command.textContent, output.textContent] = examples[0];
    return;
  }
  let index = 0;
  let length = 0;
  function tick() {
    const [line, result] = examples[index];
    command.textContent = line.slice(0, ++length);
    const complete = length === line.length;
    output.textContent = complete ? result : '';
    if (complete) {
      length = 0;
      index = (index + 1) % examples.length;
    }
    timer = setTimeout(tick, complete ? 3000 : 80);
  }
  tick();
}
motion.addEventListener('change', animate);
document.addEventListener('visibilitychange', animate);
animate();

