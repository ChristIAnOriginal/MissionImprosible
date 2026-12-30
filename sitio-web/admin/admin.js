/* Falso Vacío — Backoffice (mockup)
   Datos de inscripciones de ejemplo generados aquí; textos e imágenes
   se leen y editan directamente sobre el sitio cargado en la vista previa. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = t => String(t).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const money = n => `$${Math.round(n).toLocaleString('es-CO')}`;
  const DAY = 864e5;
  const TODAY = new Date(2026, 11, 27, 18, 0);

  /* =========================================================
     DATOS DE EJEMPLO
     ========================================================= */
  const COURSES = {
    n1: { short: 'Nivel 1', name: 'Fundamentos', color: 'var(--c-orange)', price: 480000, cupos: 16 },
    n2: { short: 'Nivel 2', name: 'Escena y personaje', color: 'var(--c-teal)', price: 520000, cupos: 16 },
    n3: { short: 'Nivel 3', name: 'Narrativa larga', color: 'var(--c-green)', price: 560000, cupos: 12 },
    av: { short: 'Avanzado', name: 'Explorando el vacío', color: 'var(--c-black)', price: 620000, cupos: 10 }
  };
  const COURSE_IDS = Object.keys(COURSES);
  const STATUS = {
    pagado: { label: 'Pagado', icon: '✓', desc: 'Valor completo recibido' },
    parcial: { label: 'Pago parcial', icon: '½', desc: 'Primera cuota recibida' },
    pendiente: { label: 'Pendiente', icon: '!', desc: 'Cupo reservado, sin pago' },
    cancelado: { label: 'Cancelado', icon: '×', desc: 'Cupo liberado' }
  };

  let seed = 20261227;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const pick = arr => arr[Math.floor(rnd() * arr.length)];

  const NAMES = ['Laura Mejía', 'Andrés Restrepo', 'Valeria Gómez', 'Santiago Ospina', 'Camila Rendón', 'Juan Pablo Arango',
    'Daniela Zapata', 'Mateo Cardona', 'Sara Montoya', 'Sebastián Vélez', 'Mariana Henao', 'Tomás Jaramillo',
    'Isabella Giraldo', 'Felipe Correa', 'Manuela Ríos', 'Alejandro Muñoz', 'Paula Castaño', 'Esteban Duque',
    'Natalia Pérez', 'David Marín', 'Juliana Arias', 'Simón Toro', 'Catalina Uribe', 'Nicolás Salazar',
    'Antonia Bedoya', 'Miguel Ángel Tobón', 'Luisa Fernanda Ochoa', 'Samuel Agudelo', 'Verónica Álvarez', 'Emilio Quintero',
    'Gabriela Serna', 'Julián Posada', 'Melissa Cano', 'Óscar Builes', 'Ana María Franco', 'Ricardo Patiño'];
  // Coincide con los cupos que muestra el sitio: N1 11/16, N2 7/16, N3 10/12, Avanzado 6/10 (+2 canceladas)
  const plan = [...Array(12).fill('n1'), ...Array(7).fill('n2'), ...Array(10).fill('n3'), ...Array(7).fill('av')];
  for (let i = plan.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [plan[i], plan[j]] = [plan[j], plan[i]]; }
  const cancelAt = new Set([plan.indexOf('n1'), plan.indexOf('av')]);
  const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '.');

  const records = NAMES.map((nombre, i) => {
    const curso = plan[i];
    const price = COURSES[curso].price;
    const pago = rnd() < .45 ? 'cuotas' : 'total';
    let estado;
    if (cancelAt.has(i)) estado = 'cancelado';
    else {
      const r = rnd();
      estado = pago === 'cuotas' ? (r < .55 ? 'parcial' : r < .8 ? 'pagado' : 'pendiente') : (r < .75 ? 'pagado' : 'pendiente');
    }
    const fecha = new Date(TODAY - Math.floor(rnd() ** 1.5 * 55) * DAY - Math.floor(rnd() * 10) * 36e5);
    const parts = nombre.split(' ');
    const historial = [{ fecha, texto: 'Inscripción recibida', detalle: `Formulario web · ${pago === 'cuotas' ? 'dos cuotas' : 'pago total'}` }];
    let pagado = 0;
    const payDay = new Date(+fecha + (1 + Math.floor(rnd() * 3)) * DAY);
    if (estado === 'pagado' && pago === 'total') { pagado = price; historial.push({ fecha: payDay, texto: 'Pago registrado', detalle: money(price) }); }
    if (estado === 'parcial' || (estado === 'pagado' && pago === 'cuotas')) {
      pagado = price / 2; historial.push({ fecha: payDay, texto: 'Primera cuota registrada', detalle: money(price / 2) });
    }
    if (estado === 'pagado' && pago === 'cuotas') { pagado = price; historial.push({ fecha: new Date(Math.min(+payDay + 12 * DAY, +TODAY)), texto: 'Segunda cuota registrada', detalle: money(price / 2) }); }
    if (estado === 'cancelado') historial.push({ fecha: new Date(+fecha + 4 * DAY), texto: 'Inscripción cancelada', detalle: 'A solicitud del estudiante' });
    return {
      id: '', nombre, curso, pago, estado, pagado, fecha, historial, notas: '',
      correo: `${slug(parts[0])}.${slug(parts[parts.length - 1])}@ejemplo.com`,
      telefono: `+57 3${10 + Math.floor(rnd() * 40)} ${100 + Math.floor(rnd() * 900)} ${1000 + Math.floor(rnd() * 9000)}`,
      origen: pick(['Instagram', 'Recomendación', 'Sitio web', 'Show en vivo', 'WhatsApp'])
    };
  }).sort((a, b) => a.fecha - b.fecha);
  records.forEach((r, i) => { r.id = `FV-${String(i + 1).padStart(4, '0')}`; });

  const active = () => records.filter(r => r.estado !== 'cancelado');
  const total = r => COURSES[r.curso].price;
  const saldo = r => (r.estado === 'cancelado' ? 0 : total(r) - r.pagado);
  const fmtDate = (d, opts = { day: 'numeric', month: 'short' }) => d.toLocaleDateString('es-CO', opts).replace('.', '');
  const ago = d => {
    const n = Math.floor((new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / DAY);
    return n <= 0 ? 'hoy' : n === 1 ? 'ayer' : `hace ${n} días`;
  };
  const pill = estado => `<span class="pill st-${estado}"><i aria-hidden="true">${STATUS[estado].icon}</i>${STATUS[estado].label}</span>`;
  const courseTag = id => `<span class="course-tag"><span class="course-dot" style="--dot:${COURSES[id].color}" aria-hidden="true"></span>${esc(COURSES[id].short)} · ${esc(COURSES[id].name)}</span>`;

  /* ---------- Tooltip compartido ---------- */
  const tip = $('#tooltip');
  function showTip(el, value, label) {
    tip.replaceChildren();
    const s = document.createElement('strong'); s.textContent = value;
    const l = document.createElement('span'); l.textContent = label;
    tip.append(s, l);
    tip.hidden = false;
    const r = el.getBoundingClientRect(), t = tip.getBoundingClientRect();
    tip.style.left = `${Math.min(innerWidth - t.width - 8, Math.max(8, r.left + r.width / 2 - t.width / 2))}px`;
    tip.style.top = `${Math.max(8, r.top - t.height - 10)}px`;
  }
  const hideTip = () => { tip.hidden = true; };
  function bindTip(el, value, label) {
    el.addEventListener('pointerenter', () => showTip(el, value(), label()));
    el.addEventListener('pointerleave', hideTip);
    el.addEventListener('focus', () => showTip(el, value(), label()));
    el.addEventListener('blur', hideTip);
  }

  /* ---------- Aviso ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
  }

  /* =========================================================
     NAVEGACIÓN
     ========================================================= */
  const TITLES = { resumen: 'Resumen', inscripciones: 'Inscripciones', contenido: 'Textos del sitio', imagenes: 'Imágenes' };
  function route() {
    const view = (location.hash.slice(1) || 'resumen').split('/')[0];
    const v = TITLES[view] ? view : 'resumen';
    $$('.view').forEach(s => { s.hidden = s.dataset.view !== v; });
    $$('.side__nav a').forEach(a => a.classList.toggle('is-active', a.dataset.view === v));
    $('#view-title').textContent = TITLES[v];
    document.title = `${TITLES[v]} · Backoffice Falso Vacío`;
    if (v === 'contenido') requestAnimationFrame(layoutPreview);
    hideTip();
    // enlace directo a una inscripción: #inscripciones/FV-0012
    const id = location.hash.split('/')[1];
    if (v === 'inscripciones' && id === 'nueva') openNewForm();
    else if (v === 'inscripciones' && id && records.some(r => r.id === id)) openDrawer(id);
  }
  addEventListener('hashchange', route);

  /* =========================================================
     RESUMEN
     ========================================================= */
  function renderKpis() {
    const act = active();
    const cupos = COURSE_IDS.reduce((s, id) => s + COURSES[id].cupos, 0);
    const week = act.filter(r => TODAY - r.fecha < 7 * DAY).length;
    const cobrado = act.reduce((s, r) => s + r.pagado, 0);
    const esperado = act.reduce((s, r) => s + total(r), 0);
    const conSaldo = act.filter(r => saldo(r) > 0);
    const kpis = [
      ['Inscripciones activas', act.length, `+${week} en los últimos 7 días`, 'var(--c-orange)'],
      ['Ocupación', `${Math.round(act.length / cupos * 100)}%`, `${cupos - act.length} cupos libres de ${cupos}`, 'var(--c-teal)'],
      ['Recaudado', money(cobrado), `de ${money(esperado)} esperados`, 'var(--c-green)'],
      ['Por cobrar', money(esperado - cobrado), `${conSaldo.length} inscripciones con saldo`, 'var(--c-ochre)']
    ];
    $('#kpis').innerHTML = kpis.map(([l, v, n, c]) => `
      <article class="kpi" style="--kpi-accent:${c}">
        <p class="kpi__label">${l}</p><p class="kpi__value">${esc(v)}</p><p class="kpi__note">${esc(n)}</p>
      </article>`).join('');
    $('#nav-count').textContent = act.filter(r => r.estado === 'pendiente').length || '';
    $('#nav-count').title = 'Inscripciones pendientes de pago';
  }

  function renderOccupancy() {
    const wrap = $('#occupancy');
    wrap.replaceChildren();
    COURSE_IDS.forEach(id => {
      const c = COURSES[id];
      const n = active().filter(r => r.curso === id).length;
      const row = document.createElement('div');
      row.className = 'occ__row'; row.setAttribute('role', 'listitem');
      row.innerHTML = `
        <div class="occ__name"><span class="course-dot" style="--dot:${c.color}" aria-hidden="true"></span>
          <div><b>${esc(c.short)} · ${esc(c.name)}</b><small>${c.cupos} cupos · quedan ${Math.max(0, c.cupos - n)}</small></div></div>
        <div class="occ__track" tabindex="0" aria-label="${esc(c.short)}: ${n} de ${c.cupos} cupos"><span class="occ__fill" style="width:${Math.min(100, n / c.cupos * 100)}%"></span></div>
        <span class="occ__value">${n}</span>`;
      bindTip($('.occ__track', row), () => `${n} inscritos`, () => `de ${c.cupos} cupos · ${Math.round(n / c.cupos * 100)}% ocupado`);
      wrap.append(row);
    });
  }

  function renderStatus() {
    const act = active();
    const keys = ['pagado', 'parcial', 'pendiente'];
    const bar = $('#status-bar');
    bar.replaceChildren();
    keys.forEach(k => {
      const list = act.filter(r => r.estado === k);
      if (!list.length) return;
      const seg = document.createElement('span');
      seg.className = `st-${k}`;
      seg.style.flex = String(list.length);
      seg.tabIndex = 0;
      seg.setAttribute('aria-label', `${STATUS[k].label}: ${list.length}`);
      bindTip(seg, () => `${list.length} inscripciones`, () => STATUS[k].label);
      bar.append(seg);
    });
    bar.setAttribute('aria-label', keys.map(k => `${STATUS[k].label} ${act.filter(r => r.estado === k).length}`).join(', '));
    const cancel = records.filter(r => r.estado === 'cancelado').length;
    $('#status-list').innerHTML = keys.map(k => {
      const list = act.filter(r => r.estado === k);
      const amount = k === 'pendiente' ? `${money(list.reduce((s, r) => s + saldo(r), 0))} por cobrar`
        : k === 'parcial' ? `${money(list.reduce((s, r) => s + saldo(r), 0))} en segundas cuotas` : `${money(list.reduce((s, r) => s + r.pagado, 0))} recibidos`;
      return `<li>${pill(k)}<span class="amount">${amount}</span><span></span><strong>${list.length}</strong></li>`;
    }).join('') + (cancel ? `<li>${pill('cancelado')}<span class="amount">No cuentan en el ciclo</span><span></span><strong>${cancel}</strong></li>` : '');
  }

  function weeksData() {
    const monday = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - ((TODAY.getDay() + 6) % 7));
    return Array.from({ length: 8 }, (_, i) => {
      const start = new Date(+monday - (7 - i) * 7 * DAY);
      const end = new Date(+start + 7 * DAY);
      return { start, n: records.filter(r => r.fecha >= start && r.fecha < end).length };
    });
  }

  function renderWeeks() {
    const data = weeksData();
    const max = Math.max(...data.map(d => d.n));
    const top = Math.max(4, Math.ceil(max / 4) * 4);
    const ticks = [0, top / 2, top];
    const wrap = $('#weeks');
    wrap.innerHTML = `<div class="weeks__axis">${ticks.map(t => `<span style="bottom:calc(26px + ${t / top} * (100% - 26px))">${t}</span>`).join('')}</div><div class="weeks__plot"></div>`;
    const plot = $('.weeks__plot', wrap);
    ticks.slice(1).forEach(t => { const g = document.createElement('span'); g.className = 'weeks__grid'; g.style.bottom = `${t / top * 100}%`; plot.append(g); });
    const last = data.length - 1;
    data.forEach((d, i) => {
      const col = document.createElement('div');
      col.className = 'weeks__col'; col.tabIndex = 0;
      const label = `Semana del ${fmtDate(d.start)}`;
      col.setAttribute('aria-label', `${label}: ${d.n} inscripciones`);
      // etiqueta solo en el máximo y en la semana actual (selectivas)
      const showCap = d.n === max || i === last;
      col.innerHTML = `${showCap ? `<span class="weeks__cap">${d.n}</span>` : ''}<span class="weeks__bar" style="height:${d.n / top * 100}%"></span><span class="weeks__lab">${i === last ? 'Esta semana' : fmtDate(d.start)}</span>`;
      bindTip(col, () => `${d.n} inscripciones`, () => label);
      plot.append(col);
    });
    $('#weeks-table').innerHTML = `<thead><tr><th>Semana</th><th>Inscripciones</th></tr></thead><tbody>${data.map(d => `<tr><td>${fmtDate(d.start)}</td><td>${d.n}</td></tr>`).join('')}</tbody>`;
  }
  $('#toggle-week-table').addEventListener('click', e => {
    const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
    e.currentTarget.setAttribute('aria-pressed', String(on));
    e.currentTarget.textContent = on ? 'Ver gráfico' : 'Ver tabla';
    $('#weeks').hidden = on; $('#weeks-table').hidden = !on;
  });

  function renderRecent() {
    const list = [...records].sort((a, b) => b.fecha - a.fecha).slice(0, 6);
    $('#recent').innerHTML = list.map(r => `
      <li><button type="button" data-open="${r.id}">
        <span class="course-dot" style="--dot:${COURSES[r.curso].color}" aria-hidden="true"></span>
        <span><b>${esc(r.nombre)}</b><small>${esc(COURSES[r.curso].short)} · ${ago(r.fecha)}</small></span>
        ${pill(r.estado)}
      </button></li>`).join('');
  }

  /* =========================================================
     INSCRIPCIONES
     ========================================================= */
  const filt = { q: '', curso: '', estado: '', sort: 'fecha', dir: 'desc' };
  const ORDER = { pendiente: 0, parcial: 1, pagado: 2, cancelado: 3 };

  function renderCourseFilter() {
    const opts = [['', 'Todos', records.length], ...COURSE_IDS.map(id => [id, COURSES[id].short, records.filter(r => r.curso === id).length])];
    $('#course-filter').innerHTML = opts.map(([id, l, n]) =>
      `<button type="button" data-curso="${id}" class="${filt.curso === id ? 'is-active' : ''}" aria-pressed="${filt.curso === id}">${id ? `<span class="course-dot" style="--dot:${COURSES[id].color}" aria-hidden="true"></span>` : ''}${esc(l)} <em>${n}</em></button>`).join('');
  }
  $('#course-filter').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    filt.curso = b.dataset.curso; renderCourseFilter(); renderTable();
  });
  $('#q').addEventListener('input', e => { filt.q = e.target.value; renderTable(); });
  $('#status-filter').addEventListener('change', e => { filt.estado = e.target.value; renderTable(); });
  $$('.table th button').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.sort;
    filt.dir = filt.sort === k && filt.dir === 'asc' ? 'desc' : filt.sort === k ? 'asc' : (k === 'fecha' || k === 'pagado' ? 'desc' : 'asc');
    filt.sort = k; renderTable();
  }));

  function filtered() {
    const q = filt.q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const list = records.filter(r =>
      (!filt.curso || r.curso === filt.curso) && (!filt.estado || r.estado === filt.estado) &&
      (!q || norm(`${r.nombre} ${r.correo} ${r.telefono.replace(/\s/g, '')} ${r.telefono} ${r.id}`).includes(q)));
    const key = { fecha: r => +r.fecha, nombre: r => r.nombre, curso: r => COURSE_IDS.indexOf(r.curso), estado: r => ORDER[r.estado], pagado: r => r.pagado }[filt.sort];
    const dir = filt.dir === 'asc' ? 1 : -1;
    return list.sort((a, b) => { const x = key(a), y = key(b); return (typeof x === 'string' ? x.localeCompare(y, 'es') : x - y) * dir; });
  }

  function renderTable() {
    const list = filtered();
    $$('.table th button').forEach(b => { if (b.dataset.sort === filt.sort) b.dataset.dir = filt.dir; else delete b.dataset.dir; });
    $('#tbody').innerHTML = list.length ? list.map(r => `
      <tr tabindex="0" data-open="${r.id}" class="${r.estado === 'cancelado' ? 'is-cancelled' : ''}">
        <td>${fmtDate(r.fecha)}<br><small class="muted">${ago(r.fecha)}</small></td>
        <td class="who"><b>${esc(r.nombre)}</b><small>${esc(r.correo || r.telefono)}</small></td>
        <td>${courseTag(r.curso)}</td>
        <td>${r.pago === 'cuotas' ? 'Dos cuotas' : 'Pago total'}</td>
        <td>${pill(r.estado)}</td>
        <td class="num">${money(r.pagado)}</td>
        <td class="num">${saldo(r) ? money(saldo(r)) : '—'}</td>
      </tr>`).join('') : `<tr><td colspan="7" class="empty">No hay inscripciones con esos filtros.</td></tr>`;
    const act = list.filter(r => r.estado !== 'cancelado');
    $('#table-foot').innerHTML = `<span>Mostrando <b>${list.length}</b> de ${records.length} inscripciones</span>
      <span>Recaudado <b>${money(act.reduce((s, r) => s + r.pagado, 0))}</b> · Saldo <b>${money(act.reduce((s, r) => s + saldo(r), 0))}</b></span>`;
  }
  $('#tbody').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.open) openDrawer(e.target.dataset.open, e.target); });

  $('#btn-export').addEventListener('click', () => {
    const rows = [['ID', 'Fecha', 'Nombre', 'Correo', 'Teléfono', 'Curso', 'Forma de pago', 'Estado', 'Pagado', 'Saldo', 'Origen'],
      ...filtered().map(r => [r.id, r.fecha.toISOString().slice(0, 10), r.nombre, r.correo, r.telefono, `${COURSES[r.curso].short} · ${COURSES[r.curso].name}`,
        r.pago === 'cuotas' ? 'Dos cuotas' : 'Pago total', STATUS[r.estado].label, r.pagado, saldo(r), r.origen])];
    const csv = '\ufeff' + rows.map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\n');
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([csv], { type: 'text/csv' })), download: `inscripciones-falso-vacio-${TODAY.toISOString().slice(0, 10)}.csv` });
    a.click(); URL.revokeObjectURL(a.href);
    toast(`Exportadas ${rows.length - 1} inscripciones`);
  });

  /* ---------- Detalle ---------- */
  const drawer = $('#drawer'), scrim = $('#scrim');
  let drawerFor = null, returnFocus = null;

  function openDrawer(id, opener) {
    const r = records.find(x => x.id === id); if (!r) return;
    drawerFor = id; returnFocus = opener || document.activeElement;
    drawer.dataset.mode = 'detail';
    const c = COURSES[r.curso];
    const pct = r.estado === 'cancelado' ? 0 : r.pagado / c.price * 100;
    const digits = r.telefono.replace(/\D/g, '');
    drawer.innerHTML = `
      <header class="drawer__head">
        <small>${r.id} · ${ago(r.fecha)}</small>
        <h2 id="drawer-title">${esc(r.nombre)}</h2>
        <button class="drawer__close" type="button" data-close aria-label="Cerrar detalle">&times;</button>
      </header>
      <div class="drawer__body">
        <section>
          <h3>Inscripción</h3>
          <dl class="dl">
            <dt>Curso</dt><dd>${courseTag(r.curso)}</dd>
            <dt>Estado</dt><dd>${pill(r.estado)}</dd>
            <dt>Fecha</dt><dd>${fmtDate(r.fecha, { day: 'numeric', month: 'long', year: 'numeric' })}</dd>
            <dt>Cómo nos conoció</dt><dd>${esc(r.origen)}</dd>
          </dl>
        </section>
        <section>
          <h3>Contacto</h3>
          <dl class="dl">
            <dt>Correo</dt><dd>${r.correo ? `<a href="mailto:${esc(r.correo)}">${esc(r.correo)}</a>` : '—'}</dd>
            <dt>Teléfono</dt><dd>${digits ? `<a href="https://wa.me/${digits}" target="_blank" rel="noopener">${esc(r.telefono)}</a>` : '—'}</dd>
          </dl>
        </section>
        <section>
          <h3>Pago · ${r.pago === 'cuotas' ? 'dos cuotas' : 'pago total'}</h3>
          <div class="pay-track" role="img" aria-label="${Math.round(pct)}% pagado"><span style="width:${pct}%"></span></div>
          <p class="pay-note"><b>${money(r.pagado)}</b> de ${money(c.price)}${saldo(r) ? ` · saldo ${money(saldo(r))}` : r.estado === 'cancelado' ? '' : ' · al día'}</p>
        </section>
        <section>
          <h3>Historial</h3>
          <ol class="timeline">${r.historial.map(h => `<li>${esc(h.texto)}<small>${fmtDate(h.fecha)} · ${esc(h.detalle)}</small></li>`).join('')}</ol>
        </section>
        <section>
          <h3><label for="notes">Notas internas</label></h3>
          <textarea id="notes" placeholder="Ej.: pidió cambiar al grupo del jueves">${esc(r.notas)}</textarea>
        </section>
        <div class="actions">
          <button class="btn" type="button" data-act="pay" ${saldo(r) ? '' : 'disabled'}>${r.pago === 'cuotas' && r.estado === 'pendiente' ? 'Registrar 1ª cuota' : r.estado === 'parcial' ? 'Registrar 2ª cuota' : 'Registrar pago'}</button>
          <button class="btn btn--ghost" type="button" data-act="remind" ${saldo(r) ? '' : 'disabled'}>Enviar recordatorio</button>
          <button class="btn btn--danger" type="button" data-act="cancel" ${r.estado === 'cancelado' ? 'disabled' : ''}>Cancelar inscripción</button>
        </div>
      </div>`;
    drawer.hidden = false; scrim.hidden = false;
    drawer.focus();
  }
  function closeDrawer() {
    if (drawer.dataset.mode === 'new' && !drawer.hidden && formDirty() && !confirm('¿Cerrar sin guardar la nueva inscripción?')) return;
    drawer.hidden = true; scrim.hidden = true; drawerFor = null; drawer.dataset.mode = '';
    if (location.hash.includes('/')) history.replaceState(null, '', location.hash.split('/')[0]);
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
  }
  scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) closeDrawer(); });
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]');
    if (o && !drawer.contains(o)) openDrawer(o.dataset.open, o);
  });
  drawer.addEventListener('input', e => { if (e.target.id === 'notes') records.find(r => r.id === drawerFor).notas = e.target.value; });
  drawer.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) return closeDrawer();
    const link = e.target.closest('[data-open]');
    if (link) {
      if (drawer.dataset.mode === 'new' && formDirty() && !confirm('¿Salir del formulario sin guardar?')) return;
      drawer.dataset.mode = ''; return openDrawer(link.dataset.open, returnFocus);
    }
    const act = e.target.closest('[data-act]')?.dataset.act; if (!act) return;
    const r = records.find(x => x.id === drawerFor), price = total(r);
    if (act === 'pay') {
      const amount = r.pago === 'cuotas' && r.estado !== 'parcial' && r.pagado === 0 ? price / 2 : saldo(r);
      r.pagado += amount;
      r.estado = r.pagado >= price ? 'pagado' : 'parcial';
      r.historial.push({ fecha: TODAY, texto: r.estado === 'pagado' && r.pago === 'cuotas' ? 'Segunda cuota registrada' : r.estado === 'parcial' ? 'Primera cuota registrada' : 'Pago registrado', detalle: `${money(amount)} · registrado desde el backoffice` });
      toast(`Pago de ${money(amount)} registrado para ${r.nombre}`);
    }
    if (act === 'remind') {
      r.historial.push({ fecha: TODAY, texto: 'Recordatorio de pago enviado', detalle: 'Correo y WhatsApp (simulado)' });
      toast(`Recordatorio enviado a ${r.nombre} (simulado)`);
    }
    if (act === 'cancel') {
      if (!confirm(`¿Cancelar la inscripción de ${r.nombre}? Su cupo quedará libre.`)) return;
      r.estado = 'cancelado';
      r.historial.push({ fecha: TODAY, texto: 'Inscripción cancelada', detalle: 'Desde el backoffice' });
      toast(`Inscripción de ${r.nombre} cancelada`);
    }
    renderData(); syncSeatsInPreview();
    openDrawer(r.id, returnFocus);
  });

  /* ---------- Nueva inscripción (registro manual) ---------- */
  const ORIGENES = ['WhatsApp', 'Presencial', 'Llamada', 'Instagram', 'Recomendación', 'Show en vivo', 'Sitio web', 'Otro'];
  const seatsLeft = id => COURSES[id].cupos - active().filter(r => r.curso === id).length;
  const isoDay = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const digitsOf = s => s.replace(/\D/g, '');
  function formatPhone(raw) {
    let d = digitsOf(raw);
    if (d.length === 10 && d.startsWith('3')) d = `57${d}`;
    return d.length === 12 && d.startsWith('57') ? `+57 ${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8)}` : raw.trim();
  }
  const formDirty = () => { const f = $('#new-form'); return !!f && ['nombre', 'correo', 'telefono', 'notas'].some(n => f.elements[n].value.trim()); };

  function openNewForm(opener) {
    returnFocus = opener || document.activeElement;
    drawerFor = null;
    drawer.dataset.mode = 'new';
    const first = COURSE_IDS.find(id => seatsLeft(id) > 0) || COURSE_IDS[0];
    drawer.innerHTML = `
      <header class="drawer__head">
        <small>Registro manual</small>
        <h2 id="drawer-title">Nueva inscripción</h2>
        <button class="drawer__close" type="button" data-close aria-label="Cerrar formulario">&times;</button>
      </header>
      <form class="drawer__body new-form" id="new-form" novalidate>
        <section>
          <h3>Estudiante</h3>
          <div class="field"><label for="nf-nombre">Nombre completo <span class="req" aria-hidden="true">*</span></label>
            <input id="nf-nombre" name="nombre" autocomplete="off" required><p class="field__error" id="err-nombre" hidden></p></div>
          <div class="field-row">
            <div class="field"><label for="nf-telefono">Teléfono / WhatsApp</label>
              <input id="nf-telefono" name="telefono" type="tel" inputmode="tel" placeholder="300 123 4567" autocomplete="off"></div>
            <div class="field"><label for="nf-correo">Correo</label>
              <input id="nf-correo" name="correo" type="email" placeholder="nombre@correo.com" autocomplete="off"></div>
          </div>
          <p class="field__error" id="err-contacto" hidden></p>
          <p class="field__hint">Con al menos uno de los dos basta para contactarle.</p>
        </section>
        <section>
          <h3>Curso</h3>
          <div class="field"><label for="nf-curso">Curso <span class="req" aria-hidden="true">*</span></label>
            <select id="nf-curso" name="curso">${COURSE_IDS.map(id => {
              const left = seatsLeft(id);
              return `<option value="${id}" ${left <= 0 ? 'disabled' : ''} ${id === first ? 'selected' : ''}>${esc(COURSES[id].short)} · ${esc(COURSES[id].name)} — ${left > 0 ? `quedan ${left}` : 'sin cupos'}</option>`;
            }).join('')}</select></div>
          <div class="field-row">
            <div class="field"><label for="nf-fecha">Fecha de inscripción</label>
              <input id="nf-fecha" name="fecha" type="date" value="${isoDay(TODAY)}" max="${isoDay(TODAY)}"></div>
            <div class="field"><label for="nf-origen">Cómo nos conoció</label>
              <select id="nf-origen" name="origen">${ORIGENES.map(o => `<option>${o}</option>`).join('')}</select></div>
          </div>
        </section>
        <section>
          <h3>Pago</h3>
          <fieldset class="radios">
            <legend class="visually-hidden">Forma de pago</legend>
            <label><input type="radio" name="pago" value="total" checked> Pago total</label>
            <label><input type="radio" name="pago" value="cuotas"> Dos cuotas</label>
          </fieldset>
          <div class="field"><label for="nf-recibido">Pago recibido hoy</label>
            <select id="nf-recibido" name="recibido"></select></div>
          <p class="new-summary" id="nf-summary" aria-live="polite"></p>
        </section>
        <section>
          <div class="field"><label for="nf-notas">Notas internas</label>
            <textarea id="nf-notas" name="notas" rows="3" placeholder="Ej.: se inscribió en la función del sábado"></textarea></div>
        </section>
        <div class="dup-warning" id="nf-dup" hidden></div>
        <div class="actions">
          <button class="btn btn--orange" type="submit">Guardar inscripción</button>
          <button class="btn btn--ghost" type="button" data-close>Cancelar</button>
        </div>
      </form>`;
    updateNewForm();
    drawer.hidden = false; scrim.hidden = false;
    $('#nf-nombre').focus();
  }

  // Opciones de pago y resumen según curso y forma de pago
  function updateNewForm() {
    const f = $('#new-form'); if (!f) return;
    const id = f.elements.curso.value, c = COURSES[id];
    const cuotas = f.elements.pago.value === 'cuotas';
    const prev = f.elements.recibido.value;
    const opts = [['0', 'Ninguno: queda pendiente'], ...(cuotas ? [['half', `Primera cuota · ${money(c.price / 2)}`]] : []), ['full', `Valor completo · ${money(c.price)}`]];
    f.elements.recibido.innerHTML = opts.map(([v, l]) => `<option value="${v}" ${v === prev ? 'selected' : ''}>${l}</option>`).join('');
    const paid = { 0: 0, half: c.price / 2, full: c.price }[f.elements.recibido.value];
    const left = seatsLeft(id);
    $('#nf-summary').innerHTML = `<b>${money(c.price)}</b> · ${paid >= c.price ? 'queda pagado' : paid ? `saldo ${money(c.price - paid)}` : 'queda pendiente de pago'} · después de guardar quedarán <b>${left - 1}</b> ${left - 1 === 1 ? 'cupo' : 'cupos'}`;
    f.dataset.dupOk = '';
    $('#nf-dup').hidden = true;
  }

  function fieldError(id, msg) {
    const el = $(`#err-${id}`);
    el.textContent = msg || ''; el.hidden = !msg;
  }

  function submitNewForm(f) {
    const nombre = f.elements.nombre.value.trim().replace(/\s+/g, ' ');
    const correo = f.elements.correo.value.trim().toLowerCase();
    const telefono = f.elements.telefono.value.trim();
    const curso = f.elements.curso.value;
    let ok = true;
    fieldError('nombre', nombre.length < 3 ? 'Escribe el nombre completo.' : '');
    if (nombre.length < 3) ok = false;
    let contacto = '';
    if (!correo && !telefono) contacto = 'Agrega un teléfono o un correo.';
    else if (correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) contacto = 'El correo no parece válido.';
    else if (telefono && digitsOf(telefono).length < 7) contacto = 'El teléfono parece incompleto.';
    fieldError('contacto', contacto);
    if (contacto) ok = false;
    if (seatsLeft(curso) <= 0) { toast('Ese curso ya no tiene cupos'); ok = false; }
    if (!ok) { (f.querySelector('.field__error:not([hidden])')?.closest('section')?.querySelector('input') || f.elements.nombre).focus(); return; }

    // ¿Ya existe esta persona en el mismo curso?
    const tel = digitsOf(telefono).slice(-10);
    const dup = active().find(r => r.curso === curso && ((correo && r.correo === correo) || (tel.length >= 7 && digitsOf(r.telefono).slice(-10) === tel)));
    if (dup && f.dataset.dupOk !== '1') {
      const box = $('#nf-dup');
      box.innerHTML = `<b>Posible duplicado:</b> ${esc(dup.nombre)} ya está inscrito en ${esc(COURSES[curso].short)} con ese contacto (${dup.id}). <button type="button" class="link-btn" data-open="${dup.id}">Ver inscripción</button><br>Si es otra persona, pulsa “Guardar inscripción” de nuevo.`;
      box.hidden = false; f.dataset.dupOk = '1';
      box.scrollIntoView({ block: 'nearest' });
      return;
    }

    const price = COURSES[curso].price;
    const pago = f.elements.pago.value;
    const recibido = f.elements.recibido.value;
    const pagado = recibido === 'full' ? price : recibido === 'half' ? price / 2 : 0;
    const [y, m, d] = f.elements.fecha.value.split('-').map(Number);
    const fecha = f.elements.fecha.value ? new Date(y, m - 1, d, TODAY.getHours(), TODAY.getMinutes()) : new Date(TODAY);
    const historial = [{ fecha, texto: 'Inscripción registrada manualmente', detalle: `Backoffice · ${f.elements.origen.value} · ${pago === 'cuotas' ? 'dos cuotas' : 'pago total'}` }];
    if (pagado) historial.push({ fecha, texto: pagado === price ? 'Pago registrado' : 'Primera cuota registrada', detalle: money(pagado) });
    const rec = {
      id: `FV-${String(Math.max(...records.map(r => parseInt(r.id.slice(3), 10))) + 1).padStart(4, '0')}`,
      nombre, correo, telefono: telefono ? formatPhone(telefono) : '',
      curso, pago, pagado, fecha, historial,
      estado: pagado >= price ? 'pagado' : pagado ? 'parcial' : 'pendiente',
      notas: f.elements.notas.value.trim(), origen: f.elements.origen.value
    };
    records.push(rec);
    drawer.dataset.mode = '';
    renderData(); syncSeatsInPreview();
    toast(`Inscripción ${rec.id} de ${rec.nombre} guardada`);
    openDrawer(rec.id, returnFocus);
  }

  $('#btn-new').addEventListener('click', e => openNewForm(e.currentTarget));
  drawer.addEventListener('change', e => { if (e.target.closest('#new-form') && ['curso', 'pago', 'recibido'].includes(e.target.name)) updateNewForm(); });
  drawer.addEventListener('input', e => {
    if (!e.target.closest('#new-form')) return;
    if (e.target.name === 'nombre') fieldError('nombre', '');
    if (e.target.name === 'correo' || e.target.name === 'telefono') { fieldError('contacto', ''); $('#new-form').dataset.dupOk = ''; $('#nf-dup').hidden = true; }
  });
  drawer.addEventListener('submit', e => { if (e.target.id === 'new-form') { e.preventDefault(); submitNewForm(e.target); } });

  function renderData() { renderKpis(); renderOccupancy(); renderStatus(); renderWeeks(); renderRecent(); renderCourseFilter(); renderTable(); }

  /* =========================================================
     TEXTOS: se leen y escriben sobre el sitio de la vista previa
     ========================================================= */
  const course = id => [
    { sub: `${COURSES[id].short} · tarjeta y estrella de la galaxia` },
    { id: `${id}-title`, label: 'Nombre del curso', type: 'rich', sel: `#curso-${id} h3`, also: `.star[data-course="${id}"] .star__label b`, hint: 'Salto de línea = renglón nuevo en la tarjeta.' },
    { id: `${id}-desc`, label: 'Descripción', type: 'long', sel: `#curso-${id} .course__body > p` },
    { id: `${id}-f1`, label: 'Dato 1', type: 'fact', sel: `#curso-${id} .course__facts li:nth-child(1)` },
    { id: `${id}-f2`, label: 'Dato 2', type: 'fact', sel: `#curso-${id} .course__facts li:nth-child(2)` },
    { id: `${id}-f3`, label: 'Dato 3', type: 'fact', sel: `#curso-${id} .course__facts li:nth-child(3)` },
    { id: `${id}-price`, label: 'Precio', type: 'price', sel: `#curso-${id} .price` },
    { id: `${id}-seats`, label: 'Cupos totales', type: 'seats', course: id, sel: `#curso-${id} .seats` }
  ];
  const SECTIONS = [
    { group: 'Inicio' },
    { id: 'galaxia', name: 'Galaxia', desc: 'Primera pantalla del sitio.', fields: [
      { id: 'g-eyebrow', label: 'Antetítulo', type: 'text', sel: '.galaxy__intro .eyebrow' },
      { id: 'g-title', label: 'Título', type: 'rich', sel: '#galaxy-title', hint: 'Usa *asteriscos* para el texto en contorno y salto de línea para un renglón nuevo.' },
      { id: 'g-lead', label: 'Texto de introducción', type: 'long', sel: '.galaxy__lead' },
      { id: 'g-l1', label: 'Leyenda: curso', type: 'tail', sel: '.galaxy__legend li:nth-child(1)' },
      { id: 'g-l2', label: 'Leyenda: decorativa', type: 'tail', sel: '.galaxy__legend li:nth-child(2)' },
      { id: 'g-l3', label: 'Leyenda: ruta', type: 'tail', sel: '.galaxy__legend li:nth-child(3)' }
    ] },
    { id: 'nosotros', name: 'Quiénes somos', desc: 'Identidad de la compañía.', fields: [
      { id: 'a-title', label: 'Título', type: 'rich', sel: '#nosotros .h-xl', hint: 'Usa *asteriscos* para el texto en contorno.' },
      { id: 'a-lead', label: 'Texto destacado', type: 'long', sel: '#nosotros .lead' },
      { id: 'a-text', label: 'Texto', type: 'long', sel: '#nosotros .about__text > p:not(.lead)' },
      { sub: 'Cifras' },
      ...[1, 2, 3].flatMap(i => [
        { id: `a-n${i}`, label: `Cifra ${i}`, type: 'count', sel: `.stats > div:nth-child(${i}) strong` },
        { id: `a-t${i}`, label: `Texto de la cifra ${i}`, type: 'text', sel: `.stats > div:nth-child(${i}) span` }
      ]),
      { sub: 'Conceptos' },
      ...[1, 2, 3, 4].flatMap(i => [
        { id: `p-t${i}`, label: `Concepto ${i}`, type: 'text', sel: `.pillar:nth-child(${i}) h3` },
        { id: `p-d${i}`, label: `Descripción ${i}`, type: 'long', sel: `.pillar:nth-child(${i}) p` }
      ])
    ] },
    { group: 'Cursos' },
    { id: 'cursos', name: 'Encabezado', desc: 'Introducción de la sección de cursos.', fields: [
      { id: 'c-title', label: 'Título', type: 'text', sel: '#cursos .h-xl' },
      { id: 'c-text', label: 'Texto', type: 'long', sel: '#cursos .section-head__text' },
      { id: 'c-badge', label: 'Etiqueta del Nivel 1', type: 'text', sel: '#curso-n1 .badge', hint: 'Déjala vacía para ocultarla.' }
    ] },
    { id: 'n1', name: 'Nivel 1', desc: 'Lo que cambies aquí también se ve en la estrella y la ficha de la galaxia.', fields: course('n1') },
    { id: 'n2', name: 'Nivel 2', desc: 'Lo que cambies aquí también se ve en la estrella y la ficha de la galaxia.', fields: course('n2') },
    { id: 'n3', name: 'Nivel 3', desc: 'Lo que cambies aquí también se ve en la estrella y la ficha de la galaxia.', fields: course('n3') },
    { id: 'av', name: 'Avanzado', desc: 'Explorando el vacío: el curso fuera de la galaxia.', fields: course('av') },
    { group: 'Más secciones' },
    { id: 'ruta', name: 'Ruta', desc: 'Pasos del recorrido formativo.', fields: [
      { id: 'r-title', label: 'Título', type: 'rich', sel: '#ruta .h-xl' },
      ...[1, 2, 3, 4, 5].flatMap(i => [
        { id: `r-s${i}`, label: `Paso ${i}`, type: 'text', sel: `.route__line li:nth-child(${i}) b` },
        { id: `r-d${i}`, label: `Descripción del paso ${i}`, type: 'text', sel: `.route__line li:nth-child(${i}) p` }
      ]),
      { sub: 'Incluye' },
      ...[1, 2, 3, 4].flatMap(i => [
        { id: `r-i${i}`, label: `Beneficio ${i}`, type: 'text', sel: `.includes__item:nth-child(${i}) b` },
        { id: `r-j${i}`, label: `Detalle ${i}`, type: 'text', sel: `.includes__item:nth-child(${i}) span` }
      ])
    ] },
    { id: 'testimonios', name: 'Testimonios', desc: 'Frases de estudiantes.', fields: [1, 2, 3].flatMap(i => [
      { id: `t-q${i}`, label: `Testimonio ${i}`, type: 'long', sel: `.quotes .quote:nth-child(${i}) blockquote` },
      { id: `t-a${i}`, label: `Autor ${i}`, type: 'text', sel: `.quotes .quote:nth-child(${i}) figcaption` }
    ]) },
    { id: 'preguntas', name: 'Preguntas', desc: 'Preguntas frecuentes antes de inscribirse.', fields: [
      { id: 'f-title', label: 'Título', type: 'rich', sel: '#preguntas .h-xl' },
      ...[1, 2, 3, 4, 5].flatMap(i => [
        { id: `f-q${i}`, label: `Pregunta ${i}`, type: 'text', sel: `.faq__list details:nth-child(${i}) summary` },
        { id: `f-a${i}`, label: `Respuesta ${i}`, type: 'long', sel: `.faq__list details:nth-child(${i}) p` }
      ])
    ] },
    { id: 'contacto', name: 'Contacto', desc: 'Datos de contacto y llamado final.', fields: [
      { id: 'k-title', label: 'Título', type: 'rich', sel: '#contacto .h-xl' },
      { id: 'k-text', label: 'Texto', type: 'long', sel: '.contact__side > p' },
      { id: 'k-mail', label: 'Correo', type: 'link', kind: 'mail', sel: '.contact__list li:nth-child(1) a' },
      { id: 'k-wa', label: 'WhatsApp', type: 'link', kind: 'wa', sel: '.contact__list li:nth-child(2) a' },
      { id: 'k-ig', label: 'Instagram', type: 'link', kind: 'ig', sel: '.contact__list li:nth-child(3) a' }
    ] }
  ];
  const FIELDS = SECTIONS.flatMap(s => (s.fields || []).filter(f => f.id).map(f => Object.assign(f, { section: s.id })));

  const frame = $('#site');
  let doc = null;
  const orig = {}, cur = {};
  let currentSection = 'galaxia';

  const els = f => (doc ? [...doc.querySelectorAll(f.sel), ...(f.also ? doc.querySelectorAll(f.also) : [])] : []);

  function readField(f) {
    const el = doc && doc.querySelector(f.sel);
    if (!el) return '';
    switch (f.type) {
      case 'rich': return [...el.childNodes].map(n => n.nodeName === 'BR' ? '\n' : n.nodeType === 1 && n.classList.contains('outline') ? `*${n.textContent}*` : n.textContent).join('').replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').trim();
      case 'fact': return el.textContent.replace(el.querySelector('b').textContent, '').trim();
      case 'price': return el.firstChild.textContent.trim();
      case 'count': return el.dataset.count;
      case 'seats': return (el.textContent.match(/de (\d+)/) || [])[1] || String(COURSES[f.course].cupos);
      default: return el.textContent.replace(/\s+/g, ' ').trim();
    }
  }

  function writeField(f, v) {
    els(f).forEach((el, i) => {
      switch (f.type) {
        case 'rich':
          // la etiqueta de la estrella va en una sola línea y sin contorno
          if (i > 0 && f.also) { el.textContent = v.replace(/\*/g, '').replace(/\n/g, ' '); break; }
          el.innerHTML = esc(v).replace(/\*(.+?)\*/g, '<span class="outline">$1</span>').replace(/\n/g, '<br>');
          break;
        case 'fact': { const b = el.querySelector('b'); el.replaceChildren(b, ` ${v}`); break; }
        case 'tail': { const icon = el.firstElementChild; el.replaceChildren(...(icon ? [icon] : []), v); break; }
        case 'price': el.firstChild.textContent = `${v.trim()} `; break;
        case 'count': el.dataset.count = v; el.textContent = Number(v || 0).toLocaleString('es-CO'); break;
        case 'seats': COURSES[f.course].cupos = Math.max(1, parseInt(v, 10) || 1); syncSeatsInPreview(); renderKpis(); renderOccupancy(); break;
        case 'link':
          el.textContent = v;
          el.href = f.kind === 'mail' ? `mailto:${v.trim()}` : f.kind === 'wa' ? `https://wa.me/${v.replace(/\D/g, '')}` : `https://instagram.com/${v.replace(/^@/, '').trim()}`;
          break;
        default:
          if (f.id === 'c-badge') el.hidden = !v.trim();
          el.textContent = v;
      }
    });
  }

  // Los cupos del sitio se calculan desde las inscripciones activas
  function syncSeatsInPreview() {
    if (!doc) return;
    COURSE_IDS.forEach(id => {
      const box = doc.querySelector(`#curso-${id} .seats`); if (!box) return;
      const n = active().filter(r => r.curso === id).length, c = COURSES[id].cupos;
      box.querySelector('span').style.setProperty('--fill', `${Math.min(100, n / c * 100)}%`);
      box.querySelector('small').textContent = `Quedan ${Math.max(0, c - n)} cupos de ${c}`;
    });
  }

  function flash(f) {
    const el = doc && doc.querySelector(f.sel); if (!el) return;
    const win = frame.contentWindow;
    const r = el.getBoundingClientRect();
    win.scrollTo({ top: r.top + win.scrollY - win.innerHeight / 2 + r.height / 2, behavior: 'smooth' });
    els(f).forEach(e => { e.classList.remove('bo-flash'); void e.offsetWidth; e.classList.add('bo-flash'); });
  }

  function renderSections() {
    $('#sections').innerHTML = SECTIONS.map(s => s.group
      ? `<p class="editor__group">${s.group}</p>`
      : `<button type="button" data-section="${s.id}" class="${s.id === currentSection ? 'is-active' : ''}" aria-current="${s.id === currentSection}">${s.name}${FIELDS.some(f => f.section === s.id && cur[f.id] !== orig[f.id]) ? '<span class="dirty-dot" aria-label="con cambios"></span>' : ''}</button>`).join('');
  }
  $('#sections').addEventListener('click', e => {
    const b = e.target.closest('[data-section]'); if (!b) return;
    currentSection = b.dataset.section; renderSections(); renderFields();
    const first = FIELDS.find(f => f.section === currentSection); if (first) flash(first);
  });

  function renderFields() {
    const s = SECTIONS.find(x => x.id === currentSection);
    const box = $('#fields');
    if (!doc) {
      box.innerHTML = `<h2>${esc(s.name)}</h2><p>Esperando la vista previa del sitio…</p>`;
      return;
    }
    box.innerHTML = `<h2>${esc(s.name)}</h2><p>${esc(s.desc)}</p>` + s.fields.map(f => {
      if (f.sub) return `<p class="field__sub">${esc(f.sub)}</p>`;
      const v = cur[f.id] ?? '';
      const dirty = v !== orig[f.id];
      const multi = f.type === 'rich' || f.type === 'long';
      const input = multi
        ? `<textarea id="f-${f.id}" data-field="${f.id}" rows="${f.type === 'rich' ? 3 : 4}">${esc(v)}</textarea>`
        : `<input id="f-${f.id}" data-field="${f.id}" value="${esc(v)}" ${f.type === 'count' || f.type === 'seats' ? 'type="number" min="1" inputmode="numeric"' : 'type="text"'}>`;
      const calc = f.type === 'seats' ? (() => { const n = active().filter(r => r.curso === f.course).length; return `<p class="field__calc">Inscritos activos: <b>${n}</b>. El sitio muestra “Quedan ${Math.max(0, COURSES[f.course].cupos - n)} cupos” calculado desde las inscripciones.</p>`; })() : '';
      return `<div class="field ${dirty ? 'is-dirty' : ''}"><label for="f-${f.id}">${esc(f.label)}${dirty ? '<em>modificado</em>' : ''}</label>${input}${f.hint ? `<p class="field__hint">${esc(f.hint)}</p>` : ''}${calc}</div>`;
    }).join('');
  }
  $('#fields').addEventListener('input', e => {
    const f = FIELDS.find(x => x.id === e.target.dataset.field); if (!f) return;
    cur[f.id] = e.target.value;
    writeField(f, e.target.value);
    const wrap = e.target.closest('.field');
    const dirty = cur[f.id] !== orig[f.id];
    wrap.classList.toggle('is-dirty', dirty);
    const lab = $('label', wrap), em = $('em', lab);
    if (dirty && !em) lab.insertAdjacentHTML('beforeend', '<em>modificado</em>');
    if (!dirty && em) em.remove();
    if (f.type === 'seats') { const calc = $('.field__calc', wrap); const n = active().filter(r => r.curso === f.course).length; calc.innerHTML = `Inscritos activos: <b>${n}</b>. El sitio muestra “Quedan ${Math.max(0, COURSES[f.course].cupos - n)} cupos” calculado desde las inscripciones.`; }
    renderSections(); updatePublish();
  });
  $('#fields').addEventListener('focusin', e => { const f = FIELDS.find(x => x.id === e.target.dataset.field); if (f) flash(f); });

  /* ---------- Vista previa ---------- */
  let device = 'desktop';
  function layoutPreview() {
    const stage = $('#preview-stage');
    const W = device === 'desktop' ? 1280 : 390;
    const sw = stage.clientWidth, sh = stage.clientHeight;
    if (!sw) return;
    const scale = Math.min(1, sw / W);
    Object.assign(frame.style, {
      width: `${W}px`, height: `${sh / scale}px`, transform: `scale(${scale})`,
      left: `${Math.max(0, (sw - W * scale) / 2)}px`
    });
  }
  new ResizeObserver(layoutPreview).observe($('#preview-stage'));
  $('.preview__bar .seg').addEventListener('click', e => {
    const b = e.target.closest('[data-device]'); if (!b) return;
    device = b.dataset.device;
    $$('.preview__bar .seg button').forEach(x => x.classList.toggle('is-active', x === b));
    layoutPreview();
  });

  function initFrame() {
    try { if (doc && doc === frame.contentDocument) return; } catch { /* sigue abajo */ }
    try {
      doc = frame.contentDocument;
      if (!doc || !doc.querySelector('#galaxy-title')) throw new Error('sin acceso');
    } catch {
      doc = null;
      $('#preview-note').hidden = false;
      $('#fields').innerHTML = '<h2>Vista previa no disponible</h2><p>Abre el backoffice desde un servidor para editar los textos sobre el sitio real.</p>';
      return;
    }
    const st = doc.createElement('style');
    st.textContent = '.bo-flash{outline:3px solid #ff751f !important;outline-offset:4px;animation:bo-flash 1.6s forwards}@keyframes bo-flash{80%{outline-color:#ff751f}100%{outline-color:transparent}}';
    doc.head.append(st);
    const imgStyle = doc.createElement('style'); imgStyle.id = 'bo-images'; doc.head.append(imgStyle);
    FIELDS.forEach(f => {
      const v = readField(f);
      if (!(f.id in orig)) orig[f.id] = v;
      if (f.id in cur && cur[f.id] !== v) writeField(f, cur[f.id]); else cur[f.id] = v;
    });
    syncSeatsInPreview();
    applyImages();
    renderSections(); renderFields(); layoutPreview();
  }
  frame.addEventListener('load', initFrame);
  // por si el sitio terminó de cargar antes que este script
  try { if (frame.contentDocument && frame.contentDocument.readyState === 'complete' && frame.contentDocument.querySelector('#galaxy-title')) initFrame(); } catch { /* sin acceso: lo resuelve el evento load */ }

  /* =========================================================
     IMÁGENES
     ========================================================= */
  const IMG = '../assets/img/';
  const ASSETS = [
    { file: 'textura.png', title: 'Textura de la galaxia', uses: ['Galaxia · fondo'], decorative: true, dark: true, target: '.galaxy', css: u => `.galaxy__texture{background-image:url("${u}") !important}` },
    { file: 'rasgado-blanco.png', title: 'Papel rasgado blanco', uses: ['Etiquetas de la galaxia', 'Fichas de curso'], decorative: true, dark: true, target: '.star[data-course="n1"]', css: u => `.star__label:not(.star__label--teal),.star-card:not(.star-card--void) .star-card__head{background-image:url("${u}") !important}` },
    { file: 'rasgado-turquesa.png', title: 'Papel rasgado turquesa', uses: ['Estrella Avanzado', 'Tarjeta Avanzado'], decorative: true, dark: true, target: '.star[data-course="av"]', css: u => `.star__label--teal,.star-card--void .star-card__head,.course--void .course__level{background-image:url("${u}") !important}` },
    { file: 'borde-rasgado.png', title: 'Borde rasgado', uses: ['Cierre de la galaxia'], decorative: true, dark: true, target: '.torn-edge', css: u => `.torn-edge{-webkit-mask-image:url("${u}") !important;mask-image:url("${u}") !important}` },
    { file: 'historias-verde.png', title: 'Afiche Historias Impro-planetarias', uses: [], alt: 'Afiche de Historias Impro-Planetarias: actor con gabardina y micrófono' },
    { file: 'historias-ocre.png', title: 'Afiche Historias (grupo)', uses: [], alt: 'Afiche de Historias Impro-Planetarias con el elenco' },
    { file: 'elenco-naranja.png', title: 'Elenco sobre naranja', uses: [], alt: 'El elenco de Falso Vacío en escena sobre fondo naranja' },
    { file: 'valentina.png', title: 'Valentina Villalobos', uses: [], alt: 'Retrato de Valentina Villalobos dividido entre ocre y negro' },
    { file: 'agentes-bn.png', title: 'Agentes en blanco y negro', uses: [], alt: 'Dos actores en blanco y negro con gafas oscuras' },
    { file: 'turquesa-pixel.png', title: 'Actor con bloques turquesa', uses: [], alt: 'Actor con gorro y micrófono, interrumpido por bloques turquesa' }
  ].map(a => ({ ...a, src: IMG + a.file, alt: a.alt || '', origAlt: a.alt || '', origDecorative: !!a.decorative, decorative: !!a.decorative, replaced: null, replacedName: '', committed: null }));

  const assetDirty = a => a.replaced !== a.committed || a.alt !== a.origAlt || a.decorative !== a.origDecorative;

  function applyImages() {
    const st = doc && doc.getElementById('bo-images'); if (!st) return;
    st.textContent = ASSETS.filter(a => a.replaced && a.css).map(a => a.css(a.replaced)).join('\n');
  }

  function renderMedia() {
    $('#media').innerHTML = ASSETS.map((a, i) => `
      <article class="asset ${assetDirty(a) ? 'is-dirty' : ''}" data-asset="${i}">
        <div class="asset__thumb ${a.dark ? 'asset__thumb--dark' : ''}"><img src="${esc(a.replaced || a.src)}" alt="" data-dims="${i}"></div>
        <div class="asset__body">
          <p class="asset__name">${esc(a.title)}</p>
          <p class="asset__meta"><span data-meta="${i}">${esc(a.file)}</span>${a.replaced ? ` · <b>nueva: ${esc(a.replacedName)}</b>` : ''}</p>
          <div class="uses">${a.uses.length ? a.uses.map(u => `<span>${esc(u)}</span>`).join('') : '<span class="unused">Sin uso en el sitio</span>'}</div>
          <label class="asset__check"><input type="checkbox" data-deco="${i}" ${a.decorative ? 'checked' : ''}> Decorativa (sin texto alternativo)</label>
          <label class="asset__alt">Texto alternativo
            <input type="text" data-alt="${i}" value="${esc(a.alt)}" ${a.decorative ? 'disabled placeholder="No necesita"' : 'placeholder="Describe la imagen"'}></label>
          <div class="asset__actions">
            <label class="btn btn--sm">Reemplazar<input type="file" accept="image/*" data-file="${i}" hidden></label>
            ${a.replaced ? `<button class="btn btn--ghost btn--sm" type="button" data-restore="${i}">Restaurar</button>` : ''}
            ${a.target ? `<button class="btn btn--ghost btn--sm" type="button" data-view-in="${i}">Ver en sitio</button>` : ''}
          </div>
        </div>
      </article>`).join('') + `
      <label class="asset asset--upload">
        <span class="plus" aria-hidden="true">+</span><b>Subir imagen</b><span>PNG o JPG. Quedará en la biblioteca para usarla en el sitio.</span>
        <input type="file" accept="image/*" id="upload" hidden>
      </label>`;
    $$('[data-dims]').forEach(img => {
      const show = () => { const m = $(`[data-meta="${img.dataset.dims}"]`); if (m && img.naturalWidth) m.textContent = `${ASSETS[img.dataset.dims].file} · ${img.naturalWidth}×${img.naturalHeight}px`; };
      img.complete ? show() : img.addEventListener('load', show, { once: true });
    });
  }
  $('#media').addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.file !== undefined && t.files[0]) {
      const a = ASSETS[t.dataset.file];
      a.replaced = URL.createObjectURL(t.files[0]); a.replacedName = t.files[0].name;
      applyImages(); renderMedia(); updatePublish();
      toast(a.css ? 'Imagen reemplazada en la vista previa' : 'Imagen reemplazada');
    }
    if (t.dataset.deco !== undefined) { const a = ASSETS[t.dataset.deco]; a.decorative = t.checked; renderMedia(); updatePublish(); }
    if (t.id === 'upload' && t.files[0]) {
      const f = t.files[0];
      ASSETS.push({ file: f.name, title: f.name.replace(/\.[^.]+$/, ''), uses: [], src: URL.createObjectURL(f), alt: '', origAlt: null, decorative: false, origDecorative: false, replaced: null, committed: null, replacedName: '' });
      renderMedia(); updatePublish(); toast(`“${f.name}” subida a la biblioteca`);
    }
  });
  $('#media').addEventListener('input', e => {
    if (e.target.dataset.alt === undefined) return;
    const a = ASSETS[e.target.dataset.alt]; a.alt = e.target.value;
    e.target.closest('.asset').classList.toggle('is-dirty', assetDirty(a)); updatePublish();
  });
  $('#media').addEventListener('click', e => {
    const r = e.target.closest('[data-restore]');
    if (r) { const a = ASSETS[r.dataset.restore]; a.replaced = a.committed; a.replacedName = ''; applyImages(); renderMedia(); updatePublish(); }
    const v = e.target.closest('[data-view-in]');
    if (v) {
      location.hash = 'contenido';
      const a = ASSETS[v.dataset.viewIn];
      setTimeout(() => flash({ sel: a.target }), 350);
    }
  });

  /* =========================================================
     PUBLICAR / DESCARTAR
     ========================================================= */
  function changes() {
    return FIELDS.filter(f => f.id in orig && cur[f.id] !== orig[f.id]).length + ASSETS.filter(assetDirty).length;
  }
  function updatePublish() {
    const n = changes();
    $('#publish-bar').hidden = n === 0;
    $('#publish-count').textContent = `${n} ${n === 1 ? 'cambio' : 'cambios'} sin publicar`;
  }
  $('#btn-publish').addEventListener('click', () => {
    const n = changes();
    FIELDS.forEach(f => { orig[f.id] = cur[f.id]; });
    ASSETS.forEach(a => { a.committed = a.replaced; a.origAlt = a.alt; a.origDecorative = a.decorative; });
    renderSections(); renderFields(); renderMedia(); updatePublish();
    toast(`${n} ${n === 1 ? 'cambio publicado' : 'cambios publicados'} (simulado: en el producto real se guardarían en el servidor)`);
  });
  $('#btn-discard').addEventListener('click', () => {
    if (!confirm('¿Descartar todos los cambios sin publicar?')) return;
    FIELDS.forEach(f => { if (f.id in orig && cur[f.id] !== orig[f.id]) { cur[f.id] = orig[f.id]; writeField(f, orig[f.id]); } });
    ASSETS.forEach(a => { a.replaced = a.committed; a.alt = a.origAlt ?? ''; a.decorative = a.origDecorative; });
    applyImages(); renderSections(); renderFields(); renderMedia(); updatePublish();
    toast('Cambios descartados');
  });
  addEventListener('beforeunload', e => { if (changes()) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- Inicio ---------- */
  renderData();
  renderSections(); renderFields(); renderMedia();
  route();
})();
