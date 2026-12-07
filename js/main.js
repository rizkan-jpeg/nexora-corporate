document.documentElement.classList.remove('no-js');

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Header: scrolled state + mobile menu + active link
const header = $('.site-header');
const onScroll = () => header?.classList.toggle('is-scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const menuBtn = $('.menu-btn');
menuBtn?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuBtn.setAttribute('aria-expanded', open);
});
$$('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === (location.pathname.split('/').pop() || 'index.html')) a.setAttribute('aria-current', 'page');
  a.addEventListener('click', () => document.body.classList.remove('menu-open'));
});
addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('menu-open'); });

addEventListener('load', () => document.body.classList.add('is-loaded'));
$('#year') && ($('#year').textContent = new Date().getFullYear());

// Scroll reveal + count-up
const counters = new Set($$('[data-count]'));
const countUp = el => {
  const end = +el.dataset.count, dur = 1400, t0 = performance.now();
  const tick = t => {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (el.dataset.suffix || '');
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('is-in');
  $$('[data-count]', e.target).concat(counters.has(e.target) ? [e.target] : []).forEach(c => { if (counters.delete(c)) countUp(c); });
  io.unobserve(e.target);
}), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
$$('.reveal, .reveal-img').forEach(el => io.observe(el));

// Service rows: image preview follows cursor (pointer devices only)
const preview = $('.svc-preview');
if (preview && matchMedia('(hover: hover)').matches) {
  const img = $('img', preview);
  $$('.svc[data-img]').forEach(row => {
    row.addEventListener('mouseenter', () => { img.src = row.dataset.img; preview.classList.add('is-on'); });
    row.addEventListener('mouseleave', () => preview.classList.remove('is-on'));
    row.addEventListener('mousemove', e => { preview.style.left = e.clientX + 'px'; preview.style.top = e.clientY + 'px'; });
  });
}

// Gallery: filter + lightbox
const items = $$('.g-item');
$$('.chip').forEach(chip => chip.addEventListener('click', () => {
  $$('.chip').forEach(c => c.setAttribute('aria-pressed', c === chip));
  const f = chip.dataset.filter;
  items.forEach(it => { it.hidden = f !== 'all' && it.dataset.cat !== f; });
  $('#count') && ($('#count').textContent = items.filter(i => !i.hidden).length);
}));

const lb = $('.lightbox');
if (lb) {
  let idx = 0, lastFocus;
  const visible = () => items.filter(i => !i.hidden);
  const show = i => {
    const list = visible();
    idx = (i + list.length) % list.length;
    const it = list[idx], im = $('img', it);
    const big = $('img', lb);
    big.src = im.src.replace(/w=\d+/, 'w=1800');
    big.alt = im.alt;
    $('.lb-title', lb).textContent = $('figcaption span', it).textContent;
    $('.lb-count', lb).textContent = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
  };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; lastFocus?.focus(); };
  items.forEach(it => $('button', it).addEventListener('click', e => {
    lastFocus = e.currentTarget;
    lb.hidden = false; document.body.style.overflow = 'hidden';
    show(visible().indexOf(it)); $('[data-lb="close"]', lb).focus();
  }));
  lb.addEventListener('click', e => {
    const a = e.target.closest('[data-lb]')?.dataset.lb;
    if (a === 'close' || e.target === lb || e.target.classList.contains('lb-stage')) close();
    if (a === 'prev') show(idx - 1);
    if (a === 'next') show(idx + 1);
  });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
}

// Contact form: client-side validation, stored in localStorage (no server)
const form = $('#contact-form');
if (form) {
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your full name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email address.',
    service: v => !!v || 'Choose the service you are interested in.',
    message: v => v.trim().length >= 20 || 'Tell us a little more (at least 20 characters).',
  };
  const check = name => {
    const el = form.elements[name], res = rules[name](el.value), field = el.closest('.field');
    field.classList.toggle('has-error', res !== true);
    el.setAttribute('aria-invalid', res !== true);
    $('.error', field).textContent = res === true ? '' : res;
    return res === true;
  };
  Object.keys(rules).forEach(n => form.elements[n].addEventListener('blur', () => check(n)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = Object.keys(rules).map(check).every(Boolean);
    if (!ok) return $('.has-error input, .has-error select, .has-error textarea', form)?.focus();
    const data = Object.fromEntries(new FormData(form));
    const ref = 'NX-' + Date.now().toString(36).toUpperCase().slice(-6);
    const saved = JSON.parse(localStorage.getItem('nexora-enquiries') || '[]');
    saved.push({ ref, ...data, at: new Date().toISOString() });
    localStorage.setItem('nexora-enquiries', JSON.stringify(saved));
    form.innerHTML = `<div class="success" role="status" tabindex="-1">
      <span class="label"><b>●</b> Enquiry received · ${ref}</span>
      <h3>Thank you, ${data.name.trim().split(' ')[0].replace(/[<>&"]/g, '')}.</h3>
      <p>This is a demo site, so nothing was sent. Your message is stored only in this browser.</p>
      <p><a class="textlink" href="contact.html">Send another enquiry</a></p></div>`;
    $('.success', form).focus();
  });
}
