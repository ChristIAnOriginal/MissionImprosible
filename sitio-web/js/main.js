/* Falso Vacío — interacciones */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menú móvil ---------- */
  const burger = $('.burger');
  const nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });
  $$('a', nav).forEach(a => a.addEventListener('click', () => {
    burger.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }));

  /* ---------- Slider de novedades ---------- */
  const hero = $('.hero');
  const slides = $$('.slide', hero);
  const dotsWrap = $('.dots', hero);
  const bar = $('.hero__progress span', hero);
  const pauseBtn = $('.pause', hero);
  const DURATION = 6500;
  let current = 0;
  let paused = false;
  let hoverPaused = false;
  let start = performance.now();
  let elapsed = 0;

  const dots = slides.map((s, i) => {
    const b = document.createElement('button');
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', `Novedad ${i + 1}: ${$('.slide__title', s).textContent.replace(/\s+/g, ' ').trim()}`);
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    b.addEventListener('click', () => go(i));
    dotsWrap.appendChild(b);
    return b;
  });

  function go(index, dir) {
    const next = (index + slides.length) % slides.length;
    if (next === current) return;
    const back = dir ? dir < 0 : next < current;
    hero.classList.toggle('is-back', back);
    slides.forEach(s => s.classList.remove('is-prev'));
    slides[current].classList.remove('is-active');
    slides[current].classList.add('is-prev');
    slides[current].setAttribute('aria-hidden', 'true');
    slides[next].classList.add('is-active');
    slides[next].removeAttribute('aria-hidden');
    dots.forEach((d, i) => d.setAttribute('aria-selected', i === next ? 'true' : 'false'));
    current = next;
    elapsed = 0;
    start = performance.now();
  }

  $('.arrow--next', hero).addEventListener('click', () => go(current + 1, 1));
  $('.arrow--prev', hero).addEventListener('click', () => go(current - 1, -1));

  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.setAttribute('aria-label', paused ? 'Reanudar carrusel' : 'Pausar carrusel');
    if (!paused) start = performance.now() - elapsed;
  });

  hero.addEventListener('mouseenter', () => { hoverPaused = true; });
  hero.addEventListener('mouseleave', () => { hoverPaused = false; start = performance.now() - elapsed; });
  hero.addEventListener('focusin', () => { hoverPaused = true; });
  hero.addEventListener('focusout', () => { hoverPaused = false; start = performance.now() - elapsed; });

  hero.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') go(current + 1, 1);
    if (e.key === 'ArrowLeft') go(current - 1, -1);
  });

  // Deslizar en pantallas táctiles
  let touchX = null;
  hero.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    touchX = null;
  });

  if (reduceMotion) {
    paused = true;
    pauseBtn.setAttribute('aria-pressed', 'true');
    pauseBtn.setAttribute('aria-label', 'Reanudar carrusel');
  }

  function tick(now) {
    if (!paused && !hoverPaused && !document.hidden) {
      elapsed = now - start;
      if (elapsed >= DURATION) go(current + 1, 1);
    } else {
      start = now - elapsed;
    }
    bar.style.transform = `scaleX(${Math.min(elapsed / DURATION, 1)})`;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  /* ---------- Filtros de cursos ---------- */
  const chips = $$('.chip');
  const courses = $$('.course');
  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.toggle('is-active', c === chip));
    const f = chip.dataset.filter;
    courses.forEach(c => c.classList.toggle('is-hidden', f !== 'todos' && c.dataset.cat !== f));
  }));

  /* ---------- Modal de inscripción ---------- */
  const modal = $('#enroll-modal');
  const courseSelect = $('#enroll-course');
  const enrollForm = $('#enroll-form');

  document.addEventListener('click', e => {
    const trigger = e.target.closest('[data-enroll]');
    if (!trigger) return;
    e.preventDefault();
    const name = trigger.dataset.enroll;
    const opt = [...courseSelect.options].find(o => o.text === name);
    if (opt) courseSelect.value = opt.value;
    enrollForm.reset();
    if (opt) courseSelect.value = opt.value;
    $('.form__ok', enrollForm).hidden = true;
    $$('input, select, button[type="submit"]', enrollForm).forEach(el => { el.disabled = false; });
    modal.showModal();
  });
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

  /* ---------- Validación y envío (simulado) ---------- */
  function handleForm(form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      $$('[required]', form).forEach(input => {
        const valid = input.value.trim() !== '' && input.checkValidity();
        input.classList.toggle('is-invalid', !valid);
        if (!valid && ok) { input.focus(); ok = false; }
      });
      if (!ok) return;
      // TODO: conectar con el backend, formulario o pasarela de pago real
      $('.form__ok', form).hidden = false;
      $$('input, select, textarea, button[type="submit"]', form).forEach(el => { el.disabled = true; });
    });
    form.addEventListener('input', e => e.target.classList.remove('is-invalid'));
  }
  handleForm(enrollForm);
  handleForm($('#contact-form'));

  /* ---------- Aparición al hacer scroll + contadores ---------- */
  $$('.section-head, .about__grid, .pillar, .course, .route__line, .includes, .quote, .faq__grid, .contact__side')
    .forEach(el => el.classList.add('reveal'));
  $$('.route__line').forEach(el => el.classList.add('reveal'));

  const countUp = el => {
    const target = +el.dataset.count;
    if (reduceMotion) { el.textContent = target.toLocaleString('es-CO'); return; }
    const t0 = performance.now();
    const step = now => {
      const p = Math.min((now - t0) / 1600, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('es-CO');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      $$('[data-count]', entry.target).forEach(countUp);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- Enlace activo en el menú ---------- */
  const links = $$('a', nav);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(l => l.classList.toggle('is-current', l.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const s = $(l.getAttribute('href')); if (s) spy.observe(s); });

  $('#year').textContent = new Date().getFullYear();
})();
