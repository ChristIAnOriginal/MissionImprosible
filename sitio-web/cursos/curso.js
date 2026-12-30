/* =========================================================
   FALSO VACÍO — Plantilla de landing de taller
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
  const FORM = contacto.inscripcion || 'https://forms.cloud.microsoft/r/wg10R7sGhw';

  if (!c) {
    app.innerHTML = `<main class="cx-missing container"><h1>Taller no encontrado</h1>
      <p>No hay datos para <code>${esc(slug || '(sin data-curso)')}</code> en cursos-data.js.</p>
      <a class="btn btn--light" href="${ROOT}index.html#cursos">Explora nuestros talleres</a></main>`;
    return;
  }

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  // \n = salto de línea, *texto* = contorno
  const rich = s => esc(s).replace(/\n/g, '<br>').replace(/\*(.+?)\*/g, '<span class="outline">$1</span>');
  const paras = s => String(s || '').split(/\n\s*\n/).map(p => `<p>${esc(p)}</p>`).join('');
  const money = n => '$ ' + Number(n).toLocaleString('es-CO');
  const src = p => /^(https?:|data:|\/)/.test(p) ? p : ROOT + p;
  const waLink = msg => 'https://wa.me/' + String(contacto.whatsapp || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(msg);
  const tema = { naranja: 'orange', turquesa: 'teal', verde: 'green', morado: 'purple', ocre: 'ochre', negro: 'void' }[c.color] || 'orange';

  // textos comunes, con lo que cada taller cambie en "textos"
  const base = window.FV_TEXTOS || {};
  const own = c.textos || {};
  const T = k => ({ ...(base[k] || {}), ...(own[k] || {}) });
  const nav = T('nav'), cta = T('cta'), wa = T('whatsapp'), fabT = T('fab');
  const pago = own.pago || base.pago || '';

  function foto(f, cls = '', i = 0) {
    if (!f) return '';
    const pos = f.posicion ? ` style="object-position:${esc(f.posicion)}"` : '';
    return `<img class="cx-img ${f.color ? 'is-color' : ''} ${cls}" src="${esc(src(f.src))}" alt="${esc(f.alt)}"
      data-file="${esc(f.src)}" loading="${i < 2 ? 'eager' : 'lazy'}"${pos}>`;
  }

  const galeria = c.galeria || [];
  const resenas = c.resenas || [];
  const learn = c.aprenderas || {};
  const fotosT = c.fotos || {};
  const exp = c.experiencias || {};
  const who = c.paraQuien || {};
  const faq = c.preguntas || {};
  const call = c.llamado || {};
  const iniciales = n => String(n || '').split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase();
  const nombreCompleto = `${c.nivel} · ${c.nombre}`;
  const anio = Math.max(contacto.anio || 0, new Date().getFullYear());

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
        <a href="#aprenderas">${esc(nav.aprenderas)}</a>
        ${galeria.length ? `<a href="#galeria">${esc(nav.galeria)}</a>` : ''}
        ${resenas.length ? `<a href="#resenas">${esc(nav.resenas)}</a>` : ''}
        <a href="#preguntas">${esc(nav.preguntas)}</a>
        <a href="${ROOT}index.html#cursos">${esc(nav.todos)}</a>
      </nav>
      <a href="${esc(FORM)}" target="_blank" rel="noopener" class="btn btn--jump btn--orange header__cta"><small>${esc(cta.small)}</small><span>${esc(cta.big)}</span></a>
      <button class="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>
    </div>
  </header>

  <main id="main">

    <!-- ===== BANNER ===== -->
    <section class="cx-hero" aria-labelledby="cx-title">
      <div class="cx-hero__info">
        <nav class="cx-crumbs" aria-label="Ruta de navegación">
          <a href="${ROOT}index.html#cursos">${esc(contacto.escuela || 'Inicio')}</a><span aria-hidden="true">/</span>
          <span aria-current="page">${esc(c.miga || c.nivel)}</span>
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
            ${pago ? `<span>${esc(pago)}</span>` : ''}
          </div>
        </div>

        <div class="cx-ctas">
          <a href="${esc(FORM)}" target="_blank" rel="noopener" class="btn btn--jump cx-btn-main"><small>${esc(cta.small)}</small><span>${esc(cta.big)}</span></a>
          <a href="${waLink('Hola, quiero información del taller ' + nombreCompleto)}" class="btn btn--jump cx-btn-alt" target="_blank" rel="noopener"><small>${esc(wa.small)}</small><span>${esc(wa.big)}</span></a>
        </div>
      </div>

      <div class="cx-hero__poster">
        ${c.poster ? `<img src="${esc(src(c.poster.src))}" alt="${esc(c.poster.alt)}" data-file="${esc(c.poster.src)}" loading="eager">` : ''}
      </div>
      <div class="cx-torn" aria-hidden="true"></div>
    </section>

    <!-- ===== QUÉ APRENDERÁS ===== -->
    <section class="cx-sec cx-learn" id="aprenderas">
      <div class="container">
        <div class="cx-sec__head">
          ${learn.eyebrow ? `<p class="eyebrow">${esc(learn.eyebrow)}</p>` : ''}
          <h2 class="h-xl">${rich(learn.titulo || '')}</h2>
        </div>
        <ol class="cx-learn__grid">
          ${(learn.items || []).map(([t, d], i) => `
            <li><span class="cx-num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}
        </ol>
      </div>
    </section>

    <!-- ===== GALERÍA ===== -->
    ${galeria.length ? `
    <section class="cx-sec cx-gallery" id="galeria">
      <div class="container">
        <div class="cx-sec__head cx-sec__head--row">
          <h2 class="h-xl">${rich(fotosT.titulo || '')}</h2>
          ${fotosT.texto ? `<p>${esc(fotosT.texto)}</p>` : ''}
        </div>
        <ul class="cx-gallery__grid">
          ${galeria.map((f, i) => `
            <li><button class="cx-gallery__item" data-i="${i}" aria-label="Ampliar foto: ${esc(f.alt)}">
              ${foto(f, '', 3 + i)}
            </button></li>`).join('')}
        </ul>
      </div>
    </section>` : ''}

    <!-- ===== EXPERIENCIAS (reseñas) ===== -->
    ${resenas.length ? `
    <section class="cx-sec cx-reviews" id="resenas">
      <div class="container">
        <div class="cx-sec__head cx-sec__head--row">
          <div>
            ${exp.eyebrow ? `<p class="eyebrow">${esc(exp.eyebrow)}</p>` : ''}
            <h2 class="h-xl">${rich(exp.titulo || '')}</h2>
          </div>
          ${exp.texto ? `<p>${esc(exp.texto)}</p>` : ''}
        </div>
        <ul class="cx-reviews__grid">
          ${resenas.map(r => `
            <li><figure class="cx-review">
              <blockquote>${paras('“' + r.texto + '”')}</blockquote>
              <figcaption>
                <span class="cx-review__avatar" aria-hidden="true">${esc(iniciales(r.nombre))}</span>
                <span><b>${esc(r.nombre)}</b><small>${esc(r.grupo || c.nivel)}</small></span>
              </figcaption>
            </figure></li>`).join('')}
        </ul>
      </div>
    </section>` : ''}

    <!-- ===== ¿ES PARA TI? ===== -->
    <section class="cx-sec cx-who">
      <div class="container cx-who__grid">
        <div>
          ${who.eyebrow ? `<p class="eyebrow">${esc(who.eyebrow)}</p>` : ''}
          <h2 class="h-xl">${rich(who.titulo || '')}</h2>
        </div>
        <div>
          <ul class="cx-who__list">${(who.items || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          ${who.requisito ? `<p class="cx-who__req"><b>Requisito</b>${esc(who.requisito)}</p>`
            : who.nota ? `<p class="cx-who__req">${esc(who.nota)}</p>` : ''}
        </div>
      </div>
    </section>

    <!-- ===== PREGUNTAS ===== -->
    ${(faq.items || []).length ? `
    <section class="faq" id="preguntas">
      <div class="container faq__grid">
        <div>
          <p class="eyebrow">${esc(nav.preguntas)}</p>
          <h2 class="h-xl">${rich(faq.titulo || '')}</h2>
        </div>
        <div class="faq__list">
          ${faq.items.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
        </div>
      </div>
    </section>` : ''}

    <!-- ===== LLAMADO A LA ACCIÓN ===== -->
    <section class="cx-call" id="inscripcion">
      <div class="container cx-call__inner">
        <div>
          <h2 class="h-xl">${rich(call.titulo || '')}</h2>
          ${call.texto ? `<p>${esc(call.texto)}</p>` : ''}
        </div>
        <a href="${esc(FORM)}" target="_blank" rel="noopener" class="btn btn--jump cx-call__btn"><small>${esc(cta.small)}</small><span>${esc(call.boton || cta.big)}</span></a>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer__inner">
      <a href="${ROOT}index.html" class="brand" aria-label="Ir al inicio">
        <svg class="logo" style="--logo-bg: var(--c-black)"><use href="#logo"/></svg>
      </a>
      <p>${esc(contacto.pie || 'Falso Vacío')}</p>
      <p class="footer__small">© ${anio} Falso Vacío · <a href="mailto:${esc(contacto.correo || '')}">${esc(contacto.correo || '')}</a> · <a href="${waLink('Hola, Falso Vacío')}" target="_blank" rel="noopener">WhatsApp ${esc(contacto.whatsappTexto || contacto.whatsapp || '')}</a></p>
      ${contacto.lema ? `<p class="footer__motto">${esc(contacto.lema)}</p>` : ''}
    </div>
  </footer>

  <!-- botón flotante de inscripción -->
  <a href="${esc(FORM)}" target="_blank" rel="noopener" class="fab" tabindex="-1" aria-label="${esc(fabT.big)}: inscríbete en ${esc(nombreCompleto)}"><span class="fab__tip" aria-hidden="true">${esc(fabT.tip)}</span><span class="fab__icon" aria-hidden="true"></span><span class="fab__text"><small>${esc(fabT.small)}</small><b>${esc(fabT.big)}</b></span></a>

  <dialog class="cx-lightbox" id="cx-lightbox" aria-label="Foto ampliada">
    <button class="cx-lightbox__close" aria-label="Cerrar">&times;</button>
    <button class="cx-lightbox__nav cx-lightbox__nav--prev" aria-label="Foto anterior">‹</button>
    <figure><img alt=""></figure>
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
  document.querySelectorAll('.cx-img, .cx-hero__poster img').forEach(img => {
    if (img.complete && img.naturalWidth === 0) placeholder(img);
    else img.addEventListener('error', () => placeholder(img), { once: true });
  });

  /* ---------- menú móvil ---------- */
  const burger = app.querySelector('.burger');
  const navEl = app.querySelector('#nav');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    navEl.classList.toggle('is-open', !open);
  });
  navEl.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.setAttribute('aria-expanded', 'false');
    navEl.classList.remove('is-open');
  }));

  /* ---------- galería con visor ---------- */
  const lb = document.getElementById('cx-lightbox');
  const lbImg = lb.querySelector('img');
  let cur = 0;
  function show(i) {
    cur = (i + galeria.length) % galeria.length;
    const f = galeria[cur];
    lbImg.src = src(f.src);
    lbImg.alt = f.alt || '';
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

  /* ---------- botón flotante: visible al pasar el banner, oculto en el llamado final ---------- */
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
