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

  /* ---------- Galaxia de cursos ---------- */
  const galaxy = $('.galaxy');
  const stage = $('.galaxy__stage', galaxy);
  const stars = $$('.star', stage);
  const card = $('#star-card');
  const isMobile = () => matchMedia('(max-width: 900px)').matches;

  // Geometría compartida con el CSS (variables del escenario)
  function geometry() {
    const cs = getComputedStyle(stage);
    const pct = v => parseFloat(cs.getPropertyValue(v)) / 100;
    const g = galaxy.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    return {
      ox: s.left - g.left, oy: s.top - g.top, w: s.width, h: s.height,
      cx: s.left - g.left + pct('--gx') * s.width,
      cy: s.top - g.top + pct('--gy') * s.height,
      rx: pct('--grx') * s.width,
      ry: pct('--gry') * s.height,
      tilt: parseFloat(cs.getPropertyValue('--gtilt')) * Math.PI / 180
    };
  }

  /* Cielo: estrellas decorativas en canvas (pequeñas, sin anillo, no interactivas) */
  const canvas = $('.galaxy__sky', galaxy);
  const ctx = canvas.getContext('2d');
  const tints = ['255,255,255', '255,255,255', '255,255,255', '255,255,255', '90,170,178', '187,151,62', '255,117,31', '166,166,166'];
  const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  let G = null, W = 0, H = 0, disk = [], field = [], skyVisible = true;

  // Partículas del disco en coordenadas normalizadas (radio 1)
  for (let i = 0; i < 2200; i++) {
    const arm = i % 2;
    const t = Math.pow(Math.random(), .75);
    const theta = arm * Math.PI + t * 4.4 + gauss() * .35;
    const spread = .05 + .12 * (1 - t);
    disk.push({
      x: Math.cos(theta) * t + gauss() * spread,
      y: Math.sin(theta) * t + gauss() * spread,
      size: Math.random() < .08 ? 1.6 + Math.random() : .4 + Math.random() * 1.1,
      alpha: .25 + Math.random() * .6,
      tint: tints[(Math.random() * tints.length) | 0],
      tw: Math.random() * Math.PI * 2
    });
  }
  for (let i = 0; i < 350; i++) {           // núcleo denso
    const r = Math.pow(Math.random(), 2) * .22, a = Math.random() * Math.PI * 2;
    disk.push({ x: Math.cos(a) * r, y: Math.sin(a) * r, size: .4 + Math.random() * 1.2, alpha: .4 + Math.random() * .5, tint: Math.random() < .3 ? '187,151,62' : '255,255,255', tw: Math.random() * 6 });
  }

  function buildField() {
    field = [];
    const edgeX = G.cx + G.rx * 1.05;
    for (let i = 0; i < Math.round(W * H / 4200); i++) {
      const x = Math.random() * W, y = Math.random() * H;
      if (x > edgeX && Math.random() < .7) continue; // el vacío está casi vacío
      field.push({ x, y, size: .4 + Math.random() * 1.1, alpha: .15 + Math.random() * .5, tw: Math.random() * 6, sp: .0008 + Math.random() * .002 });
    }
  }

  function resizeSky() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = galaxy.clientWidth; H = galaxy.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    G = geometry();
    buildField();
  }

  function drawSky(now) {
    ctx.clearRect(0, 0, W, H);
    for (const s of field) {
      ctx.globalAlpha = s.alpha * (.55 + .45 * Math.sin(now * s.sp + s.tw));
      ctx.fillStyle = '#fff';
      ctx.fillRect(s.x, s.y, s.size, s.size);
    }
    // núcleo luminoso
    ctx.save();
    ctx.translate(G.cx, G.cy); ctx.rotate(G.tilt); ctx.scale(1, G.ry / G.rx);
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, G.rx * .4);
    glow.addColorStop(0, 'rgba(255,238,205,.32)');
    glow.addColorStop(.35, 'rgba(255,238,205,.10)');
    glow.addColorStop(1, 'rgba(255,238,205,0)');
    ctx.globalAlpha = 1; ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, G.rx * .4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    const rot = reduceMotion ? 0 : now * .000012;
    const cr = Math.cos(rot), sr = Math.sin(rot), ct = Math.cos(G.tilt), st = Math.sin(G.tilt);
    for (const p of disk) {
      const X = (p.x * cr - p.y * sr) * G.rx, Y = (p.x * sr + p.y * cr) * G.ry;
      const px = G.cx + X * ct - Y * st, py = G.cy + X * st + Y * ct;
      ctx.globalAlpha = p.alpha * (.75 + .25 * Math.sin(now * .002 + p.tw));
      ctx.fillStyle = `rgb(${p.tint})`;
      if (p.size < 1.3) ctx.fillRect(px, py, p.size, p.size);
      else { ctx.beginPath(); ctx.arc(px, py, p.size, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }

  function skyLoop(now) {
    requestAnimationFrame(skyLoop);
    if (G && skyVisible && !document.hidden) drawSky(now);
  }

  /* Ruta: Nivel 1 → 2 → 3 dentro de la galaxia, y salto al vacío */
  const route = $('.galaxy__route', stage);
  const jumpLabel = $('.galaxy__jump-label', stage);
  function drawRoute() {
    const w = stage.clientWidth, h = stage.clientHeight;
    route.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const pt = id => { const s = $(`.star[data-course="${id}"]`, stage); return [s.offsetLeft, s.offsetTop]; };
    const [a, b, c, d] = ['n1', 'n2', 'n3', 'av'].map(pt);
    // curva suave (Catmull-Rom → Bézier) por los tres niveles
    const P = [a, a, b, c, c];
    let m = `M${a[0]},${a[1]}`;
    for (let i = 1; i < P.length - 2; i++) {
      const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      m += ` C${c1},${c2},${p2}`;
    }
    $$('.route-main', route).forEach(p => p.setAttribute('d', m));
    // saltos al vacío desde Nivel 2 y Nivel 3: forman un triángulo con la estrella del vacío.
    // Cada arco se curva hacia afuera del triángulo (punto de control en perpendicular).
    const from = { n2: b, n3: c };
    const bend = { n2: .16, n3: -.2 };
    let longest = null;
    $$('.route-jump', route).forEach(path => {
      const id = path.dataset.from, s = from[id];
      const mid = [(s[0] + d[0]) / 2, (s[1] + d[1]) / 2];
      const ctrl = [mid[0] + (d[1] - s[1]) * bend[id], mid[1] - (d[0] - s[0]) * bend[id]];
      path.setAttribute('d', `M${s} Q${ctrl} ${d}`);
      const len = Math.hypot(d[0] - s[0], d[1] - s[1]);
      if (!longest || len > longest.len) longest = { s, ctrl, len };
    });
    // la etiqueta "Salto al vacío" va sobre el arco más largo
    const { s, ctrl } = longest;
    const top = [.25 * s[0] + .5 * ctrl[0] + .25 * d[0], .25 * s[1] + .5 * ctrl[1] + .25 * d[1]];
    jumpLabel.style.left = `${top[0]}px`;
    jumpLabel.style.top = `${top[1]}px`;
    jumpLabel.style.setProperty('--angle', `${Math.atan2(d[1] - s[1], d[0] - s[0]) * 180 / Math.PI}deg`);
  }

  function layoutGalaxy() { resizeSky(); drawRoute(); if (reduceMotion) drawSky(0); if (openStar) placeCard(openStar); }
  new ResizeObserver(layoutGalaxy).observe(galaxy);
  new IntersectionObserver(([e]) => { skyVisible = e.isIntersecting; }).observe(galaxy);
  if (!reduceMotion) requestAnimationFrame(skyLoop);

  /* Ficha del curso: se arma con los datos de la tarjeta del curso (una sola fuente) */
  const esc = t => t.replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  function cardHTML(id) {
    const src = $(`#curso-${id}`);
    const level = $('.course__level', src).textContent.split('·')[0].trim();
    const h3 = $('h3', src).cloneNode(true);
    $$('br', h3).forEach(br => br.replaceWith(' '));
    const name = h3.textContent.replace(/\s+/g, ' ').trim();
    const facts = $$('.course__facts li', src).map(li => {
      const k = $('b', li).textContent;
      // el valor se copia con su marcado: el horario lleva día y horas en piezas que no se parten
      return `<li><b>${esc(k)}</b> ${$('span', li).outerHTML}</li>`;
    }).join('');
    const seats = $('.seats', src);
    return `
      <button class="star-card__close" type="button" aria-label="Cerrar ficha">&times;</button>
      <div class="star-card__head"><small>${esc(level)}</small><h3>${esc(name)}</h3></div>
      <div class="star-card__body">
        <p>${esc($('.course__body > p', src).textContent)}</p>
        <ul class="star-card__facts">${facts}</ul>
        ${seats ? seats.outerHTML : ''}
        <div class="star-card__foot">
          <p class="price">${$('.price', src).innerHTML}</p>
          <div class="star-card__actions">
            <a class="star-card__more" href="cursos/${{ n1: 'nivel-1', n2: 'nivel-2', n3: 'nivel-3', av: 'explorando-el-vacio' }[id]}.html">Quiero saber más</a>
            <a class="btn btn--jump btn--level" href="https://forms.cloud.microsoft/r/wg10R7sGhw" target="_blank" rel="noopener"><small>Inscribirme</small><span>Quiero saltar al Vacío</span></a>
          </div>
        </div>
      </div>`;
  }

  let openStar = null, pinned = false, hideTimer = null;

  // La ficha queda anclada a la derecha (CSS); aquí solo se ajusta su altura:
  // justo debajo de la etiqueta de "Explorando el vacío", sin salirse por abajo.
  function placeCard() {
    if (isMobile()) { card.style.top = ''; return; }
    const g = galaxy.getBoundingClientRect();
    const avLabel = $('.star[data-course="av"] .star__label', stage).getBoundingClientRect();
    const bottomLimit = g.height - 70; // deja ver el borde rasgado
    const top = Math.max(16, Math.min(avLabel.bottom - g.top + 18, bottomLimit - card.offsetHeight));
    card.style.top = `${top}px`;
  }

  function showCard(star, pin = false) {
    clearTimeout(hideTimer);
    pinned = pin || pinned && openStar === star;
    if (openStar === star) return;
    if (openStar) openStar.setAttribute('aria-expanded', 'false');
    openStar = star;
    const id = star.dataset.course;
    card.innerHTML = cardHTML(id);
    card.classList.toggle('star-card--void', id === 'av');
    card.dataset.course = id;
    card.style.setProperty('--accent', getComputedStyle(star).getPropertyValue('--accent'));
    card.setAttribute('aria-label', `Curso ${$('.star__label', star).textContent.replace(/\s+/g, ' ').trim()}`);
    card.hidden = false;
    card.classList.remove('is-in');
    placeCard(star);
    requestAnimationFrame(() => card.classList.add('is-in'));
    star.setAttribute('aria-expanded', 'true');
  }

  function hideCard() {
    clearTimeout(hideTimer);
    if (!openStar) return;
    openStar.setAttribute('aria-expanded', 'false');
    openStar = null; pinned = false;
    card.classList.remove('is-in');
    card.hidden = true;
  }
  const scheduleHide = () => { if (!pinned) { clearTimeout(hideTimer); hideTimer = setTimeout(hideCard, 650); } }; // tiempo para llevar el cursor hasta la ficha

  stars.forEach(star => {
    star.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') showCard(star); });
    star.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') scheduleHide(); });
    star.addEventListener('focus', () => showCard(star));
    star.addEventListener('click', () => {
      if (openStar === star && pinned) hideCard();
      else showCard(star, true);
    });
  });
  card.addEventListener('pointerenter', () => clearTimeout(hideTimer));
  card.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') scheduleHide(); });
  card.addEventListener('click', e => {
    if (e.target.closest('.star-card__close')) { const s = openStar; hideCard(); s && s.focus({ preventScroll: true }); }
    if (e.target.closest('.star-card__more')) hideCard();
  });
  galaxy.addEventListener('focusout', e => {
    if (!galaxy.contains(e.relatedTarget) || (!card.contains(e.relatedTarget) && !e.relatedTarget.classList.contains('star'))) {
      if (!pinned) hideCard();
    }
  });
  document.addEventListener('pointerdown', e => {
    if (openStar && !card.contains(e.target) && !e.target.closest('.star') && !e.target.closest('.modal')) hideCard();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && openStar && !$('#enroll-modal').open) { const s = openStar; hideCard(); s.focus({ preventScroll: true }); }
  });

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
  $$('.section-head, .about__grid, .pillar, .course, .faq__grid, .contact__side')
    .forEach(el => el.classList.add('reveal'));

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

  /* ---------- Elenco del banner: cada persona se levanta al pasar el cursor ---------- */
  const people = $$('.elenco .persona');
  const nameTag = $('.elenco__name');
  const elencoSvg = $('.elenco');
  // dejar presionado en móvil no abre el menú de la imagen
  if (elencoSvg) elencoSvg.addEventListener('contextmenu', e => e.preventDefault());
  $$('.elenco__hit').forEach(hit => {
    const p = people[+hit.dataset.i];
    // punto más alto de la silueta (la cabeza), en coordenadas del viewBox
    const head = [...hit.points].reduce((a, b) => (b.y < a.y ? b : a));
    const name = hit.dataset.name || '';
    hit.addEventListener('pointerenter', () => {
      p.classList.add('is-up');
      if (!nameTag) return;
      const box = elencoSvg.getBoundingClientRect();
      const media = nameTag.offsetParent.getBoundingClientRect();
      const k = box.width / elencoSvg.viewBox.baseVal.width;
      nameTag.textContent = name;
      nameTag.style.left = `${box.left - media.left + head.x * k}px`;
      nameTag.style.top = `${box.top - media.top + head.y * k}px`;
      nameTag.classList.add('is-on');
    });
    hit.addEventListener('pointerleave', () => {
      p.classList.remove('is-up');
      if (nameTag) nameTag.classList.remove('is-on');
    });
  });

  /* ---------- Botón flotante: oculto en el banner y en la galaxia (ya hay botones ahí) ---------- */
  const fab = $('.fab');
  // mensaje flotante: aparece unos segundos la primera vez que se muestra el botón
  let tipShown = false;
  function showTip(el) {
    if (tipShown) return;
    tipShown = true;
    el.classList.add('is-tip');
    setTimeout(() => el.classList.remove('is-tip'), 5000);
  }
  if (fab && 'IntersectionObserver' in window) {
    const hidden = new Set();
    const watch = $$('#inicio, #galaxia');
    const fio = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? hidden.add(e.target) : hidden.delete(e.target));
      const on = hidden.size === 0;
      if (on && !fab.classList.contains('is-on')) showTip(fab);
      fab.classList.toggle('is-on', on);
      fab.tabIndex = on ? 0 : -1;
    }, { threshold: 0.25 });
    watch.forEach(el => fio.observe(el));
  }

  $('#year').textContent = Math.max(2027, new Date().getFullYear());
})();
