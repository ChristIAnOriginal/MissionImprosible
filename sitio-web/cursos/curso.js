/* =========================================================
   FALSO VACÍO — Plantilla de landing de curso
   Arma toda la página a partir de FV_CURSOS (cursos-data.js)
   según <body data-curso="...">. No hace falta editar este
   archivo para cambiar textos o fotos.
   ========================================================= */
(() => {
  const ROOT = '../';                       // las landings viven en /cursos/
  const slug = document.body.dataset.curso;
  const c = (window.FV_CURSOS || {})[slug];
  const app = document.getElementById('app');
  const contacto = window.FV_CONTACTO || {};

  if (!c) {
    app.innerHTML = `<main class="cx-missing container"><h1>Curso no encontrado</h1>
      <p>No hay datos para <code>${esc(slug || '(sin data-curso)')}</code> en cursos-data.js.</p>
      <a class="btn btn--light" href="${ROOT}index.html#cursos">Ver todos los cursos</a></main>`;
    return;
  }

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  // \n = salto de línea, *texto* = contorno
  const rich = s => esc(s).replace(/\n/g, '<br>').replace(/\*(.+?)\*/g, '<span class="outline">$1</span>');
  const money = n => '$' + Number(n).toLocaleString('es-CO');
  const src = p => /^(https?:|data:|\/)/.test(p) ? p : ROOT + p;
  const waLink = msg => 'https://wa.me/' + String(contacto.whatsapp || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(msg);
  const tema = { naranja: 'orange', turquesa: 'teal', verde: 'green', morado: 'purple', ocre: 'ochre', negro: 'void' }[c.color] || 'orange';

  function foto(f, cls = '', i = 0) {
    if (!f) return '';
    const pos = f.posicion ? ` style="object-position:${esc(f.posicion)}"` : '';
    return `<img class="cx-img ${f.color ? 'is-color' : ''} ${cls}" src="${esc(src(f.src))}" alt="${esc(f.alt)}"
      data-file="${esc(f.src)}" loading="${i < 3 ? 'eager' : 'lazy'}"${pos}>`;
  }

  const fotos = c.fotos || {};
  const banner = fotos.banner || [];
  const galeria = fotos.galeria || [];
  const resenas = c.resenas || [];
  const iniciales = n => String(n || '').split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase();
  const pct = c.cupos ? Math.round((1 - c.quedan / c.cupos) * 100) : 0;
  const pocos = c.quedan <= 3;
  const nombreCompleto = `${c.nivel} · ${c.nombre}`;

  document.body.classList.add('cx', 'cx--' + tema);

  /* ---------- plantilla ---------- */
  app.innerHTML = `
  <a class="skip" href="#main">Saltar al contenido</a>

  <header class="header" id="top">
    <div class="header__inner">
      <a href="${ROOT}index.html" class="brand" aria-label="Falso Vacío, inicio">
        <svg class="logo" style="--logo-bg: var(--c-black)"><use href="#logo"/></svg>
        <span class="brand__name">Falso Vacío</span>
      </a>
      <nav class="nav" id="nav" aria-label="Principal">
        <a href="#aprenderas">Qué aprenderás</a>
        <a href="#galeria">Fotos</a>
        ${resenas.length ? '<a href="#resenas">Reseñas</a>' : ''}
        <a href="#preguntas">Preguntas</a>
        <a href="${ROOT}index.html#cursos">Todos los cursos</a>
      </nav>
      <a href="${esc(contacto.inscripcion || 'https://forms.cloud.microsoft/r/wg10R7sGhw')}" target="_blank" rel="noopener" class="btn btn--jump btn--orange header__cta"><small>Inscríbete</small><span>Saltar al vacío</span></a>
      <button class="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>
    </div>
  </header>

  <main id="main">

    <!-- ===== BANNER ===== -->
    <section class="cx-hero" aria-labelledby="cx-title">
      <div class="cx-hero__info">
        <nav class="cx-crumbs" aria-label="Ruta de navegación">
          <a href="${ROOT}index.html">Inicio</a><span aria-hidden="true">/</span>
          <a href="${ROOT}index.html#cursos">Cursos</a><span aria-hidden="true">/</span>
          <span aria-current="page">${esc(c.nivel)}</span>
        </nav>
        <p class="cx-tag"><span>${esc(c.nivel)}</span>${c.etiqueta ? `<em>${esc(c.etiqueta)}</em>` : ''}</p>
        <h1 class="cx-title" id="cx-title">${rich(c.titulo)}</h1>
        <p class="cx-lead">${esc(c.resumen)}</p>

        <dl class="cx-facts">
          ${(c.datos || []).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
        </dl>

        <div class="cx-buy">
          <div class="cx-price">
            <strong>${money(c.precio)} <small>COP</small></strong>
            ${c.cuotas > 1 ? `<span>o ${c.cuotas} cuotas de ${money(Math.ceil(c.precio / c.cuotas / 1000) * 1000)}</span>` : ''}
          </div>
          <div class="cx-seats ${pocos ? 'is-low' : ''}">
            <span class="cx-seats__bar" style="--fill:${pct}%"></span>
            <small>${pocos ? '¡Últimos cupos! ' : ''}Quedan <b>${esc(c.quedan)}</b> cupos de ${esc(c.cupos)}</small>
          </div>
        </div>

        <div class="cx-ctas">
          <a href="${esc(contacto.inscripcion || 'https://forms.cloud.microsoft/r/wg10R7sGhw')}" target="_blank" rel="noopener" class="btn btn--jump cx-btn-main"><small>Inscríbete</small><span>Saltar al vacío</span></a>
          <a href="${waLink('Hola, quiero información del curso ' + nombreCompleto)}" class="btn cx-btn-alt" target="_blank" rel="noopener">Preguntar por WhatsApp</a>
        </div>
      </div>

      <div class="cx-hero__photos" aria-label="Fotos del curso">
        <figure class="cx-ph cx-ph--a">${foto(banner[0], '', 0)}</figure>
        <figure class="cx-ph cx-ph--b">${foto(banner[1], '', 1)}</figure>
        <figure class="cx-ph cx-ph--c">${foto(banner[2], '', 2)}</figure>
        <span class="cx-hero__dot" aria-hidden="true"></span>
      </div>
      <div class="cx-torn" aria-hidden="true"></div>
    </section>

    <!-- ===== QUÉ APRENDERÁS ===== -->
    <section class="cx-sec cx-learn" id="aprenderas">
      <div class="container">
        <div class="cx-sec__head">
          <p class="eyebrow">En este curso</p>
          <h2 class="h-xl">Qué <span class="outline">aprenderás</span></h2>
        </div>
        <ol class="cx-learn__grid">
          ${(c.aprenderas || []).map(([t, d], i) => `
            <li><span class="cx-num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}
        </ol>
      </div>
    </section>

    <!-- ===== GALERÍA ===== -->
    ${galeria.length ? `
    <section class="cx-sec cx-gallery" id="galeria">
      <div class="container">
        <div class="cx-sec__head cx-sec__head--row">
          <h2 class="h-xl">Así se <span class="outline">vive</span></h2>
          <p>Fotos de clases y muestras. Haz clic en una para verla en grande.</p>
        </div>
        <ul class="cx-gallery__grid">
          ${galeria.map((f, i) => `
            <li><button class="cx-gallery__item" data-i="${i}" aria-label="Ampliar foto: ${esc(f.alt)}">
              ${foto(f, '', 3 + i)}${f.pie ? `<span class="cx-gallery__cap">${esc(f.pie)}</span>` : ''}
            </button></li>`).join('')}
        </ul>
      </div>
    </section>` : ''}

    <!-- ===== RESEÑAS ===== -->
    ${resenas.length ? `
    <section class="cx-sec cx-reviews" id="resenas">
      <div class="container">
        <div class="cx-sec__head cx-sec__head--row">
          <div>
            <p class="eyebrow">Reseñas · ${esc(c.nivel)}</p>
            <h2 class="h-xl">Lo que <span class="outline">dicen</span></h2>
          </div>
          <p>Opiniones de quienes ya hicieron este curso.</p>
        </div>
        <ul class="cx-reviews__grid">
          ${resenas.map(r => `
            <li><figure class="cx-review">
              ${r.ejemplo ? '<span class="cx-review__sample">Reseña de ejemplo</span>' : ''}
              <blockquote>“${esc(r.texto)}”</blockquote>
              <figcaption>
                <span class="cx-review__avatar" aria-hidden="true">${esc(iniciales(r.nombre))}</span>
                <span><b>${esc(r.nombre)}</b>${r.grupo ? `<small>${esc(c.nivel)} · ${esc(r.grupo)}</small>` : `<small>${esc(c.nivel)}</small>`}</span>
              </figcaption>
            </figure></li>`).join('')}
        </ul>
      </div>
    </section>` : ''}

    <!-- ===== PARA QUIÉN ===== -->
    <section class="cx-sec cx-who">
      <div class="container cx-who__grid">
        <div>
          <p class="eyebrow">Para quién es</p>
          <h2 class="h-xl">Este curso <span class="outline">es para ti</span> si…</h2>
        </div>
        <div>
          <ul class="cx-who__list">${(c.paraQuien || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          <p class="cx-who__req"><b>Requisito</b>${esc(c.requisito)}</p>
        </div>
      </div>
    </section>

    <!-- ===== PREGUNTAS ===== -->
    ${(c.preguntas || []).length ? `
    <section class="faq" id="preguntas">
      <div class="container faq__grid">
        <h2 class="h-xl">Pregun<br><span class="outline">tas</span></h2>
        <div class="faq__list">
          ${c.preguntas.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
        </div>
      </div>
    </section>` : ''}

    <!-- ===== INSCRIPCIÓN ===== -->
    <section class="cx-enroll" id="inscripcion">
      <div class="cx-enroll__side">
        <p class="eyebrow">Inscripción</p>
        <h2 class="h-xl">Reserva <span class="outline">tu cupo</span></h2>
        <p>${esc(nombreCompleto)} · ${esc((c.datos || []).find(d => d[0] === 'Inicio')?.[1] || '')}</p>
        <p class="cx-enroll__price">${money(c.precio)} <small>COP</small></p>
        <p>Quedan <b>${esc(c.quedan)}</b> cupos. Te escribimos por WhatsApp para confirmar el pago.</p>
      </div>
      <form class="form" id="cx-form" novalidate>
        <h3>Tus datos</h3>
        <input type="hidden" name="curso" value="${esc(nombreCompleto)}">
        <label>Nombre completo<input name="nombre" autocomplete="name" required></label>
        <label>Correo<input name="correo" type="email" autocomplete="email" required></label>
        <label>WhatsApp<input name="telefono" type="tel" autocomplete="tel" required placeholder="300 000 0000"></label>
        <button class="btn btn--orange" type="submit">Reservar mi cupo</button>
        <p class="form__note">Al enviar aceptas que te contactemos sobre este curso.</p>
      </form>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer__inner">
      <a href="${ROOT}index.html" class="brand" aria-label="Ir al inicio">
        <svg class="logo" style="--logo-bg: var(--c-black)"><use href="#logo"/></svg>
      </a>
      <p>Falso Vacío · Compañía de improvisación</p>
      <p class="footer__small">© ${new Date().getFullYear()} Falso Vacío · ${esc(contacto.correo || '')} · WhatsApp ${esc(contacto.whatsapp || '')}</p>
    </div>
  </footer>

  <!-- botón flotante de inscripción -->
  <a href="${esc(contacto.inscripcion || 'https://forms.cloud.microsoft/r/wg10R7sGhw')}" target="_blank" rel="noopener" class="fab" tabindex="-1" aria-label="Saltar al vacío: inscríbete en ${esc(nombreCompleto)}"><span class="fab__tip" aria-hidden="true">¡Inscríbete en este curso aquí!</span><span class="fab__icon" aria-hidden="true"></span><span class="fab__text"><small>Inscríbete</small><b>Saltar al vacío</b></span></a>

  <dialog class="cx-lightbox" id="cx-lightbox" aria-label="Foto ampliada">
    <button class="cx-lightbox__close" aria-label="Cerrar">&times;</button>
    <button class="cx-lightbox__nav cx-lightbox__nav--prev" aria-label="Foto anterior">‹</button>
    <figure><img alt=""><figcaption></figcaption></figure>
    <button class="cx-lightbox__nav cx-lightbox__nav--next" aria-label="Foto siguiente">›</button>
  </dialog>`;

  /* ---------- fotos que no cargan: recuadro "Foto pendiente" ---------- */
  function placeholder(img) {
    const box = document.createElement('span');
    box.className = 'cx-missing-photo ' + img.className.replace('cx-img', '');
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', img.alt || 'Foto pendiente');
    box.innerHTML = `<b>Foto pendiente</b><small>${esc(img.dataset.file)}</small>`;
    img.replaceWith(box);
  }
  document.querySelectorAll('.cx-img').forEach(img => {
    if (img.complete && img.naturalWidth === 0) placeholder(img);
    else img.addEventListener('error', () => placeholder(img), { once: true });
  });

  /* ---------- menú móvil ---------- */
  const burger = app.querySelector('.burger');
  const nav = app.querySelector('#nav');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }));

  /* ---------- galería con visor ---------- */
  const lb = document.getElementById('cx-lightbox');
  const lbImg = lb.querySelector('img');
  const lbCap = lb.querySelector('figcaption');
  let cur = 0;
  function show(i) {
    cur = (i + galeria.length) % galeria.length;
    const f = galeria[cur];
    lbImg.src = src(f.src);
    lbImg.alt = f.alt || '';
    lbCap.textContent = f.pie || f.alt || '';
  }
  app.querySelectorAll('.cx-gallery__item').forEach(b => b.addEventListener('click', () => {
    if (b.querySelector('.cx-missing-photo')) return;      // nada que ampliar
    show(+b.dataset.i);
    lb.showModal();
  }));
  lb.querySelector('.cx-lightbox__close').addEventListener('click', () => lb.close());
  lb.querySelector('.cx-lightbox__nav--prev').addEventListener('click', () => show(cur - 1));
  lb.querySelector('.cx-lightbox__nav--next').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });

  /* ---------- formulario (simulado) ---------- */
  const form = document.getElementById('cx-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('input[required]').forEach(inp => {
      const bad = !inp.value.trim() || (inp.type === 'email' && !/^\S+@\S+\.\S+$/.test(inp.value));
      inp.classList.toggle('is-invalid', bad);
      if (bad && ok) { inp.focus(); ok = false; }
    });
    if (!ok) return;
    const nombre = form.nombre.value.trim().split(' ')[0];
    form.innerHTML = `<h3>¡Listo, ${esc(nombre)}!</h3>
      <p class="form__ok">Reservamos tu cupo en ${esc(nombreCompleto)}. Te escribiremos por WhatsApp en las próximas horas.</p>
      <a class="btn" href="${waLink('Hola, acabo de inscribirme en ' + nombreCompleto)}" target="_blank" rel="noopener">Escribir ahora por WhatsApp</a>`;
  });

  /* ---------- botón flotante: visible al pasar el banner, oculto en la inscripción ---------- */
  const fab = app.querySelector('.fab');
  // mensaje flotante: aparece unos segundos la primera vez que se muestra el botón
  let tipShown = false;
  function showTip(el) {
    if (tipShown) return;
    tipShown = true;
    el.classList.add('is-tip');
    setTimeout(() => el.classList.remove('is-tip'), 5000);
  }
  const hero = app.querySelector('.cx-hero');
  const enroll = app.querySelector('#inscripcion');
  if ('IntersectionObserver' in window) {
    const vis = { hero: true, enroll: false };
    const io = new IntersectionObserver(es => {
      es.forEach(en => { vis[en.target === hero ? 'hero' : 'enroll'] = en.isIntersecting; });
      const on = !vis.hero && !vis.enroll;
      if (on && !fab.classList.contains('is-on')) showTip(fab);
      fab.classList.toggle('is-on', on);
      fab.tabIndex = on ? 0 : -1;
    });
    io.observe(hero); io.observe(enroll);
  }
})();
