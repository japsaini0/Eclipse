
const buttons = document.querySelectorAll('.choices button');
const demos = document.querySelectorAll('.demo');
const frame = document.querySelector('.window');
const orb = frame.querySelector('.orb');
const address = orb.querySelector('span');
const search = frame.querySelector('.search');
const input = search.querySelector('input');
let timer;
function select(i) {
  clearTimeout(timer);
  frame.classList.remove('launch','flash');
  orb.classList.remove('expanded');
  buttons.forEach((b,j) => {
    b.setAttribute('aria-pressed',i===j);
    demos[j].hidden = i!==j;
  });
  frame.querySelector('.tab span').textContent = ['New Tab','Chromium','History'][i];
  address.textContent = ['chrome://newtab/','www.chromium.org','chrome://history/'][i];
}
buttons.forEach((button,i) => button.onclick = () => select(i));
orb.onclick = () => orb.classList.toggle('expanded');
orb.onblur = () => orb.classList.remove('expanded');
orb.onkeydown = e => { if(e.key==='Escape'){orb.classList.remove('expanded');orb.blur()} };
function launch(value) {
  if(frame.classList.contains('launch')) return;
  clearTimeout(timer);
  frame.classList.remove('flash');
  frame.classList.add('launch');
  timer = setTimeout(() => {
    address.textContent = value;
    frame.classList.remove('launch');
    frame.classList.add('flash');
    timer = setTimeout(() => {
      frame.classList.remove('flash');
      address.textContent = 'chrome://newtab/';
    },1900);
  },matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 340);
}
search.onsubmit = e => {e.preventDefault(); launch(input.value.trim() || 'www.chromium.org')};
frame.querySelectorAll('.sites button').forEach((b,i) => {
  b.onclick = () => launch(['www.chromium.org','science.nasa.gov','github.com'][i]);
});
const days = frame.querySelectorAll('details');
days.forEach(day => {
  day.onpointerenter = e => {
    if(e.pointerType==='mouse') days.forEach(d => d.open = d===day);
  };
  day.ontoggle = () => {if(day.open) days.forEach(d => {if(d!==day)d.open=false})};
});
const dialog = document.querySelector('dialog');
document.querySelectorAll('header [download],main [download]').forEach(link => {
  link.onclick = () => dialog.showModal();
});
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(a => document.querySelector(a.hash));
function highlight() {
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  let index = 0;
  sections.forEach((section,i) => {
    if (atEnd || section.getBoundingClientRect().top <= Math.min(240,innerHeight*.4)) index=i;
  });
  links.forEach((a,i) => {
    a.classList.toggle('active',i===index);
    if(i===index) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll',highlight,{passive:true});
addEventListener('resize',highlight);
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
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
for (let i=0;i<65;i++) {
  const star = document.createElement('span');
  star.style.left = Math.random()*100+'%';
  star.style.top = Math.random()*82+'%';
  star.style.animationDelay = -Math.random()*6+'s';
  sky.append(star);
}
function pauseSky(paused) {
  sky.classList.toggle('paused',paused);
  motion.textContent = paused ? '▶' : 'Ⅱ';
  motion.setAttribute('aria-label',paused ? 'Play sky animation' : 'Pause sky animation');
}
motion.hidden = false;
motion.onclick = () => pauseSky(!sky.classList.contains('paused'));
pauseSky(reduce.matches);
reduce.addEventListener('change',() => pauseSky(reduce.matches));
if ('IntersectionObserver' in window && !reduce.matches) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('arrive');
        reveal.unobserve(entry.target);
      }
    });
  });
  document.querySelectorAll('main h2, .stage, .grid article, .install li').forEach(el => reveal.observe(el));
}
