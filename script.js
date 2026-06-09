/* ===== Data ===== */
const COMPLEXES = [
  'Центральная', 'Солнечная', 'Kaspi', 'Титул',
  'Time City', 'Etasa Residence', 'Пионер', 'Кулан',
  'Байтал', 'Еламан', 'Шахар', 'Агат',
  'Байконур', 'Moskva'
];

const GALLERY = [
  { src: 'images/work/odf-splice.jpg',      cap: 'Оптический кросс · разварка волокон', cls: 'wide' },
  { src: 'images/work/olt-rack.jpg',        cap: 'Узел связи · OLT и коммутаторы',      cls: 'tall' },
  { src: 'images/work/field-install.jpg',   cap: 'Монтаж муфты на объекте',             cls: '' },
  { src: 'images/work/splicer-fujikura.jpg',cap: 'Сварочный аппарат Fujikura 80S',      cls: '' },
  { src: 'images/work/odf-rack.jpg',        cap: 'Оптический распределительный шкаф',    cls: 'tall' },
  { src: 'images/work/odf-outdoor.jpg',     cap: 'Сварка ОРК на объекте',              cls: 'wide' },
  { src: 'images/work/otdr-jdsu.jpg',       cap: 'Рефлектометр JDSU MTS 6000 (OTDR)',   cls: '' },
  { src: 'images/work/splicer-sumitomo.jpg',cap: 'Сварочный аппарат Sumitomo Type-72C', cls: '' },
  { src: 'images/work/closure-car.jpg',     cap: 'Подготовка оптической муфты',         cls: '' },
  { src: 'images/work/otdr-exfo.jpg',       cap: 'Рефлектометр EXFO FTB-1',             cls: '' },
  { src: 'images/work/splicer-k33.jpg',     cap: 'Сварочный аппарат Ilsintech K33',     cls: '' },
  { src: 'images/work/odf-tray.jpg',        cap: 'Сплайс-кассета оптического кросса',   cls: '' },
];

const TEAM = [
  { name: 'Сейсембай Асанбек Нұрланұлы', role: 'Технический директор', img: 'images/team/director.jpg', lead: true },
  { name: 'Естеу Елдос', role: 'Бригадир монтажных работ (ВОЛС)', img: 'images/team/brigadir.jpg' },
  { name: 'Бердеш Жалгас Турланұлы', role: 'Гл. специалист по сварке ВОЛС', img: 'images/team/welder.jpg' },
  { name: 'Бекбауова Самал Алтаевна', role: 'Бухгалтер', img: 'images/team/accountant.jpg' },
  { name: 'Амантайева Қорлан Жанатқызы', role: 'Менеджер по продажам', img: 'images/team/manager-korlan.jpg' },
  { name: 'Асылбекова Анеля Руслановна', role: 'Менеджер по продажам', img: null },
  { name: 'Кенжеханова Ақжарқын Бөлегенқызы', role: 'Менеджер по продажам', img: null },
];

/* ===== Render: complexes ===== */
const houseIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 11 12 4l8 7" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10v9h12v-9" stroke-linejoin="round"/><path d="M10 19v-5h4v5" stroke-linejoin="round"/></svg>`;
const grid = document.getElementById('complexGrid');
if (grid) {
  grid.innerHTML = COMPLEXES.map(name => `
    <div class="complex-card"><span class="cc-ic">${houseIcon}</span><span>ЖК «${name}»</span></div>
  `).join('');
}

/* ===== Render: gallery ===== */
const gg = document.getElementById('gallery-grid');
if (gg) {
  gg.innerHTML = GALLERY.map(g => `
    <figure class="${g.cls}" data-src="${g.src}">
      <img src="${g.src}" alt="${g.cap}" loading="lazy" />
      <figcaption>${g.cap}</figcaption>
    </figure>
  `).join('');
}

/* ===== Render: team ===== */
const tg = document.getElementById('teamGrid');
function initials(name) {
  const parts = name.split(' ');
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase();
}
if (tg) {
  tg.innerHTML = TEAM.map(m => `
    <article class="team-card ${m.lead ? 'lead-card' : ''}">
      <div class="team-photo">
        ${m.img
          ? `<img src="${m.img}" alt="${m.name}" loading="lazy" />`
          : `<div class="team-initials">${initials(m.name)}</div>`}
      </div>
      <div class="team-body">
        <h3>${m.name}</h3>
        <span class="team-role">${m.role}</span>
      </div>
    </article>
  `).join('');
}

/* ===== Mobile nav ===== */
const toggle = document.getElementById('navToggle');
const nav = document.getElementById('mainNav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

/* ===== Scroll reveal ===== */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ===== Animated counters ===== */
function animateCount(el) {
  const target = +el.dataset.count;
  const suffix = el.dataset.suffix || '';
  const dur = 1600;
  const start = performance.now();
  const fmt = n => n >= 1000 ? Math.round(n).toLocaleString('ru-RU') : Math.round(n);
  function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { animateCount(e.target); countObserver.unobserve(e.target); }
  });
}, { threshold: 0.6 });
document.querySelectorAll('.stat-num').forEach(el => countObserver.observe(el));

/* ===== Lightbox ===== */
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbClose = document.getElementById('lbClose');
gg?.addEventListener('click', (e) => {
  const fig = e.target.closest('figure');
  if (!fig) return;
  lbImg.src = fig.dataset.src;
  lbImg.alt = fig.querySelector('figcaption')?.textContent || '';
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
});
function closeLb() { lb.hidden = true; lbImg.src = ''; document.body.style.overflow = ''; }
lbClose?.addEventListener('click', closeLb);
lb?.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

/* ===== Lead form (front-end only) ===== */
const form = document.getElementById('leadForm');
const note = document.getElementById('formNote');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  if (!name || !phone) {
    form.querySelector('input[required]:invalid, input:placeholder-shown')?.focus();
    return;
  }
  note.hidden = false;
  form.querySelector('button[type=submit]').textContent = 'Заявка отправлена';
  setTimeout(() => { form.reset(); }, 300);
});

/* ===== Footer year ===== */
document.getElementById('year').textContent = new Date().getFullYear();
