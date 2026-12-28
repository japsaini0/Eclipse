// Leave blank to send visitors to the project's GitHub Releases page.
const installerUrl = '';
if (installerUrl) {
  const setup = document.querySelector('#setup-dialog');
  document.querySelectorAll('[data-installer]').forEach(link => {
    link.href = installerUrl;
    link.removeAttribute('target');
    link.download = '';
    if (!setup.contains(link)) link.addEventListener('click', () => setup.showModal());
  });
  document.querySelector('[data-source]').textContent = 'Windows installer';
  document.querySelector('[data-install-label]').textContent = 'Download Eclipse';
  document.querySelector('#download-step').textContent = 'Download the Eclipse installer for 64-bit Windows.';
}

const themes = document.querySelectorAll('.picker button');
const themeSelect = document.querySelector('#preview-theme');
function previewTheme(scene) {
  const selected = document.querySelector(`.picker [data-scene="${scene}"]`);
  if (!selected) return;
  const logo = selected.querySelector('img').getAttribute('src');
  document.documentElement.dataset.theme = scene;
  themes.forEach(button => button.setAttribute('aria-pressed', button === selected));
  themeSelect.value = scene;
  document.querySelectorAll('[data-logo]').forEach(img => img.src = logo);
  document.querySelector('link[rel="icon"]').href = logo;
}
themes.forEach(button => button.onclick = () => previewTheme(button.dataset.scene));
themeSelect.onchange = () => previewTheme(themeSelect.value);

const buttons = document.querySelectorAll('.choices button');
const frame = document.querySelector('.window');
const orb = frame.querySelector('.orb');
const address = orb.querySelector('span');
const search = frame.querySelector('.search');
const input = search.querySelector('input');
const engine = search.querySelector('select');
const ai = search.querySelector('.ai');
const statusLine = document.querySelector('#preview-status');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let timer;

function expandOrb(expanded) {
  orb.setAttribute('aria-expanded', expanded);
  orb.setAttribute('aria-label', expanded ? 'Hide address' : 'Show address');
}
function selectTour(button) {
  clearTimeout(timer);
  frame.classList.remove('launch', 'flash');
  expandOrb(false);
  statusLine.textContent = '';
  for (const choice of buttons) {
    const demo = document.getElementById(choice.getAttribute('aria-controls'));
    const current = choice === button;
    choice.setAttribute('aria-pressed', current);
    demo.hidden = !current;
    if (current) {
      frame.querySelector('.tab span').textContent = demo.dataset.title;
      address.textContent = demo.dataset.address;
    }
  }
}
buttons.forEach(button => button.onclick = () => selectTour(button));
orb.onclick = () => expandOrb(orb.getAttribute('aria-expanded') !== 'true');
orb.onblur = () => expandOrb(false);
orb.onkeydown = event => {
  if (event.key === 'Escape') expandOrb(false);
};
const formPreview = document.querySelector('#form-preview');
frame.querySelector('.feedback button').onclick = () => formPreview.showModal();

function usesAiMode() {
  return engine.value === 'Google' && ai.getAttribute('aria-pressed') === 'true';
}
function updateEngine() {
  ai.hidden = engine.value !== 'Google';
  input.placeholder = usesAiMode() ? 'Ask anything' : 'Search';
}
engine.onchange = updateEngine;
ai.onclick = () => {
  ai.setAttribute('aria-pressed', ai.getAttribute('aria-pressed') !== 'true');
  updateEngine();
};
function launch(value) {
  if (frame.classList.contains('launch')) return;
  clearTimeout(timer);
  frame.classList.remove('flash');
  frame.classList.add('launch');
  timer = setTimeout(() => {
    address.textContent = value;
    statusLine.textContent = 'Preview only — ' + value;
    frame.classList.remove('launch');
    frame.classList.add('flash');
    timer = setTimeout(() => {
      frame.classList.remove('flash');
      address.textContent = document.querySelector('#new-tab').dataset.address;
    }, 2200);
  }, reduce.matches ? 0 : 340);
}
search.onsubmit = event => {
  event.preventDefault();
  const provider = usesAiMode() ? 'Google AI Mode' : engine.value;
  launch(provider + ' · ' + (input.value.trim() || 'solar eclipse'));
};
frame.querySelectorAll('.sites button').forEach((button, i) => {
  button.onclick = () => launch(['www.chromium.org', 'science.nasa.gov', 'github.com'][i]);
});
const days = frame.querySelectorAll('details');
days.forEach(day => {
  day.onpointerenter = event => {
    if (event.pointerType === 'mouse') days.forEach(d => d.open = d === day);
  };
  day.ontoggle = () => {
    if (day.open) days.forEach(d => { if (d !== day) d.open = false; });
  };
});

const links = [...document.querySelectorAll('nav a')];
const sections = links.map(a => document.querySelector(a.hash));
function highlight() {
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  let index = 0;
  sections.forEach((section, i) => {
    if (atEnd || section.getBoundingClientRect().top <= Math.min(240, innerHeight * .4)) index = i;
  });
  links.forEach((a, i) => {
    a.classList.toggle('active', i === index);
    if (i === index) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll', highlight, {passive:true});
addEventListener('resize', highlight);
highlight();

const filter = document.querySelector('.finder input');
const tabs = [...document.querySelectorAll('.pane li')];
filter.oninput = () => {
  const query = filter.value.trim().toLowerCase();
  tabs.forEach(tab => tab.hidden = !tab.textContent.toLowerCase().includes(query));
  document.querySelector('.pane output').hidden = tabs.some(tab => !tab.hidden);
};
const simulate = document.querySelector('#simulate');
simulate.onclick = () => {
  const closed = document.querySelector('.stack').classList.toggle('closed');
  simulate.textContent = closed ? 'Reset demo' : 'Preview closing private windows';
  document.querySelector('#result').textContent = closed ?
    'Two example Incognito windows closed. One regular window remains.' : 'Example windows restored.';
};

const motion = document.querySelector('.motion');
const sky = document.querySelector('.sky');
for (let i = 0; i < 65; i++) {
  const star = document.createElement('span');
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 82 + '%';
  star.style.animationDelay = -Math.random() * 6 + 's';
  sky.append(star);
}
function pauseSky(paused) {
  sky.classList.toggle('paused', paused);
  motion.textContent = paused ? '▶' : 'Ⅱ';
  motion.setAttribute('aria-label', paused ? 'Play sky animation' : 'Pause sky animation');
}
motion.hidden = false;
motion.onclick = () => pauseSky(!sky.classList.contains('paused'));
pauseSky(reduce.matches);
reduce.addEventListener('change', () => pauseSky(reduce.matches));
