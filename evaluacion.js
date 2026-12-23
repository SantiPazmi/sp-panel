/* Evaluación formativa por asignatura y por nota: autoevaluación y coevaluación (las hacen los estudiantes desde su app,
   lado que arman los canales de cada materia) y heteroevaluación (la haces tú aquí). Rúbricas: datos/rubricas.js.
   ESTADO: solo modo EJEMPLO. Estudiantes inventados; la auto y la coevaluación de ejemplo se generan aquí, y tus
   heteroevaluaciones se guardan solo en este equipo (localStorage). El esquema para Supabase está en supabase/esquema.sql. */
(function () {
  const R = window.RUBRICAS, A = window.ASIGNATURAS;
  const TIPO = { auto: 'Autoevaluación', co: 'Coevaluación', hetero: 'Heteroevaluación' };
  const secciones = (aid, t, nota) => { const x = R.asignaturas[aid]; return (t === 'co' && x.co_por_nota && x.co_por_nota[nota]) || x[t]; };
  const items = (aid, t, nota) => secciones(aid, t, nota).flatMap(s => s.items);
  const maximo = (aid, t, nota) => items(aid, t, nota).length * 3;
  const formativa = (aid, nota) => !(R.asignaturas[aid].solo_sumativa || []).includes(nota);   // false: nota solo sumativa, sin evaluación formativa

  /* ---- datos de ejemplo (deterministas, ningún nombre real) ---- */
  function azar(semilla) { let x = semilla % 2147483647 || 1; return () => (x = x * 48271 % 2147483647) / 2147483647; }
  const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7) >>> 0;
  const estudiantes = aid => Array.from({ length: 8 }, (_, i) => ({ id: aid.slice(0, 3) + '-' + String(i + 1).padStart(2, '0'), nombre: 'ESTUDIANTE DE EJEMPLO ' + String(i + 1).padStart(2, '0') }));
  function ejemplo(aid, nota, est, tipo) {   // auto y co de ejemplo; algunas faltan a propósito
    const r = azar(hash(aid + nota + est.id + tipo)), n = +est.id.slice(-2);
    if (!formativa(aid, nota)) return [];
    if (tipo === 'auto' && n % 4 === 0) return [];
    if (tipo === 'co' && n % 3 === 0) return [];
    const veces = tipo === 'co' ? 1 + (n % 2) : 1;
    return Array.from({ length: veces }, (_, k) => ({ evaluador: tipo === 'auto' ? est.nombre : 'ESTUDIANTE DE EJEMPLO ' + String((n + k) % 8 + 1).padStart(2, '0'),
      respuestas: items(aid, tipo, nota).map(() => Math.min(3, Math.floor(1.2 + r() * 2.4))), fecha: '2026-12-1' + (k + 1) }));
  }
  const LL = 'rd-hetero';
  const guardadas = () => JSON.parse(localStorage.getItem(LL) || '{}');
  const clave = (aid, nota, id) => [aid, nota, id].join('|');
  const hetero = (aid, nota, id) => guardadas()[clave(aid, nota, id)] || null;
  function guardaHetero(aid, nota, id, d) { const g = guardadas(); g[clave(aid, nota, id)] = d; localStorage.setItem(LL, JSON.stringify(g)); }

  function resultado(aid, nota, est) {
    const au = ejemplo(aid, nota, est, 'auto')[0], cos = ejemplo(aid, nota, est, 'co'), he = hetero(aid, nota, est.id);
    const suma = x => x.respuestas.reduce((a, b) => a + (b ?? 0), 0);
    const p = { auto: au ? suma(au) : null, co: cos.length ? cos.map(suma).reduce((a, b) => a + b, 0) / cos.length : null, hetero: he ? suma(he) : null };
    const fo = formativa(aid, nota);
    const completo = fo ? p.auto !== null && p.co !== null && p.hetero !== null : p.hetero !== null;
    const nf = t => p[t] === null ? null : p[t] * (fo ? R.pesos[t] : t === 'hetero' ? 1 : 0) * 10 / maximo(aid, t, nota);
    const nota10 = completo ? (fo ? nf('hetero') + nf('auto') + nf('co') : nf('hetero')) : null;
    return { au, cos, he, p, nf, completo, nota10, fo };
  }
  const f2 = x => x === null || x === undefined ? '—' : (Math.round(x * 100) / 100).toFixed(2);
  const nivel = v => (R.escala.find(e => e[0] === v) || [v, ''])[1];

  /* ---- vistas ---- */
  function vista(p, qs) {
    const U = window.RD, esc = U.esc;
    const aid = p[0], a = aid && U.porId(aid), nota = p[1] ? decodeURIComponent(p[1]) : '', estId = p[2] ? decodeURIComponent(p[2]) : '';
    const aviso = '<p class="ejemplo">EJEMPLO · estudiantes inventados. Tus heteroevaluaciones de ejemplo se guardan solo en este equipo.</p>';
    if (!a || !a.parciales.some(x => x.nombre === nota)) {
      return `<h1>Evaluación formativa</h1><p class="note">Auto, co y heteroevaluación por nota, con las rúbricas de cada asignatura (escala 0–3; nota sobre 10 = 60 % hetero, 20 % auto, 20 % co).</p>${aviso}
        <div class="asigs">${A.map(x => `<div class="asig" style="--c:${x.color}"><div class="cuerpo"><p class="k">${esc(x.programa)}</p><h2>${esc(x.nombre)}</h2>
        <div class="filtros">${x.parciales.map(pp => `<a class="btn" href="#/eval/${x.id}/${encodeURIComponent(pp.nombre)}">${esc(pp.nombre)} · rutas ${pp.desde}–${pp.hasta}${formativa(x.id, pp.nombre) ? '' : ' · solo sumativa'}</a>`).join('')}</div></div></div>`).join('')}</div>`;
    }
    document.documentElement.style.setProperty('--c', a.color);
    const ests = estudiantes(aid), migas = `<p class="migas no-print"><a href="#/eval">Evaluación</a> · <a href="#/a/${aid}">${esc(a.nombre)}</a></p>`;
    if (!formativa(aid, nota)) return migas + `<div class="cab"><p class="k">${esc(a.nombre)} · ${esc(nota)}</p><h1>${esc(nota)}: solo evaluación sumativa</h1></div>
      <p class="note">La ${esc(nota)} no lleva autoevaluación, coevaluación ni heteroevaluación formativa. La auto y la coevaluación se hacen solo en la Nota 1 y la Nota 2.</p>`;
    const trabajo = (R.asignaturas[aid].trabajo_por_nota || {})[nota];
    const est = ests.find(e => e.id === estId);
    if (est) return migas + formulario(a, nota, est, aviso);
    const rs = ests.map(e => [e, resultado(aid, nota, e)]);
    const ok = (v, extra = '') => v ? `<span class="chip dada" style="color:var(--ok)">✓ ${extra}</span>` : '<span class="chip pend">falta</span>';
    const filasRep = rs.map(([e, r]) => [e.nombre, f2(r.p.auto), f2(r.nf('auto')), r.cos.length ? f2(r.p.co) + ` (${r.cos.length})` : '—', f2(r.nf('co')), f2(r.p.hetero), f2(r.nf('hetero')), r.completo ? f2(r.nota10) : 'incompleta']);
    return migas + `<div class="cab no-print"><p class="k">${esc(a.nombre)} · ${esc(nota)}</p><h1>Evaluación formativa · ${esc(nota)}</h1></div>${aviso}
      ${trabajo ? `<p class="note">Coevaluación de: <b>${esc(trabajo)}</b>. Criterios: 6 generales y 6 específicos de esta nota (máximo ${maximo(aid, 'co', nota)}).</p>` : ''}
      <p class="note no-print">${rs.filter(x => x[1].completo).length} de ${rs.length} con las tres evaluaciones. Toca un estudiante para hacer o revisar su heteroevaluación.</p>
      <div class="rutas no-print">${rs.map(([e, r]) => `<a class="ruta" href="#/eval/${aid}/${encodeURIComponent(nota)}/${encodeURIComponent(e.id)}"><span class="n" style="font-size:18px">${esc(e.id.slice(-2))}</span>
        <span><span class="t">${esc(e.nombre)}</span><span class="f">Nota formativa: ${r.completo ? '<b>' + f2(r.nota10) + ' / 10</b>' : 'falta completar'}</span></span>
        <span class="chips">${ok(r.au, 'auto')}${ok(r.cos.length, 'co' + (r.cos.length > 1 ? ' ×' + r.cos.length : ''))}${r.he ? ok(1, 'hetero') : '<span class="chip sigue">heteroevaluar</span>'}</span></a>`).join('')}</div>
      <p class="filtros no-print" style="margin-top:20px"><button class="btn pri" style="--c:var(--ok)" data-eval="xlsx">Descargar reporte final en Excel</button><button class="btn" data-eval="pdf">Descargar PDF</button></p>
      ${U.papel('Reporte final de evaluación formativa', `${a.nombre} · ${nota} (rutas ${a.parciales.find(x => x.nombre === nota).desde}–${a.parciales.find(x => x.nombre === nota).hasta})`,
        U.tabla(['Estudiante', 'Auto (máx. ' + maximo(aid, 'auto', nota) + ')', 'Auto 20 %', 'Co promedio (n)', 'Co 20 %', 'Hetero (máx. ' + maximo(aid, 'hetero', nota) + ')', 'Hetero 60 %', 'Nota / 10'], filasRep))}`;
  }

  function formulario(a, nota, est, aviso) {
    const U = window.RD, esc = U.esc, aid = a.id, r = resultado(aid, nota, est), he = r.he || { respuestas: [], obs: '' };
    let k = 0;
    const secciones = R.asignaturas[aid].hetero.map(s => `<fieldset class="sec" style="border:0;padding:18px 0 0;margin:0"><legend class="sh" style="padding:0">${esc(s.seccion)}</legend>
      ${s.items.map(t => { const i = k++; return `<div class="ruta" style="grid-template-columns:34px minmax(0,1fr);cursor:default"><span class="n" style="font-size:18px">${i + 1}</span><div><p style="margin:0 0 6px">${esc(t)}</p>
        <div class="filtros" role="radiogroup" aria-label="Nivel del aspecto ${i + 1}">${R.escala.map(([v, d]) => `<label class="btn" style="font-weight:600;gap:6px"><input type="radio" name="h${i}" value="${v}"${he.respuestas[i] === v ? ' checked' : ''} required> ${v} · ${esc(d)}</label>`).join('')}</div></div></div>`; }).join('')}</fieldset>`).join('');
    const verRespuestas = (tipo, lista) => lista.length ? lista.map(x => `<details><summary>${esc(TIPO[tipo])} · ${esc(x.evaluador)} · ${x.respuestas.reduce((p, q) => p + q, 0)} de ${maximo(aid, tipo, nota)}</summary><ol>${items(aid, tipo, nota).map((t, i) => `<li>${esc(t)} → <b>${x.respuestas[i]}</b> (${esc(nivel(x.respuestas[i]))})</li>`).join('')}</ol></details>`).join('') : `<p class="note">${esc(TIPO[tipo])}: todavía no la hace.</p>`;
    return `<div class="cab no-print"><p class="k">${esc(a.nombre)} · ${esc(nota)}</p><h1>${esc(est.nombre)}</h1></div>${aviso}
      <div class="resumen no-print"><div><b>Autoevaluación</b><span class="grande">${r.au ? f2(r.nf('auto')) : '—'}</span><span class="note">${r.au ? 'hecha' : 'falta'}</span></div>
      <div><b>Coevaluación</b><span class="grande">${r.cos.length ? f2(r.nf('co')) : '—'}</span><span class="note">${r.cos.length ? r.cos.length + ' compañero(s)' : 'falta'}</span></div>
      <div><b>Nota formativa</b><span class="grande">${r.completo ? f2(r.nota10) + ' / 10' : '—'}</span><span class="note">${r.completo ? 'las tres completas' : 'se calcula con las tres'}</span></div></div>
      <form id="hetero" class="no-print" data-aid="${aid}" data-nota="${esc(nota)}" data-est="${esc(est.id)}"><h2>Heteroevaluación</h2><p class="note">Marca el nivel de cada aspecto (3 competencia adquirida · 2 en proceso avanzado · 1 en proceso inicial · 0 no adquirida).</p>
        ${secciones}<div class="sec"><label style="display:grid;gap:6px;font-weight:700">Observaciones<textarea name="obs" rows="3" style="background:var(--soft);border:2px solid var(--mut);padding:10px">${esc(he.obs || '')}</textarea></label>
        <p class="filtros" style="margin-top:12px"><button class="btn pri" type="submit">Guardar heteroevaluación</button>${r.he ? '<span class="note">Guardada el ' + esc(U.largo(r.he.fecha)) + '</span>' : ''}</p></div></form>
      <div class="sec no-print"><h3 class="sh">Lo que respondieron</h3>${verRespuestas('auto', r.au ? [r.au] : [])}${verRespuestas('co', r.cos)}</div>
      <p class="filtros no-print" style="margin-top:20px"><button class="btn" data-eval="pdf">Descargar reporte del estudiante (PDF)</button></p>
      ${U.papel('Reporte de evaluación formativa', `${a.nombre} · ${nota} · ${est.nombre}`,
        U.tabla(['Evaluación', 'Puntaje', 'Máximo', 'Peso', 'Aporte a la nota'], [
          ['Autoevaluación', r.au ? r.p.auto : '—', maximo(aid, 'auto', nota), '20 %', f2(r.nf('auto'))],
          ['Coevaluación' + (r.cos.length > 1 ? ` (promedio de ${r.cos.length})` : ''), r.cos.length ? f2(r.p.co) : '—', maximo(aid, 'co', nota), '20 %', f2(r.nf('co'))],
          ['Heteroevaluación', r.he ? r.p.hetero : '—', maximo(aid, 'hetero', nota), '60 %', f2(r.nf('hetero'))],
          ['Nota formativa', '', '', '100 %', r.completo ? f2(r.nota10) + ' / 10' : 'incompleta']], true) +
        (r.he && r.he.obs ? `<h3 style="margin:14px 0 4px">Observaciones del docente</h3><p>${esc(r.he.obs)}</p>` : ''))}`;
  }

  document.addEventListener('submit', ev => {
    const f = ev.target; if (f.id !== 'hetero') return; ev.preventDefault();
    const n = items(f.dataset.aid, 'hetero', f.dataset.nota).length, resp = [];
    for (let i = 0; i < n; i++) { const x = f.querySelector(`input[name="h${i}"]:checked`); if (!x) { window.RD.toast('Falta el aspecto ' + (i + 1)); return; } resp.push(+x.value); }
    guardaHetero(f.dataset.aid, f.dataset.nota, f.dataset.est, { respuestas: resp, obs: f.querySelector('[name=obs]').value.trim().slice(0, 1000), fecha: window.RD.HOY, evaluador: 'Docente' });
    window.RD.toast('Heteroevaluación guardada'); window.RD.pinta();
  });
  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-eval]'); if (!b) return;
    if (b.dataset.eval === 'pdf') return window.print();
    const p = location.hash.replace(/^#\/?/, '').split('/'), aid = p[1], nota = decodeURIComponent(p[2]), a = window.RD.porId(aid);
    const filas = estudiantes(aid).map(e => { const r = resultado(aid, nota, e); return [e.nombre, r.au ? r.p.auto : '', r.au ? +f2(r.nf('auto')) : '', r.cos.length, r.cos.length ? +f2(r.p.co) : '', r.cos.length ? +f2(r.nf('co')) : '', r.he ? r.p.hetero : '', r.he ? +f2(r.nf('hetero')) : '', r.completo ? +f2(r.nota10) : 'incompleta']; });
    window.RD.excel({ nombre: `Evaluacion formativa ${a.nombre} ${nota} ${window.RD.HOY}`, titulo: 'Reporte final de evaluación formativa', subtitulo: `${a.nombre} · ${nota} · generado el ${window.RD.largo(window.RD.HOY)} · EJEMPLO: estudiantes inventados`,
      hojas: [{ nombre: nota, columnas: ['Estudiante', 'Auto (máx. ' + maximo(aid, 'auto', nota) + ')', 'Auto 20 %', 'Coevaluaciones', 'Co promedio (máx. ' + maximo(aid, 'co', nota) + ')', 'Co 20 %', 'Hetero (máx. ' + maximo(aid, 'hetero', nota) + ')', 'Hetero 60 %', 'Nota / 10'], filas, anchos: [30, 12, 10, 14, 16, 10, 16, 12, 12] }] });
  });
  window.EVAL = { vista, resultado, estudiantes, maximo };
})();
