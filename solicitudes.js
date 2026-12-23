/* Capa de datos de Solicitudes.
   - Apagada (DOCENTE_CONFIG.activo = false): muestra SOLICITUDES DE EJEMPLO inventadas; no se conecta a nada.
   - Encendida: lee y actualiza public.solicitudes con la API REST de Supabase (PostgREST y Auth), sin librerías externas.
     Con prueba: true apunta a un servidor de prueba local (pruebas/servidor-prueba.mjs) que imita esa misma API. */
(function () {
  const C = window.DOCENTE_CONFIG || {};
  const conectado = !!(C.activo && C.url && C.anonKey);
  const S = window.SOL = { modo: conectado ? (C.prueba ? 'prueba' : 'supabase') : 'ejemplo', filas: [], sesion: false, oyentes: [] };
  const avisa = () => S.oyentes.forEach(f => f());
  S.cambio = f => S.oyentes.push(f);
  const base = (C.url || '').replace(/\/+$/, '');
  const LLAVE = 'rd-sesion';

  function ejemplo() {
    // Datos inventados para ver cómo funciona la bandeja. Ningún nombre es de un estudiante real.
    const h = Date.now(), d = 864e5, A = 'Animación Digital', I = 'Imagen Digital', D = 'Dirección de Arte';
    let k = 0;
    const r = (asignatura, tipo, ruta, extra, dias, estado = 'nueva') =>
      Object.assign({ id: 'ej' + (++k), creado: new Date(h - dias * d - (k % 5) * 36e5).toISOString(), asignatura, tipo, ruta, nombre: 'ESTUDIANTE DE EJEMPLO ' + k, correo: 'ejemplo' + k + '@ute.edu.ec', notas: '', estado },
        tipo === 'atrasada' ? { mensaje: 'Motivo de ejemplo: cita médica.', adjunto: 'ejemplo' } : {}, extra);
    return [
      r(A, 'tutoria', 22, { tema: 'Taller de efectos avanzados', mensaje: 'No me sale la partícula con el mate de pista.' }, 0.1),
      r(A, 'atrasada', 22, { entrega: 'Taller "Sprint Animado"', mensaje: 'Se me cortó el render a las 22:50.' }, 1),
      r(A, 'carga', 21, { entrega: 'Tres efectos investigados', mensaje: 'Moodle no acepta mi archivo de 600 MB.' }, 3, 'en_revision'),
      r(A, 'atrasada', 15, { entrega: 'Nota 1 · Examen práctico de animación' }, 27, 'atendida'),
      r(A, 'tutoria', 12, { tema: 'Controladores de expresión' }, 38, 'atendida'),
      r(I, 'tutoria', 21, { tema: 'Crítica y lectura de imagen', mensaje: 'Quiero revisar mi versión antes de la entrega.' }, 2),
      r(I, 'atrasada', 22, { entrega: 'Entrega 4 · Una idea, una imagen' }, 5, 'en_revision'),
      r(I, 'carga', 17, { entrega: 'Entrega 4 · Una idea, una imagen', mensaje: 'Pido que se reabra la tarea para subir el PSD.' }, 20, 'rechazada'),
      r(I, 'tutoria', 11, { tema: 'Máscaras de capa' }, 41, 'atendida'),
      r(I, 'atrasada', 15, { entrega: 'Nota 1 · Examen de imagen compuesta' }, 28, 'atendida'),
      r(D, 'tutoria', 33, { tema: 'Presupuesto del proyecto final' }, 0.3),
      r(D, 'carga', 32, { entrega: 'Rúbrica de stylescape', mensaje: 'El enlace de la nube no abre desde Moodle.' }, 1.5),
      r(D, 'atrasada', 30, { entrega: 'Cierre de la Unidad 2' }, 6, 'en_revision'),
      r(D, 'tutoria', 24, { tema: 'Parcial Nota 1: sistema infográfico' }, 30, 'atendida'),
      r(D, 'atrasada', 11, { entrega: 'Rúbrica de mapa de genoma del diseño' }, 50, 'atendida')
    ];
  }

  /* ---- sesión del docente (Supabase Auth por REST) ---- */
  const guardada = () => { try { return JSON.parse(localStorage.getItem(LLAVE) || 'null'); } catch (e) { return null; } };
  async function pideToken(tipo, cuerpo) {
    const r = await fetch(`${base}/auth/v1/token?grant_type=${tipo}`, { method: 'POST', headers: { apikey: C.anonKey, 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error_description || j.msg || j.message || 'error ' + r.status);
    const s = { access_token: j.access_token, refresh_token: j.refresh_token, vence: Date.now() + (j.expires_in || 3600) * 1e3 - 6e4 };
    localStorage.setItem(LLAVE, JSON.stringify(s)); return s;
  }
  async function token() {
    let s = guardada(); if (!s) throw new Error('sin sesión');
    if (Date.now() > s.vence) s = await pideToken('refresh_token', { refresh_token: s.refresh_token });
    return s.access_token;
  }
  async function api(metodo, ruta, cuerpo) {
    const r = await fetch(`${base}/rest/v1/${ruta}`, {
      method: metodo,
      headers: Object.assign({ apikey: C.anonKey, Authorization: 'Bearer ' + await token() }, cuerpo ? { 'Content-Type': 'application/json', Prefer: 'return=minimal' } : {}),
      body: cuerpo ? JSON.stringify(cuerpo) : undefined
    });
    if (r.status === 401) { localStorage.removeItem(LLAVE); S.sesion = false; avisa(); throw new Error('la sesión terminó, vuelve a entrar'); }
    if (!r.ok) throw new Error((await r.text()).slice(0, 200) || 'error ' + r.status);
    return r.status === 204 ? null : r.json();
  }

  S.iniciar = async function () {
    if (S.modo === 'ejemplo') { S.filas = ejemplo(); S.sesion = true; avisa(); return; }
    S.sesion = !!guardada(); avisa();
    if (S.sesion) { await S.cargar(); S.vigilar(); }
  };
  S.entrar = async function (email, password) {
    await pideToken('password', { email, password });
    localStorage.setItem(LLAVE + '-correo', email);
    S.sesion = true; await S.cargar(); S.vigilar();
  };
  /* Cambiar la contraseña del docente (Supabase Auth: PUT /auth/v1/user). Primero confirma la actual entrando de nuevo. */
  S.correoSesion = () => localStorage.getItem(LLAVE + '-correo') || C.correo || '';
  S.cambiarClave = async function (actual, nueva) {
    if (S.modo === 'ejemplo') throw new Error('la app no está conectada');
    try { await pideToken('password', { email: S.correoSesion(), password: actual }); }
    catch (e) { throw new Error('la contraseña actual no es correcta'); }
    const r = await fetch(`${base}/auth/v1/user`, { method: 'PUT', headers: { apikey: C.anonKey, Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json' }, body: JSON.stringify({ password: nueva }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) return true;
    const cod = j.error_code || j.code || '', txt = j.msg || j.message || j.error_description || ('error ' + r.status);
    if (cod === 'same_password' || /different from the old/i.test(txt)) throw new Error('la nueva contraseña debe ser distinta de la actual');
    if (cod === 'weak_password' || /at least|weak/i.test(txt)) throw new Error('la nueva contraseña es demasiado débil o corta');
    if (cod === 'reauthentication_needed' || /reauthenticat/i.test(txt)) throw new Error('Supabase pide confirmar por correo; avísame y lo ajustamos');
    throw new Error(txt);
  };
  S.salir = function () { localStorage.removeItem(LLAVE); localStorage.removeItem(LLAVE + '-correo'); location.reload(); };
  S.cargar = async function () {
    if (S.modo === 'ejemplo') return avisa();
    const data = await api('GET', 'solicitudes?select=*&order=creado.desc&limit=2000');
    const vistas = new Set(JSON.parse(localStorage.getItem('rd-vistas') || '[]'));
    const nuevas = data.filter(r => r.estado === 'nueva' && !vistas.has(r.id));
    if (vistas.size && nuevas.length && S.alAvisar) S.alAvisar(nuevas);
    localStorage.setItem('rd-vistas', JSON.stringify(data.map(r => r.id)));
    S.filas = data; S.leido = new Date(); avisa();
  };
  S.cambiarEstado = async function (id, estado) {
    const r = S.filas.find(x => String(x.id) === String(id)); if (!r) return;
    const antes = [r.estado, r.atendido]; r.estado = estado;
    if (estado === 'atendida' && !r.atendido) r.atendido = new Date().toISOString();
    avisa();
    if (S.modo === 'ejemplo') return;
    try { await api('PATCH', 'solicitudes?id=eq.' + encodeURIComponent(r.id), { estado, atendido: r.atendido || null }); }
    catch (e) { [r.estado, r.atendido] = antes; avisa(); throw e; }
  };
  /* Certificado de una entrega atrasada (bucket privado: solo con la sesión del docente). Devuelve una URL temporal del archivo. */
  S.certificado = async function (ruta) {
    if (S.modo === 'ejemplo' || ruta === 'ejemplo') throw new Error('es un ejemplo: no hay archivo');
    const r = await fetch(`${base}/storage/v1/object/authenticated/certificados/${ruta.split('/').map(encodeURIComponent).join('/')}`, { headers: { apikey: C.anonKey, Authorization: 'Bearer ' + await token() } });
    if (!r.ok) throw new Error('no se pudo abrir (' + r.status + ')');
    return URL.createObjectURL(await r.blob());
  };
  S.vigilar = function () {
    if (S.modo === 'ejemplo' || S._t) return;
    S._t = setInterval(() => S.cargar().catch(() => {}), Math.max(0.05, C.revisarCadaMin || 2) * 6e4);
  };
})();
