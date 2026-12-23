/* Estadísticas con filtros por asignatura, unidad, semana y ruta (sesión):
   - Tutorías, entregas atrasadas con justificación y cargas de trabajo: salen de las solicitudes (reales cuando la base esté conectada).
   - Entregas a tiempo: hoy van por Moodle, no por la app. Este indicador usa DATOS DE EJEMPLO hasta importar
     la exportación de entregas de Moodle (CSV); ver LEEME.md, «Entregas a tiempo». */
(function () {
  const A = window.ASIGNATURAS, f = { a: '', por: 'unidad', solo: '' };
  const lunes = iso => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
  const semanas = a => { const ls = [...new Set(a.rutas.map(r => lunes(r.fecha)))].sort(); return r => ls.indexOf(lunes(r.fecha)) + 1; };
  const azar = s => { let x = [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) || 1; return () => (x = x * 48271 % 2147483647) / 2147483647; };
  function moodleEjemplo(a, r) {   // EJEMPLO: 25 estudiantes por entrega vencida
    if (!r.entrega || r.fecha >= window.RD.HOY) return null;
    const z = azar(a.id + r.n), total = 25, tiempo = 17 + Math.floor(z() * 8), tarde = Math.floor(z() * (total - tiempo));
    return { total, tiempo, tarde, sin: total - tiempo - tarde };
  }
  function grupo(a, r) {
    if (f.por === 'semana') return 'Semana ' + String(semanas(a)(r)).padStart(2, '0');
    if (f.por === 'ruta') return 'Ruta ' + String(r.n).padStart(2, '0') + ' · ' + r.titulo;
    return r.unidad;
  }
  function calcula() {
    const U = window.RD, S = window.SOL, sel = A.filter(a => !f.a || a.id === f.a), G = new Map();
    const fila = k => { if (!G.has(k)) G.set(k, { tutoria: 0, atrasadaJ: 0, atrasadaSin: 0, carga: 0, total: 0, tiempo: 0, tarde: 0, sin: 0 }); return G.get(k); };
    const pasa = (a, r) => !f.solo || (f.solo.startsWith('u:') ? r.unidad === f.solo.slice(2) : f.solo.startsWith('s:') ? semanas(a)(r) === +f.solo.slice(2) : r.n === +f.solo.slice(2));
    for (const a of sel) for (const r of a.rutas) if (pasa(a, r)) {
      const k = (f.a ? '' : a.corto + ' · ') + grupo(a, r), g = fila(k), m = moodleEjemplo(a, r);
      if (m) { g.total += m.total; g.tiempo += m.tiempo; g.tarde += m.tarde; g.sin += m.sin; }
    }
    for (const s of S.filas) {
      const a = U.porNombre(s.asignatura); if (!a || (f.a && a.id !== f.a)) continue;
      const r = U.rutaDe(s); if (!r || !pasa(a, r)) continue;
      const g = fila((f.a ? '' : a.corto + ' · ') + grupo(a, r));
      if (s.tipo === 'tutoria') g.tutoria++; else if (s.tipo === 'carga') g.carga++; else if (s.adjunto) g.atrasadaJ++; else g.atrasadaSin++;
    }
    const orden = [...G.entries()].sort((x, y) => x[0].localeCompare(y[0], 'es', { numeric: true }));
    const T = orden.reduce((t, [, g]) => { for (const k in g) t[k] = (t[k] || 0) + g[k]; return t; }, {});
    return { orden, T };
  }
  const pct = (a, b) => b ? Math.round(100 * a / b) + ' %' : '—';
  function vista(qs) {
    const U = window.RD, esc = U.esc, S = window.SOL;
    const q = new URLSearchParams(qs || ''); if (q.has('a')) f.a = q.get('a');
    if (!S.sesion) return '<h1>Estadísticas</h1><p>Entra desde «Solicitudes» para ver las estadísticas.</p>';
    const a = U.porId(f.a); document.documentElement.style.removeProperty('--c'); if (a) document.documentElement.style.setProperty('--c', a.color);
    const opSolo = a ? [...[...new Set(a.rutas.map(r => r.unidad))].map(u => ['u:' + u, u]), ...[...new Set(a.rutas.map(semanas(a)))].map(n => ['s:' + n, 'Semana ' + n]), ...a.rutas.map(r => ['r:' + r.n, 'Ruta ' + r.n + ' · ' + r.titulo])] : [];
    if (!opSolo.some(o => o[0] === f.solo)) f.solo = '';
    const { orden, T } = calcula(), max = Math.max(1, ...orden.map(([, g]) => g.tutoria + g.atrasadaJ + g.atrasadaSin + g.carga));
    const barra = (n, color) => n ? `<i style="display:inline-block;height:12px;width:${Math.max(4, 160 * n / max)}px;background:${color};vertical-align:middle;margin-right:2px"></i>` : '';
    const cols = ['Grupo', 'Tutorías', 'Atrasadas con justificación', 'Atrasadas sin justificación', 'Carga de trabajo', 'Entregas a tiempo (EJEMPLO)'];
    const filas = orden.map(([k, g]) => [k, g.tutoria, g.atrasadaJ, g.atrasadaSin, g.carga, g.total ? `${g.tiempo} de ${g.total} (${pct(g.tiempo, g.total)})` : '—']);
    filas.push(['Total', T.tutoria || 0, T.atrasadaJ || 0, T.atrasadaSin || 0, T.carga || 0, T.total ? `${T.tiempo} de ${T.total} (${pct(T.tiempo, T.total)})` : '—']);
    window.ESTAD._ultimo = { cols, filas, titulo: (a ? a.nombre : 'Las tres asignaturas') + ' · por ' + f.por + (f.solo ? ' · ' + (opSolo.find(o => o[0] === f.solo) || ['', ''])[1] : '') };
    return `<h1 class="no-print">Estadísticas</h1>${U.ejemplo()}
      <div class="filtros no-print"><select id="ea" aria-label="Asignatura"><option value="">Las tres asignaturas</option>${A.map(x => `<option value="${x.id}"${f.a === x.id ? ' selected' : ''}>${esc(x.nombre)}</option>`).join('')}</select>
      <select id="ep" aria-label="Agrupar"><option value="unidad"${f.por === 'unidad' ? ' selected' : ''}>Por unidad</option><option value="semana"${f.por === 'semana' ? ' selected' : ''}>Por semana</option><option value="ruta"${f.por === 'ruta' ? ' selected' : ''}>Por ruta (sesión)</option></select>
      ${a ? `<select id="es" aria-label="Filtrar"><option value="">Todo el semestre</option>${opSolo.map(([k, t]) => `<option value="${esc(k)}"${f.solo === k ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>` : '<span class="note">Elige una asignatura para filtrar por unidad, semana o ruta.</span>'}</div>
      <div class="resumen no-print"><div><b>Tutorías pedidas</b><span class="grande">${T.tutoria || 0}</span></div>
      <div><b>Entregas atrasadas con justificación</b><span class="grande">${T.atrasadaJ || 0}</span><span class="note">${T.atrasadaSin ? T.atrasadaSin + ' sin certificado' : 'todas con certificado'}</span></div>
      <div><b>Entregas a tiempo · EJEMPLO</b><span class="grande">${pct(T.tiempo || 0, T.total || 0)}</span><span class="note">Datos de ejemplo hasta importar las entregas de Moodle</span></div></div>
      <div class="no-print" style="margin:0 0 18px">${orden.map(([k, g]) => `<div class="ruta" style="grid-template-columns:minmax(0,1fr) 340px;cursor:default"><span>${esc(k)}</span><span>${barra(g.tutoria, 'var(--ok)')}${barra(g.atrasadaJ + g.atrasadaSin, 'var(--ora)')}${barra(g.carga, 'var(--blu)')} <span class="note">${g.tutoria + g.atrasadaJ + g.atrasadaSin + g.carga}</span></span></div>`).join('') || '<p class="note">Sin datos en este filtro.</p>'}
      <p class="leyenda" style="margin-top:8px"><span class="t-tutoria">Tutorías</span><span class="t-atrasada">Entregas atrasadas</span><span class="t-carga">Carga de trabajo</span></p></div>
      <p class="filtros no-print"><button class="btn pri" style="--c:var(--ok)" data-est="xlsx">Descargar Excel</button><button class="btn" data-est="pdf">Descargar PDF</button></p>
      ${U.papel('Estadísticas de solicitudes y entregas', window.ESTAD._ultimo.titulo, U.tabla(cols, filas, true) + '<p class="note" style="margin-top:8px">Entregas a tiempo: datos de EJEMPLO hasta conectar la exportación de entregas de Moodle.</p>')}`;
  }
  document.addEventListener('change', e => {
    const t = e.target; if (!['ea', 'ep', 'es'].includes(t.id)) return;
    if (t.id === 'ea') { f.a = t.value; f.solo = ''; } else if (t.id === 'ep') f.por = t.value; else f.solo = t.value;
    window.RD.pinta();
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-est]'); if (!b) return;
    if (b.dataset.est === 'pdf') return window.print();
    const u = window.ESTAD._ultimo, U = window.RD;
    U.excel({ nombre: 'Estadisticas ' + u.titulo + ' ' + U.HOY, titulo: 'Estadísticas de solicitudes y entregas', subtitulo: u.titulo + ' · generado el ' + U.largo(U.HOY) + ' · entregas a tiempo: EJEMPLO',
      hojas: [{ nombre: 'Estadísticas', columnas: u.cols, filas: u.filas, anchos: [44, 12, 18, 18, 14, 26], totalUltima: true }] });
  });
  window.ESTAD = { vista };
})();
