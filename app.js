/* Rutas · Docente — una sola app para las tres asignaturas.
   Vistas (por #hash): inicio · asignatura (avance) · guía de una ruta · solicitudes · reporte. */
(function () {
  const A = window.ASIGNATURAS, G = window.GUIAS || {}, S = window.SOL;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const pad = n => String(n).padStart(2, '0');
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const aD = s => { const p = s.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); };
  const largo = s => { const d = aD(s); return DIAS[d.getUTCDay()] + ' ' + d.getUTCDate() + ' de ' + MESES[d.getUTCMonth()]; };
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  const ecu = iso => new Date(new Date(iso).getTime() - 5 * 36e5).toISOString().slice(0, 10);
  const fechaHora = iso => new Date(iso).toLocaleString('es-EC', { timeZone: 'America/Guayaquil', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  // Hoy en Ecuador. Para probar otro día: index.html?hoy=2026-11-20
  const HOY = new URLSearchParams(location.search).get('hoy') || ecu(new Date().toISOString());
  const TIPOS = { tutoria: 'Tutoría', atrasada: 'Entrega atrasada', carga: 'Carga de trabajo' };
  const ESTADOS = { nueva: 'Nueva', en_revision: 'En revisión', atendida: 'Atendida', rechazada: 'Rechazada' };
  const porId = id => A.find(a => a.id === id);
  const porNombre = n => A.find(a => a.nombre === n);

  /* ---------- Avance: calendario + marcas a mano (se guardan solo en este equipo) ---------- */
  const marcas = () => JSON.parse(localStorage.getItem('rd-marcas') || '{}');
  const marca = (a, n) => (marcas()[a.id] || {})[n];
  function ponMarca(a, n, v) {
    const m = marcas(); m[a.id] = m[a.id] || {};
    if (v) m[a.id][n] = v; else delete m[a.id][n];
    localStorage.setItem('rd-marcas', JSON.stringify(m));
  }
  function estado(a, r) {
    const m = marca(a, r.n);
    if (m) return { k: m === 'dada' ? 'dada' : 'pend', mano: true };
    return { k: r.fecha < HOY ? 'dada' : r.fecha === HOY ? 'hoy' : 'pend', mano: false };
  }
  function avance(a) {
    const dadas = a.rutas.filter(r => estado(a, r).k === 'dada');
    const hoy = a.rutas.find(r => estado(a, r).k === 'hoy');
    const sigue = a.rutas.find(r => estado(a, r).k === 'pend' && r.fecha >= HOY) || a.rutas.find(r => estado(a, r).k === 'pend');
    const ultima = dadas.length ? dadas.reduce((x, y) => (y.n > x.n ? y : x)) : null;
    return { dadas: dadas.length, total: a.rutas.length, hoy, sigue, ultima };
  }
  const tieneGuia = (a, n) => !!(G[a.id] && G[a.id].sesiones && G[a.id].sesiones[n]);
  const nuevas = a => S.filas.filter(r => r.estado === 'nueva' && (!a || r.asignatura === a.nombre)).length;
  const cnt = n => `<span class="cnt${n ? '' : ' cero'}">${n}</span>`;
  const ejemplo = () => S.modo === 'ejemplo' ? '<p class="ejemplo">EJEMPLO · la base de datos no está conectada: estas solicitudes son inventadas</p>' : S.modo === 'prueba' ? '<p class="ejemplo">PRUEBA · servidor local de prueba, no son estudiantes reales</p>' : '';

  /* ---------- Vistas ---------- */
  function inicio() {
    const hoyClases = A.flatMap(a => a.rutas.filter(r => r.fecha === HOY).map(r => ({ a, r })));
    const prox = A.flatMap(a => a.rutas.filter(r => r.fecha > HOY).slice(0, 3).map(r => ({ a, r })))
      .sort((x, y) => x.r.fecha.localeCompare(y.r.fecha)).slice(0, 5);
    return `<h1>Mis asignaturas</h1>
    <p class="hoy"><span>Hoy, ${largo(HOY)}</span><span class="note">${hoyClases.length ? hoyClases.map(x => esc(x.a.corto) + ' · Ruta ' + x.r.n).join(' · ') : 'Sin clases hoy'}</span></p>
    <div class="asigs">${A.map(a => {
      const v = avance(a), nv = nuevas(a), pct = Math.round(100 * v.dadas / v.total);
      return `<a class="asig" style="--c:${a.color}" href="#/a/${a.id}">
        <div class="cuerpo"><p class="k">${esc(a.programa)} · ${esc(a.nivel)}</p><h2>${esc(a.nombre)}</h2>
          <div class="barra" role="img" aria-label="${v.dadas} de ${v.total} rutas dadas"><i style="width:${pct}%"></i></div>
          <div class="lineas"><span><b>Avance</b>${v.dadas} de ${v.total} rutas dadas</span>
          ${v.ultima ? `<span><b>Última</b>Ruta ${v.ultima.n} · ${esc(v.ultima.titulo)}</span>` : ''}
          ${v.hoy ? `<span><b>Hoy</b>Ruta ${v.hoy.n} · ${esc(v.hoy.titulo)}</span>` : ''}
          ${v.sigue ? `<span><b>Sigue</b>Ruta ${v.sigue.n} · ${cap(largo(v.sigue.fecha))}</span>` : '<span><b>Sigue</b>Semestre terminado</span>'}</div></div>
        <div class="lado"><span class="solnum${nv ? '' : ' cero'}">${nv}</span><span class="note">${nv === 1 ? 'solicitud nueva' : 'solicitudes nuevas'}</span><span class="go">Entrar →</span></div></a>`;
    }).join('')}</div>
    <section class="prox"><h3>Próximas clases</h3><ul>${prox.map(({ a, r }) => `<li style="--c:${a.color}"><a href="#/a/${a.id}/r/${r.n}" style="text-decoration:none"><b>${cap(largo(r.fecha))}</b> · ${esc(a.corto)} · Ruta ${r.n}: ${esc(r.titulo)}</a></li>`).join('') || '<li>No hay más clases en el calendario.</li>'}</ul></section>`;
  }

  function cabecera(a, tab) {
    const nv = nuevas(a);
    return `<p class="migas"><a href="#/">← Mis asignaturas</a></p>
    <div class="cab"><p class="k">${esc(a.programa)} · ${esc(a.nivel)} · ${esc(a.horario)}</p><h1>${esc(a.nombre)}</h1></div>
    <nav class="tabs" aria-label="Secciones de ${esc(a.nombre)}"><a href="#/a/${a.id}" ${tab === 'avance' ? 'aria-current="page"' : ''}>Avance y guías</a><a href="#/a/${a.id}/sol" ${tab === 'sol' ? 'aria-current="page"' : ''}>Solicitudes ${cnt(nv)}</a></nav>`;
  }

  function vistaAsig(a) {
    const v = avance(a); let u = '';
    const guias = a.rutas.filter(r => tieneGuia(a, r.n)).length;
    const filas = a.rutas.map(r => {
      const e = estado(a, r), es = v.sigue && v.sigue.n === r.n && e.k === 'pend';
      const chip = e.k === 'dada' ? 'Dada' : e.k === 'hoy' ? 'Hoy' : es ? 'Sigue' : 'Pendiente';
      const cls = e.k === 'dada' ? 'dada' : e.k === 'hoy' ? 'hoy' : es ? 'sigue' : 'pend';
      const sol = S.filas.filter(s => s.asignatura === a.nombre && s.ruta === r.n && s.estado === 'nueva').length;
      const cab = r.unidad !== u ? (u = r.unidad, `<h3 class="unidad">${esc(r.unidad)}</h3>`) : '';
      return `${cab}<a class="ruta ${cls}" href="#/a/${a.id}/r/${r.n}"><span class="n">${r.n}</span><span><span class="t">${esc(r.titulo)}</span><span class="f">${cap(largo(r.fecha))} · ${esc(r.hora)}${r.entrega ? ' · Entrega: ' + esc(r.entrega) : ''}</span></span>
        <span class="chips"><span class="chip ${cls}${e.mano ? ' mano' : ''}" title="${e.mano ? 'Marcado a mano' : 'Según el calendario'}">${chip}${e.mano ? ' ✎' : ''}</span>${sol ? cnt(sol) : ''}${tieneGuia(a, r.n) ? '' : '<span class="singuia">sin guía</span>'}</span></a>`;
    }).join('');
    return cabecera(a, 'avance') + `<div class="resumen">
      <div><b>Rutas dadas</b><span class="grande">${v.dadas} de ${v.total}</span><div class="barra"><i style="width:${Math.round(100 * v.dadas / v.total)}%"></i></div></div>
      <div><b>${v.hoy ? 'Hoy' : 'Sigue'}</b><span class="grande">${(v.hoy || v.sigue) ? 'Ruta ' + (v.hoy || v.sigue).n : '—'}</span>${(v.hoy || v.sigue) ? `<span>${esc((v.hoy || v.sigue).titulo)} · ${cap(largo((v.hoy || v.sigue).fecha))}</span>` : ''}</div>
      <div><b>Guías docentes</b><span class="grande">${guias} de ${v.total}</span><span class="note">${guias ? esc(G[a.id].fuente) : 'Pendiente: la arma el canal de la asignatura'}</span></div></div>
      <p class="note">«Dada» sale del calendario de la app de estudiantes. Si una clase no se dio o se adelantó, ábrela y márcala a mano (✎); esa marca se guarda solo en este equipo.</p>
      <div class="rutas">${filas}</div>`;
  }

  function vistaGuia(a, n) {
    const i = a.rutas.findIndex(r => r.n === n), r = a.rutas[i]; if (!r) return vistaAsig(a);
    const g = tieneGuia(a, n) ? G[a.id].sesiones[n] : null, e = estado(a, r), pv = a.rutas[i - 1], nx = a.rutas[i + 1];
    const sols = S.filas.filter(s => s.asignatura === a.nombre && s.ruta === n);
    const sec = (k, t, h) => `<div class="sec"><h3 class="sh"><span>${k}</span>${t}</h3>${h}</div>`;
    const ficha = `<div class="ficha">${r.producto ? `<div><b>Producto o ejercicio</b>${esc(r.producto)}</div>` : ''}${r.encargo ? `<div><b>Encargo a los estudiantes</b>${esc(r.encargo)}</div>` : ''}${r.criterio ? `<div><b>Criterio</b>${esc(r.criterio)}</div>` : ''}${r.entrega ? `<div><b>Entrega en Moodle</b>${esc(r.entrega)}${r.vence ? ' · vence ' + largo(r.vence.slice(0, 10)) + ', ' + r.vence.slice(11) : ''}</div>` : ''}</div>`;
    const cuerpo = g
      ? sec(1, 'Objetivo de la clase', g.objetivo || '') + sec(2, 'Momentos de la sesión' + (g.duracion ? ' · ' + esc(g.duracion) : ''), g.momentos || '') + sec(3, 'Recursos', g.recursos || '') + sec(4, 'Puntos a vigilar', g.vigilar || '')
      : `<div class="sec"><div class="falta"><p><b>La guía docente de esta ruta todavía no está.</b> La arma el canal de ${esc(a.nombre)}; cuando llegue, aparece aquí con objetivo, momentos, recursos y puntos a vigilar.</p><p class="note" style="margin:0">Mientras tanto, esto es lo que dice la ruta de los estudiantes:</p>${ficha}</div></div>`;
    return `<p class="migas"><a href="#/">Mis asignaturas</a> · <a href="#/a/${a.id}">${esc(a.nombre)}</a></p>
    <div class="chead"><div class="num">${n}</div><div><div class="meta"><span><b>Ruta ${n}</b></span><span><b>${cap(largo(r.fecha))}</b></span><span>${esc(r.hora)}</span><span>${esc(r.unidad)}</span></div><h2>${esc(r.titulo)}</h2>
      ${r.base ? `<p class="note" style="margin:6px 0 0">${esc(r.base)}</p>` : ''}
      <div class="marca-avance"><span class="chip ${e.k === 'pend' ? 'pend' : e.k}${e.mano ? ' mano' : ''}">${e.k === 'dada' ? 'Dada' : e.k === 'hoy' ? 'Hoy' : 'Pendiente'}${e.mano ? ' · marcado a mano' : ' · según calendario'}</span>
      ${e.k !== 'dada' ? `<button class="btn" data-marca="dada">Marcar como dada</button>` : `<button class="btn" data-marca="pend">Marcar como no dada</button>`}${e.mano ? `<button class="btn" data-marca="">Volver al calendario</button>` : ''}</div></div></div>
    ${g ? `<details class="note"><summary>Ficha de la ruta</summary>${ficha}</details>` : ''}
    ${cuerpo}
    <div class="sec"><h3 class="sh"><span>${g ? 5 : 2}</span>Solicitudes de esta ruta ${cnt(sols.filter(s => s.estado === 'nueva').length)}</h3>${ejemplo()}${sols.length ? `<div class="sols">${sols.map(tarjeta).join('')}</div>` : '<p class="note">Ninguna.</p>'}</div>
    <div class="pn">${pv ? `<a class="btn" href="#/a/${a.id}/r/${pv.n}">← Ruta ${pv.n}</a>` : '<span></span>'}${nx ? `<a class="btn" href="#/a/${a.id}/r/${nx.n}">Ruta ${nx.n} →</a>` : ''}</div>`;
  }

  // número de comprobante que el estudiante vio al enviar (columna generada «comprobante»; sale del id)
  const comp = s => s.comprobante || (/^[0-9a-f]{8}-/i.test(s.id || '') ? 'RD-' + s.id.replace(/-/g, '').slice(0, 8).toUpperCase() : '');
  function tarjeta(s) {
    const a = porNombre(s.asignatura) || { color: '#f2f2f2', corto: s.asignatura };
    return `<article class="sol t-${esc(s.tipo)} ${s.estado === 'nueva' ? 'nueva' : ''}" style="--c:${a.color}">
      <div><div class="tipo">${esc(TIPOS[s.tipo] || s.tipo)}${comp(s) ? ` <span class="note" style="font-weight:600">· ${esc(comp(s))}</span>` : ''}</div><div class="asg">${esc(a.corto || a.nombre)}${s.ruta ? ' · Ruta ' + esc(s.ruta) : ''}</div>
      <div class="quien"><a href="#/s/${encodeURIComponent(s.id)}">${esc(s.nombre)}</a></div><div class="q">${s.correo ? esc(s.correo) + ' · ' : ''}${esc(s.entrega || s.tema || '')}</div>
      ${s.adjunto ? `<button class="btn" style="min-height:36px;margin-top:6px" data-cert="${esc(s.adjunto)}">Ver certificado</button>` : ''}</div>
      <div class="acc"><span class="note">${esc(fechaHora(s.creado))}</span><select data-id="${esc(s.id)}" aria-label="Estado">${Object.entries(ESTADOS).map(([k, t]) => `<option value="${k}"${k === s.estado ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
      ${s.mensaje ? `<p class="msg"><b>${s.tipo === 'tutoria' ? 'Inquietud' : s.tipo === 'atrasada' ? 'Motivo' : 'Lo que pasó'}:</b> ${esc(s.mensaje)}</p>` : ''}</article>`;
  }

  /* Detalle de una solicitud, con su certificado y su PDF con membrete */
  function vistaSolicitud(id) {
    if (!S.sesion) return '<h1>Solicitud</h1>' + login();
    const s = S.filas.find(x => String(x.id) === String(id));
    if (!s) return `<p class="migas"><a href="#/sol">← Solicitudes</a></p><h1>Solicitud</h1><p>No se encontró esta solicitud. Puede que la lista no se haya actualizado: vuelve a la bandeja y toca «Actualizar».</p>`;
    const a = porNombre(s.asignatura), r = rutaDe(s);
    if (a) document.documentElement.style.setProperty('--c', a.color);
    const etiqueta = s.tipo === 'tutoria' ? 'Inquietud o pregunta' : s.tipo === 'atrasada' ? 'Motivo del atraso' : 'Lo que pasó';
    const datos = [['Comprobante', comp(s) || '—'], ['Tipo', TIPOS[s.tipo] || s.tipo], ['Estado', ESTADOS[s.estado] || s.estado], ['Recibida', fechaHora(s.creado)], ['Estudiante', s.nombre], ['Correo', s.correo || '—'],
      ['Asignatura', s.asignatura], ['Ruta', r ? `Ruta ${r.n}: ${r.titulo}` + (s.ruta ? '' : ' (por fecha)') : '—'], ['Unidad', r ? r.unidad : '—'],
      [s.tipo === 'tutoria' ? 'Tema' : 'Entrega', s.entrega || s.tema || '—'], [etiqueta, s.mensaje || '—'], ['Certificado', s.adjunto ? (s.adjunto === 'ejemplo' ? 'Adjunto (ejemplo, sin archivo)' : 'Adjunto') : s.tipo === 'atrasada' ? 'No adjuntó' : 'No aplica']];
    if (s.atendido) datos.push(['Atendida', fechaHora(s.atendido)]);
    return `<p class="migas no-print"><a href="#/sol">Solicitudes</a>${a ? ` · <a href="#/a/${a.id}/sol">${esc(a.nombre)}</a>` : ''}${r && a ? ` · <a href="#/a/${a.id}/r/${r.n}">Ruta ${r.n}</a>` : ''}</p>
      <div class="cab no-print"><p class="k">${esc(TIPOS[s.tipo] || s.tipo)} · ${esc(s.asignatura)}</p><h1>${esc(s.nombre)}</h1></div>${ejemplo()}
      <div class="filtros no-print"><label class="note">Estado <select data-id="${esc(s.id)}" aria-label="Estado">${Object.entries(ESTADOS).map(([k, t]) => `<option value="${k}"${k === s.estado ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
      ${s.adjunto ? `<button class="btn" data-cert="${esc(s.adjunto)}" data-ver="1">Ver certificado aquí</button>` : ''}<button class="btn pri" id="pdf">Descargar PDF de esta solicitud</button></div>
      <div id="visor" class="no-print"></div>
      ${papel('Solicitud de ' + (TIPOS[s.tipo] || s.tipo).toLowerCase(), s.asignatura + (r ? ' · Ruta ' + r.n : ''), tabla(['Dato', 'Detalle'], datos) +
        (s.adjunto ? '<p class="note" style="margin-top:10px">El certificado es un dato de salud: se guarda en un espacio privado y solo lo ve el docente. No se incluye en este PDF.</p>' : ''))}`;
  }

  function login() {
    return `<form class="login" id="login"><h2>Entrar a las solicitudes</h2><p class="note">Solo tu cuenta puede ver las solicitudes.</p>
      <label>Correo<input type="email" id="em" autocomplete="username" required value="${esc((window.DOCENTE_CONFIG || {}).correo || '')}"></label>
      <label>Contraseña<input type="password" id="pw" autocomplete="current-password" required></label>
      <button class="btn pri" style="--c:var(--ink)" type="submit">Entrar</button><p class="note" id="lmsg"></p></form>`;
  }

  function vistaClave() {
    if (!S.sesion) return '<h1>Cambiar contraseña</h1>' + login();
    if (S.modo === 'ejemplo') return '<h1>Cambiar contraseña</h1><p class="note">Disponible cuando la app está conectada a tu base.</p>';
    return `<h1>Cambiar contraseña</h1><form class="login" id="clave"><p class="note">Cuenta: ${esc(S.correoSesion())}. Usa al menos 8 caracteres.</p>
      <input type="email" autocomplete="username" value="${esc(S.correoSesion())}" hidden>
      <label>Contraseña actual<input type="password" id="pwa" autocomplete="current-password" required></label>
      <label>Nueva contraseña<input type="password" id="pwn" autocomplete="new-password" minlength="8" required></label>
      <label>Repite la nueva contraseña<input type="password" id="pwr" autocomplete="new-password" minlength="8" required></label>
      <button class="btn pri" style="--c:var(--ink)" type="submit">Guardar nueva contraseña</button><p class="note" id="cmsg"></p></form>
      <p><a class="btn" href="#/sol">Volver a Solicitudes</a></p>`;
  }

  const filtro = { tipo: '', estado: '' };
  function bandeja(a) {
    if (!S.sesion) return (a ? cabecera(a, 'sol') : '<h1>Solicitudes</h1>') + login();
    const v = S.filas.filter(s => (!a || s.asignatura === a.nombre) && (!filtro.tipo || s.tipo === filtro.tipo) && (!filtro.estado || s.estado === filtro.estado));
    return (a ? cabecera(a, 'sol') : `<h1>Solicitudes</h1><p class="note">Las tres asignaturas juntas. Cada tarjeta lleva el color de su asignatura.</p>`) + ejemplo() +
      `<div class="leyenda"><span class="t-tutoria">Tutoría</span><span class="t-atrasada">Entrega atrasada</span><span class="t-carga">Carga de trabajo</span></div>
      <div class="filtros"><select id="ftipo" aria-label="Tipo"><option value="">Todos los tipos</option>${Object.entries(TIPOS).map(([k, t]) => `<option value="${k}"${filtro.tipo === k ? ' selected' : ''}>${t}</option>`).join('')}</select>
      <select id="festado" aria-label="Estado"><option value="">Todos los estados</option>${Object.entries(ESTADOS).map(([k, t]) => `<option value="${k}"${filtro.estado === k ? ' selected' : ''}>${t}</option>`).join('')}</select>
      <button class="btn" id="recargar">Actualizar</button><a class="btn" href="#/reporte${a ? '?a=' + a.id : ''}">Reporte</a>${S.modo === 'supabase' ? '<button class="btn" id="avisos">Avisos en este equipo</button><button class="btn" id="salir">Salir</button>' : ''}${S.modo !== 'ejemplo' ? '<a class="btn" href="#/clave">Cambiar contraseña</a>' : ''}</div>
      <p class="note">${v.length} de ${S.filas.filter(s => !a || s.asignatura === a.nombre).length} · ${v.filter(s => s.estado === 'nueva').length} nuevas</p>
      <div class="sols">${v.map(tarjeta).join('') || '<p class="note">No hay solicitudes con ese filtro.</p>'}</div>`;
  }

  /* ---------- Reporte por asignatura, unidad, parcial o semestre ---------- */
  const rep = { a: '', rango: 'semestre', tipo: '', estado: '' };
  function rutaDe(s) {               // la ruta de la solicitud, o la última clase antes de que llegara
    const a = porNombre(s.asignatura); if (!a) return null;
    if (s.ruta) return a.rutas.find(r => r.n === s.ruta) || null;
    const d = ecu(s.creado); let x = null; a.rutas.forEach(r => { if (r.fecha <= d) x = r; }); return x || a.rutas[0];
  }
  function rangos(a) {
    const o = [['semestre', 'Semestre completo']];
    const notas = a ? a.parciales.map(p => p.nombre) : [...new Set(A.flatMap(x => x.parciales.map(p => p.nombre)))];
    notas.forEach(n => o.push(['nota:' + n, n + (a ? ` (rutas ${a.parciales.find(p => p.nombre === n).desde}–${a.parciales.find(p => p.nombre === n).hasta})` : ' (por asignatura)')]));
    if (a) [...new Set(a.rutas.map(r => r.unidad))].forEach(u => o.push(['unidad:' + u, u]));
    return o;
  }
  function enRango(s) {
    const a = porNombre(s.asignatura), r = rutaDe(s); if (!a || !r) return false;
    if (rep.rango === 'semestre') return true;
    const [k, v] = [rep.rango.slice(0, rep.rango.indexOf(':')), rep.rango.slice(rep.rango.indexOf(':') + 1)];
    if (k === 'unidad') return r.unidad === v;
    const p = a.parciales.find(x => x.nombre === v); return !!p && r.n >= p.desde && r.n <= p.hasta;
  }
  function datosReporte() {
    const a = porId(rep.a);
    const v = S.filas.filter(s => (!a || s.asignatura === a.nombre) && (!rep.tipo || s.tipo === rep.tipo) && (!rep.estado || s.estado === rep.estado) && enRango(s))
      .sort((x, y) => x.creado.localeCompare(y.creado));
    const titulo = `Solicitudes · ${a ? a.nombre : 'Las tres asignaturas'} · ${rangos(a).find(o => o[0] === rep.rango)[1]}`;
    return { a, v, titulo };
  }
  function vistaReporte() {
    if (!S.sesion) return '<h1>Reporte de solicitudes</h1>' + login();
    const a = porId(rep.a); if (!rangos(a).some(o => o[0] === rep.rango)) rep.rango = 'semestre';
    const { v, titulo } = datosReporte();
    const resumen = Object.keys(TIPOS).map(t => [TIPOS[t], ...Object.keys(ESTADOS).map(e => v.filter(s => s.tipo === t && s.estado === e).length), v.filter(s => s.tipo === t).length]);
    resumen.push(['Total', ...Object.keys(ESTADOS).map(e => v.filter(s => s.estado === e).length), v.length]);
    return `<p class="migas no-print"><a href="#/sol">← Solicitudes</a></p><h1 class="no-print">Reporte de solicitudes</h1>
      <p class="note no-print">Elige asignatura y rango, y descárgalo en Excel o PDF. La descarga queda en este equipo: desde ahí te lo envías a tu correo o lo guardas en tu Drive. No se envía nada solo.</p>
      <div class="filtros no-print"><select id="ra" aria-label="Asignatura"><option value="">Las tres asignaturas</option>${A.map(x => `<option value="${x.id}"${rep.a === x.id ? ' selected' : ''}>${esc(x.nombre)}</option>`).join('')}</select>
      <select id="rr" aria-label="Rango">${rangos(a).map(([k, t]) => `<option value="${esc(k)}"${rep.rango === k ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>
      <select id="rt" aria-label="Tipo"><option value="">Todos los tipos</option>${Object.entries(TIPOS).map(([k, t]) => `<option value="${k}"${rep.tipo === k ? ' selected' : ''}>${t}</option>`).join('')}</select>
      <select id="re" aria-label="Estado"><option value="">Todos los estados</option>${Object.entries(ESTADOS).map(([k, t]) => `<option value="${k}"${rep.estado === k ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
      <p class="filtros no-print"><button class="btn pri" style="--c:var(--ok)" id="xlsx">Descargar Excel</button><button class="btn" id="pdf">Descargar PDF</button></p>
      ${papel('Reporte de solicitudes', titulo.replace(/^Solicitudes · /, '') + ' · ' + v.length + ' solicitudes',
        `<h3 style="margin:14px 0 6px">Resumen por tipo y estado</h3>${tabla(['Tipo', ...Object.values(ESTADOS), 'Total'], resumen, true)}
        <h3 style="margin:18px 0 6px">Detalle</h3>${tabla(COLS, v.map(fila))}`)}`;
  }
  /* Hoja con la línea gráfica de la hoja membretada UTE (datos/membrete.js) */
  const M = window.MEMBRETE || {};
  function papel(titulo, sub, cuerpo) {
    return `<section class="papel" id="hoja"><div class="membrete">${M.imagen ? `<img src="${esc(M.imagen)}" alt="Universidad UTE">` : ''}<span class="l">${esc(M.linea || '')}</span><span class="t">${esc(titulo)}</span><span class="s">${esc(M.carrera)} · ${esc(M.facultad)} · ${esc(M.docente)} · ${esc(M.periodo)}</span></div>
      <p class="note">${esc(sub)} · generado el ${largo(HOY)}${S.modo === 'ejemplo' ? ' · EJEMPLO: datos inventados' : S.modo === 'prueba' ? ' · PRUEBA: servidor local' : ''}</p>${cuerpo}<p class="pie-rep">${esc(M.pie || '')}</p></section>`;
  }
  function tabla(cols, filas, ultimaTotal) {
    return `<div class="wrapx"><table><thead><tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${filas.map((f, i) => `<tr${ultimaTotal && i === filas.length - 1 ? ' class="tot"' : ''}>${f.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${cols.length}">Nada en este rango.</td></tr>`}</tbody></table></div>`;
  }
  /* Excel con la línea gráfica (ExcelJS desde cdn.jsdelivr). Sin internet, baja un CSV. */
  function cargaScript(src) {   // si el CDN no responde a tiempo, se sigue con el CSV
    return new Promise((ok, mal) => { if (window.ExcelJS) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => mal(new Error('sin conexión')); setTimeout(() => window.ExcelJS ? ok() : mal(new Error('sin conexión')), window.RD_ESPERA_CDN || 10000); document.head.appendChild(s); });
  }
  async function excel({ nombre, titulo, subtitulo, hojas }) {
    nombre = nombre.replace(/[^\wáéíóúñÁÉÍÓÚÑ ()–.-]+/g, ' ').replace(/\s+/g, '_');
    try {
      await cargaScript('https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js');
      const X = window.ExcelJS, wb = new X.Workbook(), col = c => 'FF' + c.replace('#', '').toUpperCase(), Co = M.colores || {};
      let logo = null;
      try { const b = await (await fetch(M.imagen)).arrayBuffer(); logo = wb.addImage({ buffer: b, extension: 'png' }); } catch (e) { }
      for (const h of hojas) {
        const ws = wb.addWorksheet(h.nombre, { pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0 } });
        ws.columns = h.columnas.map((c, i) => ({ width: (h.anchos || [])[i] || 18 }));
        if (logo !== null) ws.addImage(logo, { tl: { col: 0.1, row: 0 }, ext: { width: 74, height: 60 } });
        const f = (sz, color, bold) => ({ name: 'Arial', size: sz, bold, color: { argb: col(color) } });
        ws.getCell('B1').value = M.linea; ws.getCell('B1').font = f(10, Co.azul || '#005E9F', true);
        ws.getCell('B2').value = titulo; ws.getCell('B2').font = f(16, Co.oscuro || '#173A50', true);
        ws.getCell('B3').value = subtitulo; ws.getCell('B3').font = f(10, Co.gris || '#243746', false);
        ws.getCell('B4').value = `${M.carrera} · ${M.facultad} · ${M.docente} · ${M.periodo}`; ws.getCell('B4').font = f(9, Co.suave || '#4B5B65', false);
        [1, 2, 3, 4].forEach(r => { ws.getRow(r).height = r === 2 ? 22 : 15; });
        const cab = ws.getRow(6); cab.values = h.columnas;
        cab.eachCell(c => { c.font = f(10, '#FFFFFF', true); c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: col(Co.oscuro || '#173A50') } }; c.alignment = { vertical: 'middle', wrapText: true }; });
        h.filas.forEach((fi, i) => {
          const row = ws.addRow(fi);
          row.eachCell({ includeEmpty: true }, c => {
            c.font = f(10, Co.gris || '#243746', h.totalUltima && i === h.filas.length - 1);
            c.border = { top: { style: 'thin', color: { argb: 'FFC9D3DA' } }, bottom: { style: 'thin', color: { argb: 'FFC9D3DA' } }, left: { style: 'thin', color: { argb: 'FFC9D3DA' } }, right: { style: 'thin', color: { argb: 'FFC9D3DA' } } };
            c.alignment = { vertical: 'top', wrapText: true };
            if (h.totalUltima && i === h.filas.length - 1) c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: col(Co.fondoTabla || '#E2F0D9') } };
          });
        });
        ws.addRow([]); const p = ws.addRow([M.pie]); p.getCell(1).font = f(8, Co.suave || '#4B5B65', false);
      }
      const buf = await wb.xlsx.writeBuffer();
      descarga(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), nombre + '.xlsx');
    } catch (e) {
      const h = hojas[hojas.length - 1];
      const csv = '\ufeff' + [[titulo], [subtitulo], h.columnas, ...h.filas].map(fi => fi.map(c => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(';')).join('\r\n');
      descarga(new Blob([csv], { type: 'text/csv' }), nombre + '.csv');
      toast('Sin conexión al generador de Excel: se descargó un CSV que Excel abre igual, sin el membrete.');
    }
  }
  function descarga(blob, nombre) { const u = URL.createObjectURL(blob), l = document.createElement('a'); l.href = u; l.download = nombre; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
  const COLS = ['Comprobante', 'Fecha', 'Asignatura', 'Ruta', 'Unidad', 'Tipo', 'Entrega o tema', 'Estudiante', 'Correo', 'Estado', 'Motivo o mensaje', 'Certificado'];
  const fila = s => { const r = rutaDe(s); return [comp(s), fechaHora(s.creado), s.asignatura, s.ruta ? 'Ruta ' + s.ruta : (r ? 'Ruta ' + r.n + ' (por fecha)' : ''), r ? r.unidad : '', TIPOS[s.tipo] || s.tipo, s.entrega || s.tema || '', s.nombre, s.correo || '', ESTADOS[s.estado] || s.estado, s.mensaje || '', s.adjunto ? 'Sí' : '']; };
  function bajarExcel() {
    const { v, titulo } = datosReporte();
    const resumen = Object.keys(TIPOS).map(t => [TIPOS[t], ...Object.keys(ESTADOS).map(e => v.filter(s => s.tipo === t && s.estado === e).length), v.filter(s => s.tipo === t).length]);
    resumen.push(['Total', ...Object.keys(ESTADOS).map(e => v.filter(s => s.estado === e).length), v.length]);
    const sub = titulo.replace(/^Solicitudes · /, '') + ' · ' + v.length + ' solicitudes · generado el ' + largo(HOY) + (S.modo === 'ejemplo' ? ' · EJEMPLO: datos inventados' : S.modo === 'prueba' ? ' · PRUEBA' : '');
    return excel({ nombre: 'Reporte ' + titulo + ' ' + HOY, titulo: 'Reporte de solicitudes', subtitulo: sub, hojas: [
      { nombre: 'Resumen', columnas: ['Tipo', ...Object.values(ESTADOS), 'Total'], filas: resumen, anchos: [22, 12, 14, 12, 12, 10], totalUltima: true },
      { nombre: 'Detalle', columnas: COLS, filas: v.map(fila), anchos: [14, 16, 18, 18, 28, 16, 36, 26, 28, 12, 50, 11] }] });
  }

  window.RD = { esc, largo, cap, HOY, porId, porNombre, rutaDe, TIPOS, ESTADOS, toast: t => toast(t), papel, tabla, excel, ejemplo, pinta: () => pinta() };

  /* ---------- Enrutador ---------- */
  function pinta() {
    const h = location.hash.replace(/^#\/?/, ''), [ruta, qs] = h.split('?'), p = ruta.split('/');
    let html, nav = '';
    if (p[0] === 'a' && porId(p[1])) {
      const a = porId(p[1]);
      html = p[2] === 'r' ? vistaGuia(a, +p[3]) : p[2] === 'sol' ? bandeja(a) : vistaAsig(a);
      document.documentElement.style.setProperty('--c', a.color);
    } else {
      document.documentElement.style.removeProperty('--c');
      if (p[0] === 'sol') { html = bandeja(null); nav = 'sol'; }
      else if (p[0] === 's') { html = vistaSolicitud(decodeURIComponent(p[1] || '')); nav = 'sol'; }
      else if (p[0] === 'est' && window.ESTAD) { html = ESTAD.vista(qs); nav = 'est'; }
      else if (p[0] === 'eval' && window.EVAL) { html = EVAL.vista(p.slice(1), qs); nav = 'eval'; }
      else if (p[0] === 'clave') { html = vistaClave(); nav = 'sol'; }
      else if (p[0] === 'reporte') { const q = new URLSearchParams(qs || ''); if (q.has('a')) rep.a = q.get('a'); html = vistaReporte(); nav = 'rep'; }
      else { html = inicio(); nav = 'ini'; }
    }
    $('#vista').innerHTML = html;
    document.querySelectorAll('.top nav a').forEach(x => x.toggleAttribute('aria-current', x.dataset.v === nav));
    document.querySelectorAll('.top nav a[aria-current]').forEach(x => x.setAttribute('aria-current', 'page'));
    $('#totnuevas').outerHTML = `<span id="totnuevas">${cnt(nuevas())}</span>`;
  }
  let ultimoHash = '';
  function navega() { pinta(); if (location.hash !== ultimoHash) { window.scrollTo(0, 0); ultimoHash = location.hash; } }
  window.addEventListener('hashchange', navega);

  document.addEventListener('change', async ev => {
    const t = ev.target;
    if (t.matches('select[data-id]')) { try { await S.cambiarEstado(t.dataset.id, t.value); } catch (e) { toast('No se pudo cambiar el estado: ' + e.message); } return; }
    if (t.id === 'ftipo') filtro.tipo = t.value; else if (t.id === 'festado') filtro.estado = t.value;
    else if (t.id === 'ra') rep.a = t.value; else if (t.id === 'rr') rep.rango = t.value; else if (t.id === 'rt') rep.tipo = t.value; else if (t.id === 're') rep.estado = t.value; else return;
    pinta();
  });
  document.addEventListener('click', async ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.marca !== undefined) { const p = location.hash.split('/'); ponMarca(porId(p[2]), +p[4], b.dataset.marca); pinta(); }
    else if (b.dataset.cert) {
      try {
        const u = await S.certificado(b.dataset.cert), v = $('#visor');
        if (b.dataset.ver && v) { const pdf = /\.pdf$/i.test(b.dataset.cert); v.innerHTML = pdf ? `<iframe src="${u}" title="Certificado" style="width:100%;height:70vh;border:2px solid var(--line);background:#fff"></iframe>` : `<img src="${u}" alt="Certificado" style="max-width:100%;border:2px solid var(--line)">`; }
        else { const l = document.createElement('a'); l.href = u; l.target = '_blank'; l.rel = 'noopener'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 6e4); }
      } catch (e) { toast('Certificado: ' + e.message); }
    }
    else if (b.id === 'recargar') { try { await S.cargar(); toast('Actualizado'); } catch (e) { toast('No se pudo leer: ' + e.message); } }
    else if (b.id === 'salir') S.salir();
    else if (b.id === 'xlsx') bajarExcel();
    else if (b.id === 'pdf') window.print();
    else if (b.id === 'avisos') {
      if (!('Notification' in window)) return toast('Este navegador no muestra avisos.');
      const r = await Notification.requestPermission(); toast(r === 'granted' ? 'Listo: te aviso con la app abierta cuando llegue una solicitud.' : 'Avisos no permitidos.');
    }
  });
  document.addEventListener('submit', async ev => {
    if (ev.target.id === 'clave') {
      ev.preventDefault();
      const a = $('#pwa').value, n = $('#pwn').value, r = $('#pwr').value, m = $('#cmsg');
      if (n.length < 8) { m.textContent = 'La nueva contraseña necesita al menos 8 caracteres.'; return; }
      if (n !== r) { m.textContent = 'Las dos contraseñas nuevas no coinciden.'; return; }
      if (n === a) { m.textContent = 'La nueva contraseña debe ser distinta de la actual.'; return; }
      m.textContent = 'Guardando…';
      try { await S.cambiarClave(a, n); ev.target.reset(); m.textContent = 'Listo: desde ahora entras con la nueva contraseña.'; toast('Contraseña cambiada'); }
      catch (e) { $('#pwa').value = ''; m.textContent = 'No se pudo cambiar: ' + e.message + '.'; }
      return;
    }
    if (ev.target.id !== 'login') return; ev.preventDefault(); $('#lmsg').textContent = 'Entrando…';
    const pw = $('#pw').value; $('#pw').value = '';
    try { await S.entrar($('#em').value.trim(), pw); pinta(); } catch (e) { $('#lmsg').textContent = 'No se pudo entrar: ' + e.message; }
  });
  function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 3500); }
  S.alAvisar = nv => {
    const t = nv.length === 1 ? `Nueva solicitud: ${TIPOS[nv[0].tipo]} · ${nv[0].asignatura}` : `${nv.length} solicitudes nuevas`;
    toast(t); if ('Notification' in window && Notification.permission === 'granted') new Notification('Rutas · Docente', { body: t, icon: 'icons/icon-192.png' });
  };
  S.cambio(() => { if (!document.activeElement || !document.activeElement.matches('input,textarea')) pinta(); });
  navega();
  S.iniciar().catch(e => toast('No se pudo conectar: ' + e.message));
})();
