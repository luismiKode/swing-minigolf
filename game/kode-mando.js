/* SPDX-License-Identifier: GPL-3.0-or-later */
var KodeMando = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var stdin_exports = {};
  __export(stdin_exports, {
    ACELEROMETRO: () => ACELEROMETRO,
    ADELANTAR: () => ADELANTAR,
    AGARRES: () => AGARRES,
    ARRANQUES: () => ARRANQUES,
    BOTONES: () => BOTONES,
    CORTES: () => CORTES,
    Cola: () => Cola,
    DIAGNOSTICO: () => DIAGNOSTICO,
    DUDOSO: () => DUDOSO,
    DetectorPasos: () => DetectorPasos,
    ESTADO: () => ESTADO,
    GESTOS: () => GESTOS,
    GUIA_FALTAS: () => GUIA_FALTAS,
    GUIA_FINES: () => GUIA_FINES,
    GUIA_PASOS: () => GUIA_PASOS,
    LUCES: () => LUCES,
    MANO: () => MANO,
    MOTIVOS: () => MOTIVOS,
    Mando: () => Mando,
    MandoBluetooth: () => MandoBluetooth,
    MandoGrabado: () => MandoGrabado,
    MandoSimulado: () => MandoSimulado,
    NOTAS: () => NOTAS,
    OIDOS: () => OIDOS,
    ORDEN: () => ORDEN,
    PAGINAS: () => PAGINAS,
    PASOS: () => PASOS,
    PUNTERO: () => PUNTERO,
    RESULTADOS: () => RESULTADOS,
    SALUD: () => SALUD,
    SERVICIO: () => SERVICIO,
    SONIDOS: () => SONIDOS,
    VERSION: () => VERSION,
    VIBRACIONES: () => VIBRACIONES,
    angulos: () => angulos,
    conectar: () => conectar,
    corte: () => corte,
    desdeAngulos: () => desdeAngulos,
    hayBluetooth: () => hayBluetooth,
    leerOrdenes: () => leerOrdenes,
    leerPaquete: () => leerPaquete,
    mandos: () => mandos,
    ordenes: () => ordenes,
    qmul: () => qmul,
    rotar: () => rotar,
    utf8: () => utf8
  });
  const VERSION = 1;
  const SERVICIO = "6b6f6465-0001-4d4f-8b1a-77696d6f7465";
  const ESTADO = "6b6f6465-0002-4d4f-8b1a-77696d6f7465";
  const ORDEN = "6b6f6465-0003-4d4f-8b1a-77696d6f7465";
  const BOTONES = ["a", "b", "arriba", "abajo", "izquierda", "derecha", "1", "2", "+", "-", "home", "toque", "x", "y", "l", "r"];
  const PAGINAS = ["accion", "cuatro", "volante", "panel", "mas"];
  const GESTOS = { 1: "golpe", 2: "sacudida", 3: "estocada", 4: "giro" };
  const OIDOS = { 1: "empieza", 2: "acaba", 3: "palmada" };
  const GUIA_PASOS = [null, "quieto", "ocho", "girar", "apunta"];
  const GUIA_FALTAS = [null, "mas", "metal"];
  const GUIA_FINES = [null, "bien", "saltado", "sinBrujula", "fallo"];
  const SIN_GUIA = Object.freeze({ activa: false, paso: null, falta: null, progreso: null, fin: null });
  const SALUD = ["bien", "recentrar", "recalibrar"];
  const VIBRACIONES = { toque: 1, tic: 2, doble: 3, exito: 4, aviso: 5, error: 6 };
  const SONIDOS = { calla: 0, golpe: 1, moneda: 2, acierto: 3, fallo: 4, rodando: 5, bolos: 6 };
  const LUCES = { fija: 0, respira: 1, parpadea: 2, destello: 3 };
  const DIAGNOSTICO = { nada: 0, resumen: 1, crudo: 2 };
  const ARRANQUES = [
    ["arrancando", "Arrancando, espera un momento"],
    ["bien", "Los sensores han arrancado bien"],
    ["imuNoContesta", "El sensor de movimiento no contesta: apágalo y enciéndelo"],
    ["busNoAdmite", "No se puede hablar con el sensor de movimiento: apágalo y enciéndelo"],
    ["rangoNoAceptado", "El sensor de movimiento no acepta los ajustes: apágalo y enciéndelo"],
    ["sinMemoria", "Al Kode le falta memoria: reinícialo"]
  ];
  const MOTIVOS = [
    ["seUsa", "La brújula funciona"],
    ["noContesta", "La brújula no contesta: apágalo y enciéndelo"],
    ["sinLecturas", "La brújula no da lecturas nuevas: apágalo y enciéndelo"],
    ["desbordada", "Hay un imán pegado o muy cerca: aléjalo de metal o imanes"],
    ["faltaQuieto", "Déjalo quieto en la mesa"],
    ["pocasLecturas", "Sigue girándolo despacio"],
    ["faltaGirar", "Gíralo más, en todas las direcciones"],
    ["campoDebil", "Aquí casi no hay campo: prueba en otro sitio"],
    ["campoFuerte", "Hay demasiado campo: aléjalo de metal o imanes"],
    ["campoRevuelto", "Hay metal o un imán cerca: aléjalo y gíralo otra vez"],
    ["formaImposible", "La medida no cuadra: vuelve a calibrar"],
    ["esperaAlJuego", "Ya está listo: se usará al acabar la partida"],
    ["otroCampo", "Aquí el campo es distinto: aléjalo de metal o imanes, o calibra aquí"],
    ["otraInclinacion", "Aquí el campo está torcido: aléjalo de metal o imanes, o calibra aquí"]
  ];
  const RESULTADOS = [["ninguno", "Aún no se ha calibrado"], ["enMarcha", "Calibrando"], ["calibrado", "Calibrado"], ["sinBrujula", "Calibrado sin brújula"], ["fallo", "No se pudo calibrar: prueba otra vez"]];
  const CORTES = { 0: ["ninguno", "Aún no se ha cortado"], 8: ["sinSenal", "Se perdió la señal"], 19: ["ordenador", "Lo cerró el ordenador"], 22: ["kode", "Lo cerró el Kode"], 255: ["otro", "Se cortó por otra causa"] };
  const PETICIONES = { 0: ["bien", "El ordenador aceptó el ritmo pedido"], 59: ["noAceptada", "El ordenador no acepta el ritmo pedido"] };
  const ACELEROMETRO = [
    ["leida", "Es la que tiene el Kode"],
    ["guardada", "Guardada en el Kode"],
    ["borrada", "Quitada: el acelerómetro va sin corregir"],
    ["imposible", "Esos valores no pueden ser de un acelerómetro: repite la medida"],
    ["ocupado", "Está jugando o calibrando: prueba al acabar"],
    ["noGuardada", "El Kode no ha podido guardarla: prueba otra vez"],
    ["malHecha", "El Kode no ha entendido la orden"]
  ];
  const dice = (que, lista, numero) => {
    const [clave, texto] = lista[numero] ?? ["desconocido", `Código ${numero}: esta página no lo conoce`];
    return { [que]: numero, [que + "Clave"]: clave, [que + "Texto"]: texto };
  };
  const NOTAS = { texto: 0, empieza: 1, acaba: 2, marca: 3, esperaba: 4 };
  const NOTAS_POR_SEGUNDO = 5;
  const NOTA_MAX = 16;
  const HORA_CADA = 6e5;
  const AGARRES = { mando: 0, camara: 1, volante: 2 };
  const DUDOSO = { desvio: 25, segundos: 240, seguidos: 2, separados: 5, giro: 40, sigue: 5, cada: 300, trasCalibrar: 60, punta: 60, hueco: 100 };
  const PUNTERO = {
    /*  quieto: Hz con la mano quieta. pulso: Hz con los que se mira la velocidad, y frena: cuánto se abre al parar o arrancar
        más de golpe que `golpe`. desde y abre: velocidad (por s) desde la que se abre, y cuánto. lejos y tira: lo mismo con la distancia.
        tope: Hz como mucho. seguro: velocidad desde la que se adelanta. cree: ms que se adivinan como mucho, más o menos.
        arrima: ms en corregir lo que se adivinó. */
    normal: { quieto: 0.3, pulso: 1.1, frena: 6, golpe: 1.2, desde: 0.17, abre: 20, lejos: 0.038, tira: 18, tope: 20, adelanta: true, seguro: 0.3, cree: 42, arrima: 27 },
    fino: { quieto: 0.25, pulso: 1, frena: 6, golpe: 1.2, desde: 0.17, abre: 16, lejos: 0.05, tira: 30, tope: 14, adelanta: false, arrima: 22 },
    /* La orientación, igual pero en grados y °/s. calma: giro lento desde el que se le hace caso. */
    giro: { quieto: 0.8, pulso: 0.8, calma: 1.5, desde: 22, abre: 0.25, lejos: 0.5, tira: 6, tope: 60, seguro: 25, cree: 60, arrima: 18 },
    giroFino: { quieto: 0.4, pulso: 0.8, calma: 2, desde: 30, abre: 0.15, lejos: 0.8, tira: 4, tope: 60, seguro: 60, cree: 60, arrima: 25 }
  };
  const ADELANTAR = { mando: 15, tope: 60, golpe: [25, 50], seguido: [12, 25], despacio: 70, conMotor: 3, cambio: 3, nada: 450, acelera: 0.5, frena: 1.4, fia: 500, lenta: 6, suelta: 120, arrima: 16 };
  const MANO = { brazo: 0.3, sigueBrazo: 0.35, antebrazo: 0.27, sigueAntebrazo: 0.75, vuelta: 8, desde: 0.6, conMotor: 2.5, gana: 1.6, gira: 130, tope: 0.35, arrima: 20 };
  const ADELANTO_MAX = 50;
  const ESCRITURA_MAX = 128;
  const TEXTO_MAX = 96;
  const G = 180 / Math.PI;
  const acotar = (v, a, b) => v < a ? a : v > b ? b : v;
  function num(v, a, b, que) {
    const n = Number(v);
    if (v === null || v === "" || !Number.isFinite(n)) throw new TypeError(`${que}: hace falta un número`);
    return acotar(Math.round(n), a, b);
  }
  function qmul(a, b) {
    return [
      a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
      a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
      a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
      a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
    ];
  }
  const qconj = (q) => [q[0], -q[1], -q[2], -q[3]];
  const eje = (g, x, y, z) => {
    const s = Math.sin(g / G / 2);
    return [Math.cos(g / G / 2), x * s, y * s, z * s];
  };
  function rotar(q, v) {
    const [w, x, y, z] = q;
    const tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]);
    return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx];
  }
  function desdeAngulos(yaw, pitch, roll) {
    return qmul(qmul(eje(-yaw, 0, 0, 1), eje(pitch, 1, 0, 0)), eje(roll, 0, 1, 0));
  }
  function angulos(q, agarre = "mando") {
    const f = rotar(q, agarre === "mando" ? [0, 1, 0] : [0, 0, -1]);
    const r = rotar(q, [1, 0, 0]);
    const yaw = Math.atan2(f[0], f[1]);
    const pitch = Math.asin(acotar(f[2], -1, 1));
    const d = [Math.cos(yaw), -Math.sin(yaw), 0];
    const u = [d[1] * f[2] - d[2] * f[1], d[2] * f[0] - d[0] * f[2], d[0] * f[1] - d[1] * f[0]];
    const roll = Math.atan2(-(r[0] * u[0] + r[1] * u[1] + r[2] * u[2]), r[0] * d[0] + r[1] * d[1] + r[2] * d[2]);
    return { yaw: yaw * G, pitch: pitch * G, roll: roll * G };
  }
  function corte(q, pitch0 = 0, borde = 20) {
    const v = rotar(q, [0, 1, 0]), c = Math.cos(pitch0 / G), s = Math.sin(pitch0 / G);
    const frente = acotar(v[1] * c + v[2] * s, -1, 1), alto = v[2] * c - v[1] * s;
    const a = Math.acos(frente), lado = Math.hypot(v[0], alto), tope = 60 / G;
    const r = (a < tope ? Math.tan(a) : Math.tan(tope) + (a - tope) * 4) / Math.tan(borde / G);
    return lado > 1e-6 ? { x: r * v[0] / lado, y: r * alto / lado } : { x: 0, y: 0 };
  }
  const gira = (q, w, s) => {
    const n = Math.hypot(...w);
    return n < 1e-6 ? q : qmul(q, eje(n * s, w[0] / n, w[1] / n, w[2] / n));
  };
  const entre = (a, b) => 2 * G * Math.acos(Math.min(1, Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3])));
  function hacia(a, b, k) {
    const c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0 ? -1 : 1, q = a.map((v, i) => v + k * (c * b[i] - v)), n = Math.hypot(...q);
    return q.map((v) => v / n);
  }
  function brazo(d) {
    const K = MANO, hueso = (reposo, sigue, largo) => {
      const v = reposo.map((c, i) => c * (1 - sigue) + d[i] * sigue), c0 = reposo.map((c, i) => c * (1 - sigue) + (i === 1 ? sigue : 0)), n = Math.hypot(...v), n0 = Math.hypot(...c0);
      return v.map((c, i) => largo * (c / n - c0[i] / n0));
    };
    const a = hueso([0, 0.5, -0.866], K.sigueBrazo, K.brazo), b = hueso([0, 1, 0], K.sigueAntebrazo, K.antebrazo);
    return a.map((c, i) => c + b[i]);
  }
  function empujar(b, p, vibra) {
    const K = MANO, ms = p.t - b.t;
    if (ms <= 0) return;
    const g = b.gira = Math.max(Math.hypot(...p.giro), b.gira * Math.exp(-ms / 120)), e = Math.hypot(...p.empuje), desde = vibra ? K.conMotor : K.desde, W = p.quieto || g < 15 && e < 0.1 ? K.vuelta * 1.5 : K.vuelta;
    const cuenta = ms > 80 ? 0 : 9.81 * K.gana * Math.max(0, e - desde) / (e || 1) / (1 + (g / K.gira) ** 4), n = Math.ceil(Math.min(ms, 1e3) / 6), h = Math.min(ms, 1e3) / n / 1e3;
    for (let j = 0; j < n; j++) for (let i = 0; i < 3; i++) {
      b.v[i] += h * (p.empuje[i] * cuenta - 2 * W * b.v[i] - W * W * b.x[i]);
      b.x[i] += h * b.v[i];
    }
    const l = Math.hypot(...b.x);
    if (l > K.tope) for (let i = 0; i < 3; i++) {
      b.x[i] *= K.tope / l;
      b.v[i] *= 0.5;
    }
    b.t = p.t;
  }
  function filtrar(f, p, K, vibra) {
    const dt = f ? (p.t - f.t) / 1e3 : 0;
    if (f && dt <= 0 && dt > -0.25) return f;
    if (!f || dt <= 0 || dt > 0.25) return { t: p.t, x: p.x, y: p.y, vx: 0, vy: 0, cx: p.x, cy: p.y, atras: 0, sale: null };
    const paso = (hz2) => {
      const a = 2 * Math.PI * hz2 * dt;
      return a / (1 + a);
    }, m = vibra ? 1.7 : 1;
    const ax = (p.x - f.cx) / dt - f.vx, ay = (p.y - f.cy) / dt - f.vy, kv = paso(K.pulso / m + K.frena * Math.max(0, Math.hypot(ax, ay) - (vibra ? K.golpe * 4 : K.golpe)));
    f.vx += kv * ax;
    f.vy += kv * ay;
    const va = Math.max(0, Math.hypot(f.vx, f.vy) - K.desde), lejos = Math.max(0, Math.hypot(p.x - f.x, p.y - f.y) - K.lejos * m);
    const hz = Math.min(K.tope, K.quieto / m + K.abre * va + K.tira * lejos), k = paso(hz);
    f.x += k * (p.x - f.x);
    f.y += k * (p.y - f.y);
    f.cx = p.x;
    f.cy = p.y;
    f.t = p.t;
    f.atras = 1e3 / (2 * Math.PI * hz);
    return f;
  }
  function filtrarGiro(f, p, K, vibra) {
    const dt = f ? (p.t - f.t) / 1e3 : 0;
    if (f && dt <= 0 && dt > -0.25) return f;
    if (!f || dt <= 0 || dt > 0.25) return { t: p.t, q: p.q, w: [0, 0, 0], lento: [0, 0, 0], sale: null };
    const m = vibra ? 2.5 : 1, w = Math.hypot(...p.giro), lejos = entre(f.q, p.q);
    const hz = Math.min(K.tope, K.quieto / m + K.abre * Math.max(0, w - K.desde * m) + K.tira * Math.max(0, lejos - K.lejos)), a = 2 * Math.PI * hz * dt;
    const sigue = w * w / (w * w + K.seguro * K.seguro * m * m), ks = 2 * Math.PI * K.pulso / m * dt;
    f.lento = f.lento.map((v, i) => v + ks / (1 + ks) * (p.giro[i] * Math.min(1, 20 / (w || 1)) - v));
    const l = f.lento.reduce((n, v) => n + v * v, 0), va = p.giro.map((g, i) => g * sigue + f.lento[i] * (1 - sigue) * l / (l + K.calma * K.calma));
    f.q = hacia(gira(f.q, va.map((g, i) => (g + f.w[i]) / 2), dt), p.q, a / (1 + a));
    f.w = va;
    f.t = p.t;
    return f;
  }
  function recorre(v, a, T, cada = 0) {
    const n = Math.hypot(...v);
    if (n < 1e-6) return v.map(() => 0);
    const m = Math.hypot(...a), c = m * m / (m * m + ADELANTAR.nada ** 2 + 1e-9);
    a = a.map((x) => x * c);
    const fia = cada > 20 ? ADELANTAR.fia * (ADELANTAR.lenta / cada) : ADELANTAR.fia;
    T = fia * (1 - Math.exp(-T * 1e3 / fia)) / 1e3;
    const e = v.map((c2) => c2 / n), l0 = a.reduce((s, c2, i) => s + c2 * e[i], 0), l = l0 < 0 ? l0 * ADELANTAR.frena : l0, para = l < 0 ? Math.min(T, -n / l) : T, k = l < 0 ? 1 : ADELANTAR.acelera;
    const largo = n * para + k * l * para * para / 2;
    return v.map((_, i) => e[i] * largo + ADELANTAR.acelera * (a[i] - l0 * e[i]) * T * T / 2);
  }
  const BORDE = Math.tan(20 / G);
  const aGrados = (x, y) => {
    const r = Math.hypot(x, y);
    return r < 1e-9 ? [0, 0] : [x, y].map((c) => c / r * Math.atan(r * BORDE) * G);
  };
  const aPunto = (d) => {
    const r = Math.hypot(...d);
    return r < 1e-9 ? [0, 0] : d.map((c) => c / r * Math.min(3.2, Math.tan(Math.min(r, 80) / G) / BORDE));
  };
  function prever(f, p, vibra) {
    const K = ADELANTAR, dt = f ? (p.t - f.t) / 1e3 : 0;
    if (f && dt <= 0 && dt > -0.25) return f;
    const sigue = f && dt > 0 && dt < 0.1, k = sigue ? 1 - Math.exp(-dt * 1e3 / K.cambio) : 0, n = Math.hypot(...p.giro), m = vibra ? K.conMotor : 1, [x, y] = aGrados(p.x, p.y);
    const a = p.giro.map((g, i) => sigue ? f.a[i] + k * ((g - f.w[i]) / dt - f.a[i]) : 0), fuera = Math.max(Math.abs(p.x), Math.abs(p.y)) > 3.1, hay = sigue && !fuera && !f.fuera, v = hay ? [(x - f.x) / dt, (y - f.y) / dt] : [0, 0];
    const b = v.map((c, i) => hay && f.hay ? f.b[i] + k * ((c - f.v[i]) / dt - f.b[i]) : 0), kl = sigue ? 1 - Math.exp(-dt * 1e3 / K.despacio) : 1, l = p.giro.map((g, i) => sigue ? f.l[i] + kl * (g - f.l[i]) : 0);
    const sube = (x2, [de, a2]) => {
      const u2 = acotar((x2 / m - de) / (a2 - de), 0, 1);
      return u2 * u2 * (3 - 2 * u2);
    }, u = Math.max(sube(n, K.golpe), sube(Math.hypot(...l), K.seguido));
    return { t: p.t, cada: sigue ? dt * 1e3 : 0, q: p.q, w: p.giro, a, x, y, fuera, hay, v, b, l, cree: Math.max(u, sigue ? f.cree * Math.exp(-dt * 1e3 / K.suelta) - 0.01 : 0) };
  }
  const apartaGiro = (f, o, T) => {
    if (!f.cree) return [0, 0, 0];
    const M = ADELANTAR.mando / 1e3, d = recorre(f.w, f.a, T + M, f.cada).map((c2, i) => c2 - f.w[i] * M), l = Math.hypot(...d), e = qmul([o[0], -o[1], -o[2], -o[3]], l > 1e-6 ? gira(f.q, d, 1) : f.q);
    const s = Math.hypot(e[1], e[2], e[3]), c = s > 1e-9 ? 2 * Math.atan2(s, Math.abs(e[0])) * G * (e[0] < 0 ? -1 : 1) / s * f.cree : 0;
    return [e[1] * c, e[2] * c, e[3] * c];
  };
  const apartaPunto = (f, o, T) => {
    if (!f.cree) return [0, 0];
    const d = recorre(f.v, f.b, T, f.cada), p = aPunto([f.x + d[0], f.y + d[1]]);
    return [(p[0] - o[0]) * f.cree, (p[1] - o[1]) * f.cree];
  };
  const vista = (b) => b instanceof DataView ? b : ArrayBuffer.isView(b) ? new DataView(b.buffer, b.byteOffset, b.byteLength) : new DataView(b);
  function leerPaquete(bytes) {
    let v;
    try {
      v = vista(bytes);
    } catch {
      return null;
    }
    const n = v.byteLength;
    if (!n) return null;
    const i16 = (p) => v.getInt16(p, true), u16 = (p) => v.getUint16(p, true);
    switch (v.getUint8(0)) {
      case 1: {
        if (n !== 32) return null;
        const q = [i16(6), i16(8), i16(10), i16(12)].map((c) => c / 3e4);
        const m = Math.hypot(...q);
        if (!(m > 0.9 && m < 1.1) || v.getUint8(30) > 2) return null;
        const marcas = v.getUint8(31);
        return {
          clase: "pose",
          seq: v.getUint8(1),
          ms: u16(2),
          botones: u16(4),
          q: q.map((c) => c / m),
          giro: [i16(14) / 10, i16(16) / 10, i16(18) / 10],
          empuje: [i16(20) / 1e3, i16(22) / 1e3, i16(24) / 1e3],
          x: i16(26) / 1e4,
          y: i16(28) / 1e4,
          salud: v.getUint8(30),
          quieto: !!(marcas & 1),
          calibrando: !!(marcas & 2),
          jugando: !!(marcas & 4),
          sinBrujula: !!(marcas & 8),
          pausa: !!(marcas & 16),
          centrados: marcas >> 5
        };
      }
      case 2: {
        const tipo = GESTOS[n === 12 ? v.getUint8(2) : 0];
        if (!tipo) return null;
        const enG = tipo === "sacudida" || tipo === "estocada";
        return {
          clase: "gesto",
          id: v.getUint8(1),
          tipo,
          direccion: i16(4) / 10,
          fuerza: enG ? u16(6) / 1e3 : u16(6),
          unidad: enG ? "g" : "°/s",
          efecto: i16(8),
          ms: u16(10)
        };
      }
      case 3: {
        if (n < 4 || v.getUint8(1) < 1) return null;
        const bat = v.getUint8(2), c = v.getUint8(3);
        const nombre = new TextDecoder().decode(new Uint8Array(v.buffer, v.byteOffset + 4, n - 4)).replace(/\p{Cc}/gu, "").slice(0, 40);
        return {
          clase: "hola",
          version: v.getUint8(1),
          bateria: bat <= 100 ? bat : null,
          nombre,
          puede: { vibrar: !!(c & 1), luz: !!(c & 2), sonido: !!(c & 4), pantalla: !!(c & 8), paginas: !!(c & 16), diagnostico: !!(c & 32), oido: !!(c & 64), guia: !!(c & 128), pasos: true }
        };
      }
      case 4: {
        if (n !== 3) return null;
        const id = v.getUint8(1), p = v.getUint8(2);
        return id >= 1 && id <= 4 && p <= 1 ? { clase: "panel", id, pulsado: p === 1 } : null;
      }
      case 5: {
        if (n !== 6 || v.getUint8(1) > 1) return null;
        return { clase: "dedo", apoyado: v.getUint8(1) === 1, x: acotar(i16(2) / 1e4, -1, 1), y: acotar(i16(4) / 1e4, -1, 1) };
      }
      case 6:
        return n === 2 && v.getUint8(1) < PAGINAS.length ? { clase: "pagina", numero: v.getUint8(1) } : null;
      case 7: {
        if (n !== 6) return null;
        const [activa, paso, falta, va, fin] = [1, 2, 3, 4, 5].map((i) => v.getUint8(i));
        if (activa > 1 || paso >= GUIA_PASOS.length || falta >= GUIA_FALTAS.length || va > 100 && va !== 255 || fin >= GUIA_FINES.length) return null;
        return { clase: "guia", activa: activa === 1, paso: GUIA_PASOS[paso], falta: GUIA_FALTAS[falta], progreso: va === 255 ? null : va / 100, fin: GUIA_FINES[fin] };
      }
      case 16:
        return n === 2 && v.getUint8(1) <= 1 ? { clase: "dormido", activo: v.getUint8(1) === 1 } : null;
      case 14: {
        const tipo = n === 4 ? OIDOS[v.getUint8(2)] : void 0;
        return tipo && v.getUint8(3) <= 100 ? { clase: "oido", id: v.getUint8(1), tipo, fuerza: v.getUint8(3) } : null;
      }
      case 8: {
        if (n < 40 || v.getUint8(1) < 1) return null;
        const m = v.getUint8(19), tres = (p, k) => [i16(p) / k, i16(p + 2) / k, i16(p + 4) / k];
        return {
          clase: "sensores",
          version: v.getUint8(1),
          ...dice("arranque", ARRANQUES, v.getUint8(2)),
          intentos: v.getUint8(3),
          idImu: v.getUint8(4),
          idBrujula: v.getUint8(5),
          hz: u16(6) / 10,
          hzBrujula: u16(8) / 10,
          hueco: u16(10) / 10,
          perdidas: u16(12),
          erroresImu: u16(14),
          erroresBrujula: u16(16),
          repuesto: v.getUint8(18),
          contesta: !!(m & 1),
          sesgoMedido: !!(m & 2),
          habiaGuardada: !!(m & 4),
          calibrando: !!(m & 8),
          jugando: !!(m & 16),
          sesgo: tres(20, 100),
          acel: tres(26, 8e3),
          ruidoAcel: u16(32) / 10,
          ruidoGiro: u16(34) / 100,
          temperatura: i16(36) / 10,
          quieto: u16(38) / 10
        };
      }
      case 9: {
        if (n !== 50) return null;
        return {
          clase: "brujula",
          ...dice("motivo", MOTIVOS, v.getUint8(1)),
          ...dice("resultado", RESULTADOS, v.getUint8(2)),
          progreso: v.getUint8(3),
          lecturas: u16(4),
          apertura: u16(6) / 1e3,
          aperturaMin: u16(8) / 1e3,
          campoAjuste: u16(10) / 10,
          error: u16(12) / 10,
          errorMax: u16(14) / 10,
          centro: [16, 18, 20].map((p) => i16(p) / 10),
          forma: [22, 24, 26, 28, 30, 32].map((p) => i16(p) / 1e3),
          campo: u16(34) / 10,
          campoEsperado: u16(36) / 10,
          inclinacion: i16(38) / 10,
          inclinacionEsperada: i16(40) / 10,
          sinCuadrar: u16(42) / 10,
          deriva: u16(44) / 10,
          calibrando: u16(46) / 10,
          desbordadas: u16(48)
        };
      }
      case 10: {
        if (n !== 26) return null;
        const tres = (p, k) => [i16(p) / k, i16(p + 2) / k, i16(p + 4) / k];
        return { clase: "crudo", seq: v.getUint8(1), ms: u16(2), acel: tres(4, 2e3), giro: tres(10, 15), iman: tres(16, 20), nueva: v.getUint8(22) === 1 };
      }
      case 12: {
        if (n < 24 || v.getUint8(1) < 1) return null;
        return {
          clase: "enlace",
          version: v.getUint8(1),
          ...dice("motivo", CORTES, v.getUint8(2)),
          cortes: v.getUint8(3),
          intervalo: u16(4) / 100,
          latencia: u16(6),
          supervision: u16(8),
          mtu: u16(10),
          enviadas: v.getUint32(12, true),
          tiradas: v.getUint32(16, true),
          segundos: u16(20),
          ...dice("peticion", PETICIONES, v.getUint8(22)),
          sinConfirmar: v.getUint8(23)
        };
      }
      case 13: {
        if (n < 16 || v.getUint8(1) < 1) return null;
        const [clave, texto] = ACELEROMETRO[v.getUint8(2)] ?? ["desconocido", `Código ${v.getUint8(2)}: esta página no lo conoce`];
        return { clase: "acelerometro", resultado: v.getUint8(2), clave, texto, puesta: v.getUint8(3) === 1, sesgo: [4, 6, 8].map((p) => i16(p) / 1e4), escala: [10, 12, 14].map((p) => u16(p) / 1e4) };
      }
      case 11:
        return n < 3 ? null : { clase: "texto", linea: v.getUint8(1), total: v.getUint8(2), texto: new TextDecoder().decode(new Uint8Array(v.buffer, v.byteOffset + 3, n - 3)).replace(/\p{Cc}/gu, "") };
    }
    return null;
  }
  function utf8(texto, max = TEXTO_MAX) {
    const b = new TextEncoder().encode(String(texto ?? "").replace(/\p{Cc}/gu, " "));
    if (b.length <= max) return b;
    let n = max;
    while (n > 0 && (b[n] & 192) === 128) n--;
    return b.slice(0, n);
  }
  function rgb(c) {
    if (typeof c === "string") {
      const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
      if (!m) throw new TypeError(`color: ${c}`);
      const n = parseInt(m[1], 16);
      return [n >> 16, n >> 8 & 255, n & 255];
    }
    if (!Array.isArray(c) || c.length !== 3) throw new TypeError("color: «#rrggbb» o [r, g, b]");
    return c.map((x) => num(x, 0, 255, "color"));
  }
  function cual(tabla, v, que) {
    if (typeof v === "string" && v in tabla) return tabla[v];
    if (Number.isInteger(v) && Object.values(tabla).includes(v)) return v;
    throw new TypeError(`${que}: no existe «${v}»`);
  }
  const lo = (n) => n & 255;
  const hi = (n) => n >> 8 & 255;
  const orden = (codigo, ...datos) => Uint8Array.from([codigo, datos.length, ...datos]);
  const ordenes = {
    vibrar: (perfil) => orden(16, cual(VIBRACIONES, perfil, "vibración")),
    vibrarLargo: (ms, fuerza = 50) => {
      const t = num(ms, 0, 3e3, "ms");
      return orden(17, lo(t), hi(t), num(fuerza, 0, 100, "fuerza"));
    },
    vibrarPatron: (tramos) => {
      const t = [...tramos].slice(0, 16);
      return orden(18, t.length, ...t.flatMap(([f, ms]) => [num(f, 0, 100, "fuerza"), num(ms / 10, 0, 255, "ms")]));
    },
    luz: (color, modo = "fija", periodo = 2e3) => {
      const m = cual(LUCES, modo, "luz"), p = num(periodo, m === 2 ? 334 : 0, 65535, "periodo");
      return orden(32, ...rgb(color), m, lo(p), hi(p));
    },
    tono: (hz, ms = 120, volumen = 40) => {
      const h = num(hz, 20, 2e4, "Hz"), t = num(ms, 0, 65535, "ms");
      return orden(48, lo(h), hi(h), lo(t), hi(t), num(volumen, 0, 100, "volumen"));
    },
    sonido: (s) => orden(49, cual(SONIDOS, s, "sonido")),
    escuchar: (si) => orden(50, si ? 1 : 0),
    texto: (linea, texto) => orden(64, num(linea, 0, 1, "línea"), ...utf8(texto)),
    color: (c) => orden(65, ...rgb(c)),
    botones: (cuales) => {
      const m = Array.isArray(cuales) ? cuales.reduce((s, b) => {
        const i = BOTONES.indexOf(String(b));
        if (i < 6 || i > 10) throw new TypeError(`botones: «${b}» no es un botón de pantalla`);
        return s | 1 << i;
      }, 0) : num(cuales, 0, 65535, "botones") & 1984;
      return orden(66, lo(m), hi(m));
    },
    botonPropio: (id, texto = "") => orden(67, num(id, 1, 4, "botón"), ...utf8(texto, 48)),
    jugador: (n) => orden(68, num(n, 0, 4, "jugador")),
    /** `deja`: una o varias; sin nada, todas. Sin `empieza`, por la primera de las que deja. */
    paginas: ({ empieza, deja } = {}) => {
      const n = (p) => {
        const i = PAGINAS.indexOf(p);
        if (i < 0) throw new TypeError(`páginas: no existe «${p}»`);
        return i;
      };
      const l = [...new Set([deja ?? []].flat().map(n))], e = empieza === void 0 ? l[0] ?? 0 : n(empieza);
      if (l.length && !l.includes(e)) throw new TypeError(`páginas: empieza en «${empieza}», que no está en las que deja`);
      return orden(69, e, l.reduce((m, i) => m | 1 << i, 0));
    },
    letrero: (boton, texto = "") => {
      const i = BOTONES.indexOf(String(boton));
      if (i < 0 || i >= 2 && i <= 5 || i === 10 || i === 11) throw new TypeError(`letrero: «${boton}» no es un botón de pantalla`);
      return orden(70, i, ...utf8(texto));
    },
    duerme: (si) => orden(71, si ? 1 : 0),
    /** La hora de ahora y lo que se aparta de ella la hora local, en minutos. */
    hora: (fecha = /* @__PURE__ */ new Date()) => {
      const ms = fecha.getTime(), s = Math.floor(ms / 1e3), m = ms - s * 1e3, z = -fecha.getTimezoneOffset();
      return orden(72, lo(s), hi(s), lo(s >>> 16), s >>> 24, lo(m), hi(m), lo(z), hi(z));
    },
    nota: (texto = "", clase = "texto") => orden(73, cual(NOTAS, clase, "nota"), ...utf8(texto, NOTA_MAX)),
    centrar: () => orden(80),
    jugando: (si) => orden(81, si ? 1 : 0),
    calibrar: (desdeCero = false) => orden(82, desdeCero ? 1 : 0),
    agarre: (cualAgarre, grados = 20) => orden(83, cual(AGARRES, cualAgarre, "agarre"), num(grados, 1, 90, "grados")),
    diagnostico: (modo) => orden(96, cual(DIAGNOSTICO, modo, "diagnóstico")),
    registro: () => orden(97),
    /** Sin nada, pregunta; con null, borra; con { sesgo: [x, y, z] en g, escala: [x, y, z] }, guarda. */
    acelerometro: (c) => {
      if (c === void 0) return orden(98);
      if (c === null) return orden(99);
      const tres = (l, que, a, b) => {
        if (!Array.isArray(l) || l.length !== 3 || !l.every((x) => typeof x === "number" && Number.isFinite(x))) throw new TypeError(`acelerómetro: ${que} son tres números`);
        return l.flatMap((x) => {
          const e = acotar(Math.round(x * 1e4), a, b);
          return [lo(e), hi(e)];
        });
      };
      return orden(98, ...tres(c.sesgo, "sesgo", -32768, 32767), ...tres(c.escala, "escala", 0, 65535));
    }
  };
  function leerOrdenes(bytes) {
    const v = vista(bytes), lista = [];
    for (let p = 0; p + 2 <= v.byteLength; ) {
      const n = v.getUint8(p + 1);
      if (p + 2 + n > v.byteLength) break;
      lista.push({ orden: v.getUint8(p), datos: new Uint8Array(v.buffer, v.byteOffset + p + 2, n).slice() });
      p += 2 + n;
    }
    return lista;
  }
  const RAPIDAS = /* @__PURE__ */ new Set([16, 17, 18, 32, 48, 49]);
  class Cola {
    constructor({ maximo = ESCRITURA_MAX, reintentos = 2 } = {}) {
      this.maximo = maximo;
      this.reintentos = reintentos;
      this.espera = [];
      this.luego = [];
      this.escribir = null;
      this.turno = 0;
      this.ocupada = false;
      this.perdidas = 0;
    }
    arrancar(escribir) {
      this.turno++;
      this.ocupada = false;
      this.escribir = escribir;
      this._vaciar();
    }
    parar() {
      this.turno++;
      this.ocupada = false;
      this.escribir = null;
      this.espera.length = 0;
      for (const o of this.luego.splice(0)) o.alPerder?.();
    }
    /** `bytes` es una función: lo que dé al salir. */
    ponerLuego(bytes, alPerder) {
      if (!this.escribir || this.luego.length >= 20) return false;
      this.luego.push({ bytes, alPerder, veces: 0 });
      this._vaciar();
      return true;
    }
    poner(bytes, clave = bytes[0]) {
      if (!this.escribir) return false;
      this.espera = this.espera.filter((o) => o.clave !== clave);
      this.espera.push({ clave, bytes, veces: 0 });
      this._vaciar();
      return true;
    }
    async _vaciar() {
      if (this.ocupada || !this.escribir) return;
      this.ocupada = true;
      const turno = this.turno;
      await null;
      while (turno === this.turno && (this.espera.length || this.luego.length)) {
        if (!this.espera.length) {
          const o = this.luego.shift();
          try {
            await this.escribir(o.bytes(), false);
          } catch {
            if (turno !== this.turno || ++o.veces > this.reintentos) {
              o.alPerder?.();
              continue;
            }
            this.luego.unshift(o);
            this.ocupada = false;
            setTimeout(() => this._vaciar(), 30);
            return;
          }
          continue;
        }
        const lote = [this.espera.shift()];
        let n = lote[0].bytes.length;
        while (this.espera.length && n + this.espera[0].bytes.length <= this.maximo) {
          const o = this.espera.shift();
          lote.push(o);
          n += o.bytes.length;
        }
        const junto = new Uint8Array(n);
        lote.reduce((p, o) => (junto.set(o.bytes, p), p + o.bytes.length), 0);
        try {
          await this.escribir(junto, !lote.every((o) => RAPIDAS.has(o.bytes[0])));
        } catch {
          if (turno !== this.turno) return;
          const vuelven = lote.filter((o) => {
            if (this.espera.some((e) => e.clave === o.clave)) return false;
            if (++o.veces > this.reintentos) {
              this.perdidas++;
              return false;
            }
            return true;
          });
          this.espera.unshift(...vuelven);
          await new Promise((r) => setTimeout(r, 30));
        }
      }
      if (turno === this.turno) this.ocupada = false;
    }
  }
  const PASOS = {
    afinado: false,
    empieza: 0.09,
    // empuje de lado que puede ser el principio de un paso
    rapido: [0.3, 2.1],
    fuerte: 1.1,
    // lo que corre un cuerpo; más es el brazo: una estocada
    dura: [220, 1e3],
    // de que arranca a que frena
    frena: 0.5,
    // se da por visto el frenazo cuando solo queda esta parte de la velocidad
    golpe: 0.12,
    esperaGolpe: 200,
    // el pie contra el suelo: lo que salta el empuje vertical, y cuánto se le espera
    gira: 70,
    tajo: 180,
    // giro medio que admite un paso, y el que ya es un tajo
    trasTajo: 450,
    trasBrazo: 700,
    trasPaso: 300,
    // silencio después de cada cosa
    torcido: 32,
    // grados entre el paso y el eje más cercano; más no se sabe adónde iba
    confianza: 65
    // por debajo se calla
  };
  class DetectorPasos {
    constructor() {
      this.t = null;
      this.base = [0, 0, 0];
      this.v = [0, 0];
      this.a = [0, 0];
      this.c = null;
      this.callado = -Infinity;
    }
    _calla(hasta) {
      this.c = null;
      this.v = [0, 0];
      this.callado = Math.max(this.callado, hasta);
    }
    /** Una pose. Devuelve el paso que se acaba de dar, o null. */
    mete(p) {
      const dt = this.t === null ? 0 : p.t - this.t, t = this.t = p.t, K = PASOS;
      if (dt <= 0 || dt > 150 || p.calibrando || p.pausa) {
        this._calla(t + 200);
        return null;
      }
      const s = dt / 1e3, giro = Math.hypot(...p.giro), e = [0, 1, 2].map((i) => p.empuje[i] - this.base[i]), lado = Math.hypot(e[0], e[1]);
      if (giro > K.tajo) {
        this._calla(t + K.trasTajo);
        return null;
      }
      if (lado > K.fuerte) {
        this._calla(t + K.trasBrazo);
        return null;
      }
      const k = dt / (30 + dt);
      for (let i = 0; i < 2; i++) this.a[i] += k * (e[i] - this.a[i]);
      const tira = Math.hypot(...this.a);
      if (!this.c) {
        if (lado < 0.08 && Math.abs(e[2]) < 0.08 && giro < 50) for (let i = 0; i < 3; i++) this.base[i] = acotar(this.base[i] + s * (p.empuje[i] - this.base[i]), -0.08, 0.08);
        for (let i = 0; i < 2; i++) this.v[i] = (this.v[i] + e[i] * 9.81 * s) * Math.exp(-dt / 150);
        if (tira > K.empieza && t >= this.callado) this.c = { t0: t - 40, tope: 0, va: [0, 0], fuerza: 0, giro: 0, n: 0, sube: 0, baja: 0, freno: 0, visto: null };
        return null;
      }
      const c = this.c, dura = t - c.t0;
      for (let i = 0; i < 2; i++) this.v[i] += e[i] * 9.81 * s;
      const v = Math.hypot(...this.v);
      if (v > c.tope) {
        c.tope = v;
        c.va = [...this.v];
        c.visto = null;
      }
      c.fuerza = Math.max(c.fuerza, tira);
      c.giro += giro;
      c.n++;
      c.sube = Math.max(c.sube, e[2]);
      c.baja = Math.min(c.baja, e[2]);
      const queda = (this.v[0] * c.va[0] + this.v[1] * c.va[1]) / (c.tope * c.tope || 1), golpe = c.sube - c.baja;
      c.freno = Math.max(c.freno, -(this.a[0] * c.va[0] + this.a[1] * c.va[1]) / (c.tope || 1));
      if (c.tope > K.rapido[1]) {
        this._calla(t + K.trasBrazo);
        return null;
      }
      if (dura > K.dura[1] || dura > 350 && c.tope < K.rapido[0] / 2) {
        this._calla(t + 100);
        return null;
      }
      if (queda > K.frena) return null;
      c.visto ??= t;
      if (dura < K.dura[0] || c.tope < K.rapido[0]) {
        this._calla(t + 150);
        return null;
      }
      if (golpe < K.golpe) {
        if (t - c.visto > K.esperaGolpe) this._calla(t + 100);
        return null;
      }
      const g = Math.atan2(c.va[0], c.va[1]) * G, cual2 = Math.round(g / 90), torcido = Math.abs(g - cual2 * 90), gira2 = c.giro / c.n;
      const confianza = Math.round(100 * acotar(0.3 + 0.25 * acotar(c.freno / c.fuerza / 0.6, 0, 1) + 0.25 * acotar(golpe / (2.5 * K.golpe), 0, 1) + 0.2 * acotar(1.5 - gira2 / K.gira, 0, 1) - 0.25 * acotar((torcido - 10) / 25, 0, 1), 0, 1));
      this._calla(t + K.trasPaso);
      if (gira2 > K.gira || torcido > K.torcido || confianza < K.confianza) return null;
      return { sentido: ["adelante", "derecha", "atras", "izquierda"][(cual2 + 4) % 4], fuerza: Math.round(c.fuerza * 1e3) / 1e3, confianza, ms: c.t0, tarda: Math.round(t - c.t0) };
    }
  }
  function loQueVibra(b) {
    const ms = b[0] === 16 ? [120, 120, 260, 400, 400, 500][b[2] - 1] : b[0] === 17 ? b[2] | b[3] << 8 : b.reduce((s, v, i) => s + (i > 2 && !(i & 1) ? v * 10 : 0), 0);
    return ms ? ms + 120 : 80;
  }
  const TOQUE = 1 << BOTONES.indexOf("toque");
  const DE_PAGINAS = /* @__PURE__ */ new Set([69, 70]);
  const DE_DIAGNOSTICO = /* @__PURE__ */ new Set([96, 97, 98, 99]);
  const DE_OIDO = /* @__PURE__ */ new Set([50]);
  const CLASES_DIAGNOSTICO = /* @__PURE__ */ new Set(["sensores", "brujula", "crudo", "texto", "enlace", "acelerometro"]);
  const FORMATO = "kode-mando";
  const redondo = (ms) => Math.round(ms * 1e3) / 1e3;
  const aBase64 = (b) => {
    const v = vista(b);
    return btoa(String.fromCharCode(...new Uint8Array(v.buffer, v.byteOffset, v.byteLength)));
  };
  const deBase64 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
  function paqueteDedo({ x, y, apoyado }) {
    const b = new DataView(new ArrayBuffer(6));
    b.setUint8(0, 5);
    b.setUint8(1, apoyado ? 1 : 0);
    b.setInt16(2, Math.round(acotar(x, -1, 1) * 1e4), true);
    b.setInt16(4, Math.round(acotar(y, -1, 1) * 1e4), true);
    return new Uint8Array(b.buffer);
  }
  const desenrollar = (ms, esperado) => esperado + ((ms - esperado) % 65536 + 98304) % 65536 - 32768;
  class Mando {
    constructor({ reloj = () => performance.now(), nombre = "Kode" } = {}) {
      this.reloj = reloj;
      this.nombre = nombre;
      this.conectado = false;
      this.simulado = false;
      this.bateria = null;
      this.puede = { vibrar: true, luz: true, sonido: true, pantalla: true, paginas: false, diagnostico: false, oido: false, guia: false, duerme: false, pasos: true };
      this.dedo = { x: 0, y: 0, apoyado: false };
      this.soplando = false;
      this.calibra = SIN_GUIA;
      this.pagina = null;
      this._grabacion = null;
      this._crudos = {};
      this.ultimoDiagnostico = {};
      this._quiereRegistro = false;
      this.pose = null;
      this.salud = 0;
      this.agarreActual = "mando";
      this.dormido = false;
      this._alDespertar = -Infinity;
      this._olvidarDudas();
      this.notasTiradas = 0;
      this._notas = [];
      this._horaDicha = -Infinity;
      this.descartados = 0;
      this.perdidos = 0;
      this.cola = new Cola();
      this._oyentes = /* @__PURE__ */ new Map();
      this._recordadas = /* @__PURE__ */ new Map();
      this._adelanto = 0;
      this._limpiar();
    }
    on(evento, fn) {
      if (!this._oyentes.has(evento)) this._oyentes.set(evento, /* @__PURE__ */ new Set());
      this._oyentes.get(evento).add(fn);
      return () => this.off(evento, fn);
    }
    off(evento, fn) {
      this._oyentes.get(evento)?.delete(fn);
    }
    _emitir(evento, datos) {
      for (const fn of [...this._oyentes.get(evento) ?? []]) {
        try {
          fn(datos, this);
        } catch (e) {
          console.error(e);
        }
      }
    }
    _limpiar() {
      this._pasos = new DetectorPasos();
      this._enPausa = false;
      this._mascara = 0;
      this._propios = /* @__PURE__ */ new Set();
      this._ids = /* @__PURE__ */ new Map();
      this._idsOido = /* @__PURE__ */ new Map();
      this._saludado = false;
      this._t = null;
      this._llegada = 0;
      this._seq = null;
      this._desfase = null;
      this._llegadas = [];
      this._f = this._fino = this._g = this._gFino = this._anterior = this._b = this._p = null;
      this._centrados = null;
      this._cuenta = false;
      this._vibraHasta = 0;
      this.retraso = 0;
      this._horaCrudo = null;
      this._marca = null;
      this._malDesde = null;
      this._idos = 0;
      this._tapados = 0;
      this._sabeDormir = false;
      this.puede = { ...this.puede, duerme: false };
    }
    /** Aguanta los cortes: cuándo fue el último aviso de `dudoso` y cuándo se le vio calibrando. */
    _olvidarDudas() {
      this._dudoso = this._calibrado = -Infinity;
      this._malDicho = false;
    }
    /* --- lo que llega --- */
    recibir(bytes, llegada = this.reloj()) {
      const p = leerPaquete(bytes);
      if (this._grabacion) this._apuntar(llegada, bytes);
      if (!p) {
        this.descartados++;
        return;
      }
      if (p.clase === "hola" || p.clase === "pagina" || p.clase === "guia" || p.clase === "dormido" || p.clase === "sensores" || p.clase === "brujula" || p.clase === "enlace") this._crudos[p.clase] = aBase64(bytes);
      if (CLASES_DIAGNOSTICO.has(p.clase)) {
        this._diagnosticar(p, llegada);
        return;
      }
      this["_" + p.clase](p, llegada);
    }
    _pose(p, llegada) {
      if (this._seq !== null) {
        const d2 = p.seq - this._seq & 255;
        if (d2 === 0 && desenrollar(p.ms, this._t) === this._t) return;
        if (d2 > 1 && d2 < 128) this.perdidos += d2 - 1;
      }
      this._seq = p.seq;
      p.t = this._t === null ? p.ms : desenrollar(p.ms, Math.round(this._t + llegada - this._llegada));
      p.llegada = llegada;
      const d = llegada - p.t;
      this._desfase = this._desfase === null || Math.abs(d - this._desfase) > 2e3 ? d : Math.min(d, this._desfase + (llegada - this._llegada) * 2e-4);
      this.retraso += 0.1 * (d - this._desfase - this.retraso);
      this._t = p.t;
      this._llegada = llegada;
      this._llegadas.push(llegada);
      while (this._llegadas[0] <= llegada - 1e3) this._llegadas.shift();
      this._tapados = this.dormido ? p.botones : this._tapados & p.botones;
      p.mascara = p.botones & ~this._tapados;
      p.botones = Object.fromEntries(BOTONES.map((b, i) => [b, !!(p.mascara & 1 << i)]));
      Object.assign(p, angulos(p.q, this.agarreActual));
      delete p.clase;
      delete p.ms;
      const centrados = this._centrados === null ? 0 : p.centrados - this._centrados & 7;
      this._centrados = p.centrados;
      if (p.centrados) this._cuenta = true;
      if (p.calibrando || p.pausa) {
        this._calibrado = llegada;
        if (this._marca) this._marca.limpia = false;
      }
      const ido = centrados ? this._desviado(p) : null;
      if (centrados) this._olvidar();
      this.pose = p;
      this._suavizar(p);
      if (centrados) {
        this._emitir("centrado", { veces: centrados, ...ido, t: p.t, pose: p, mando: this });
        this._sospechar(ido, llegada);
      }
      this._emitir("pose", p);
      this._pulsar(p.mascara, p.t, false);
      this._pausar(p.pausa, false);
      if (this._saludado && !this.puede.guia) this._calibrar({ ...SIN_GUIA, activa: p.calibrando }, false);
      const paso = this._pasos.mete(p);
      if (paso) this._emitir("paso", paso);
      if (p.salud !== this.salud) {
        this.salud = p.salud;
        this._emitir("salud", { nivel: p.salud, nombre: SALUD[p.salud] });
      }
      if (p.salud !== 2) {
        this._malDesde = null;
        this._malDicho = false;
      } else if (!this._malDicho && llegada - (this._malDesde ??= llegada) >= DUDOSO.sigue * 1e3) this._malDicho = this._dudar({ motivo: "recalibrar" }, llegada);
    }
    /** Cuánto cambia el rumbo con este centro, en la misma postura: lo que se había ido desde el anterior. */
    _desviado(p) {
      const antes = this._marca, a = this._anterior;
      this._marca = { t: p.t, limpia: true };
      const segundos = antes ? (p.t - antes.t) / 1e3 : null;
      this._saltada = !!antes && segundos < DUDOSO.separados || Math.max(Math.hypot(...p.giro), a ? Math.hypot(...a.giro) : 0) > DUDOSO.giro;
      if (!antes?.limpia || !a || p.t - a.t > DUDOSO.hueco) return { desvio: null, segundos };
      const [v, n] = [a, p].map((x) => angulos(x.q, this.agarreActual));
      if (Math.max(Math.abs(v.pitch), Math.abs(n.pitch)) > DUDOSO.punta) return { desvio: null, segundos };
      return { desvio: ((v.yaw - n.yaw) % 360 + 540) % 360 - 180, segundos };
    }
    _sospechar({ desvio, segundos }, ahora) {
      if (this._saltada) return;
      this._idos = desvio !== null && Math.abs(desvio) > DUDOSO.desvio && segundos < DUDOSO.segundos ? this._idos + 1 : 0;
      if (this._idos >= DUDOSO.seguidos && this._dudar({ motivo: "seVa", desvio, segundos }, ahora)) this._idos = 0;
    }
    _dudar(que, ahora) {
      if (ahora - this._dudoso < DUDOSO.cada * 1e3 || ahora - this._calibrado < DUDOSO.trasCalibrar * 1e3) return false;
      this._dudoso = ahora;
      this._emitir("dudoso", { ...que, mando: this });
      return true;
    }
    /** Alguien ha mantenido el rojo para recalibrar: el juego se para mientras `activa`. */
    _pausar(activa, corte2) {
      if (activa === this._enPausa) return;
      this._enPausa = activa;
      this._emitir("pausa", { activa, mando: this, corte: corte2 });
    }
    _pulsar(mascara, t, corte2) {
      const cambia = mascara ^ this._mascara;
      this._mascara = mascara;
      if (cambia & ~mascara & TOQUE) this._dedoCambia({ ...this.dedo, apoyado: false }, corte2);
      BOTONES.forEach((boton, i) => {
        if (cambia & 1 << i) this._emitir("boton", { boton, pulsado: !!(mascara & 1 << i), t, corte: corte2 });
      });
    }
    _gesto(g, llegada) {
      for (const [id, cuando] of this._ids) if (llegada - cuando > 2e3) this._ids.delete(id);
      if (this._ids.has(g.id)) return;
      this._ids.set(g.id, llegada);
      g.t = this._t === null ? g.ms : desenrollar(g.ms, Math.round(this._t + llegada - this._llegada));
      delete g.clase;
      delete g.ms;
      this._emitir("gesto", g);
    }
    _guia({ clase, ...g }) {
      this._calibrar(g, false);
    }
    _calibrar(g, corte2) {
      if (Object.keys(SIN_GUIA).every((k) => g[k] === this.calibra[k])) return;
      this.calibra = Object.freeze({ ...g });
      this._emitir("calibra", { ...g, mando: this, corte: corte2 });
    }
    _oido(o, llegada) {
      for (const [id, cuando] of this._idsOido) if (llegada - cuando > 2e3) this._idsOido.delete(id);
      if (this._idsOido.has(o.id)) return;
      this._idsOido.set(o.id, llegada);
      if (o.tipo === "palmada") this._emitir("palmada", { fuerza: o.fuerza, mando: this });
      else this._soplar(o.tipo === "empieza", o.fuerza, false);
    }
    _soplar(empieza, fuerza, corte2) {
      if (empieza === this.soplando) return;
      this.soplando = empieza;
      this._emitir("soplido", { empieza, fuerza, mando: this, corte: corte2 });
    }
    _hola(h) {
      h.puede.duerme = this._sabeDormir;
      this.bateria = h.bateria;
      this.puede = h.puede;
      if (h.nombre) this.nombre = h.nombre;
      delete h.clase;
      const esperan = [...this._recordadas].filter(([, b]) => !this._admite(b[0]));
      h.primero = !this._saludado;
      this._saludado = true;
      this._decirHora(h.primero);
      for (const [clave, b] of esperan) if (this._admite(b[0])) this.cola.poner(b, clave);
      if (this._quiereRegistro) {
        this._quiereRegistro = false;
        this.registro();
      }
      this._emitir("hola", h);
    }
    /** Tras el primer HOLA de cada conexión y cada 10 minutos, para que lo que graba el Kode tenga fecha. Uno antiguo se la salta. */
    _decirHora(ya) {
      const t = this.reloj();
      if (this.simulado || !ya && t - this._horaDicha < HORA_CADA) return;
      this._horaDicha = t;
      this.cola.ponerLuego(() => ordenes.hora(), () => {
        this._horaDicha = -Infinity;
      });
    }
    /** Solo se sabe tras el HOLA de esta conexión. */
    _admite(orden2) {
      return DE_PAGINAS.has(orden2) ? this._saludado && this.puede.paginas : DE_DIAGNOSTICO.has(orden2) ? this._saludado && this.puede.diagnostico : DE_OIDO.has(orden2) ? this._saludado && this.puede.oido : orden2 === 71 ? this._sabeDormir : true;
    }
    /** Llega al cambiar y tras cada HOLA; que llegue es lo que dice que sabe dormir. */
    _dormido({ activo }, llegada) {
      const pedida = this._recordadas.get("71");
      if (!this._sabeDormir) {
        this._sabeDormir = true;
        this.puede = { ...this.puede, duerme: true };
        if (pedida && !activo) this.cola.poner(pedida, "71");
      }
      if (activo === this.dormido) return;
      const porLaPersona = !activo && !!pedida && llegada - this._alDespertar > 1500;
      if (porLaPersona) this._recordadas.delete("71");
      this._sueno(activo, porLaPersona, false);
    }
    _sueno(activo, porLaPersona, corte2) {
      if (activo === this.dormido) return;
      this.dormido = activo;
      if (!activo) this._tapados = 65535;
      if (activo) {
        this._tapados |= this._mascara;
        this._dedoCambia({ ...this.dedo, apoyado: false }, false);
        this._pulsar(0, this._t ?? 0, false);
        for (const id of [...this._propios]) this._panelCambia(id, false, false);
        if (this.pose) this.pose = { ...this.pose, mascara: 0, botones: Object.fromEntries(BOTONES.map((b) => [b, false])) };
      }
      this._emitir("duerme", { activo, porLaPersona, mando: this, corte: corte2 });
    }
    _diagnosticar(p, llegada) {
      p.llegada = llegada;
      if (p.clase === "enlace") p.notasTiradas = this.notasTiradas;
      if (p.clase === "crudo") {
        const u = this._horaCrudo ?? (this._t === null ? null : { t: this._t, llegada: this._llegada });
        p.t = u ? desenrollar(p.ms, Math.round(u.t + llegada - u.llegada)) : p.ms;
        p.faltan = u?.seq === void 0 ? 0 : Math.max(0, (p.seq - u.seq & 255) - 1);
        this._horaCrudo = { t: p.t, llegada, seq: p.seq };
      } else if (p.clase === "texto") {
        const u = this.ultimoDiagnostico.texto, sigue = u && u.total === p.total && p.linea > u.linea && llegada - u.llegada < 3e3;
        p.lineas = p.total ? [...sigue ? u.lineas : [], p.texto] : [];
        p.completo = p.lineas.length === p.total;
      }
      this.ultimoDiagnostico = { ...this.ultimoDiagnostico, [p.clase]: p };
      this._emitir("diagnostico", p);
    }
    _dedo(d) {
      if (!this.dormido) this._dedoCambia({ x: d.x, y: d.y, apoyado: d.apoyado }, false);
    }
    _dedoCambia(d, corte2) {
      if (!d.apoyado && !this.dedo.apoyado) return;
      this.dedo = d;
      this._emitir("dedo", { ...d, corte: corte2 });
    }
    _pagina({ numero }) {
      if (this.pagina === PAGINAS[numero]) return;
      this.pagina = PAGINAS[numero];
      this._emitir("pagina", { pagina: this.pagina, numero });
    }
    _panel(p) {
      if (!this.dormido) this._panelCambia(p.id, p.pulsado, false);
    }
    _panelCambia(id, pulsado, corte2) {
      if (this._propios.has(id) === pulsado) return;
      if (pulsado) this._propios.add(id);
      else this._propios.delete(id);
      this._emitir("panel", { id, pulsado, corte: corte2 });
    }
    /* --- puntero --- */
    /** El mando ha cambiado de centro: los filtros y lo adivinado empiezan de cero, y nada cruza el salto. */
    _olvidar() {
      this._f = this._fino = this._g = this._gFino = this._p = this._b = null;
    }
    _suavizar(p) {
      const vibra = p.llegada < this._vibraHasta, a = this._anterior;
      this._anterior = p;
      if (!this._cuenta && a && p.t > a.t && entre(a.q, p.q) > 6 + 3 * Math.max(Math.hypot(...a.giro), Math.hypot(...p.giro)) * (p.t - a.t) / 1e3) this._olvidar();
      this._f = filtrar(this._f, p, PUNTERO.normal, vibra);
      this._fino = filtrar(this._fino, p, PUNTERO.fino, vibra);
      this._g = filtrarGiro(this._g, p, PUNTERO.giro, vibra);
      this._gFino = filtrarGiro(this._gFino, p, PUNTERO.giroFino, vibra);
      {
        const f = this._p;
        this._p = prever(f, p, vibra);
        if (f && this._p !== f) {
          this._p.antes = f;
          f.antes = null;
          this._p.debe = f.debe;
        }
      }
      if (p.pausa || p.calibrando) this._b = null;
      else if (!this._b) this._b = { t: p.t, x: [0, 0, 0], v: [0, 0, 0], gira: 0, cero: brazo(rotar(this._g.q, [0, 1, 0])), desde: p.t, sale: null };
      else empujar(this._b, p, vibra);
    }
    /**
     * Da `puntero()`, `orientacion()` y `mano()` como estarán dentro de `ms`: lo que tarda en verse lo que se dibuja. Con 0,
     * como ahora mismo. No hay que contar la radio: eso ya lo hacen el mando y el conector. Con la mano quieta no cambia nada.
     */
    adelantar(ms = 30) {
      this._adelanto = num(ms, 0, ADELANTAR.tope, "adelantar");
      return this;
    }
    /** Cuánto hay que apartarse de `o`. Cuando llega una pose y no era lo adivinado, no se salta: la diferencia se va sola. */
    _apartar(que, aparta, o, ahora) {
      const p = this._p, edad = (f) => (acotar(ahora - this._desfase - f.t, 0, ADELANTO_MAX) + this._adelanto) / 1e3, va = aparta(p, o, edad(p)), d = (p.debe ??= {})[que];
      let debe = va.map(() => 0);
      if (d && ahora - d.t < 250) {
        const era = d.de !== p && p.antes ? aparta(p.antes, o, edad(p.antes)) : va, k = Math.exp(-Math.max(0, ahora - d.t) / ADELANTAR.arrima);
        debe = d.v.map((c, i) => k * (c + era[i] - va[i]));
      }
      p.debe[que] = { t: ahora, v: debe, de: p };
      return va.map((c, i) => c + debe[i]);
    }
    /**
     * Dónde apunta ahora mismo, entre un paquete y el siguiente: { x, y }, 0,0 el centro y 1 el borde.
     * puntero({ fino: true }) es para apuntar despacio (un arco, una diana): más quieto, a cambio de ir más por detrás mientras la
     * mano casi no se mueve. Se puede dar la hora, puntero(ahora, { fino: true }); si no, es la del reloj del mando.
     */
    puntero(ahora, opciones) {
      if (typeof ahora === "object" && ahora) {
        opciones = ahora;
        ahora = void 0;
      }
      ahora ??= this.reloj();
      const o = this._puntero(ahora, opciones);
      if (!this._p) return o;
      const d = this._apartar(opciones?.fino ? "puntoFino" : "punto", apartaPunto, [o.x, o.y], ahora);
      return { x: o.x + d[0], y: o.y + d[1] };
    }
    _puntero(ahora, opciones) {
      if (typeof ahora === "object" && ahora) {
        opciones = ahora;
        ahora = void 0;
      }
      ahora ??= this.reloj();
      const fino = !!opciones?.fino, f = fino ? this._fino : this._f, K = fino ? PUNTERO.fino : PUNTERO.normal;
      if (!f) return { x: 0, y: 0 };
      let ax = f.x, ay = f.y, v = 0;
      if (K.adelanta) {
        v = Math.hypot(f.vx, f.vy);
        const sigue = v * v / (v * v + K.seguro * K.seguro);
        const s = sigue * K.cree * (1 - Math.exp(-acotar(ahora - this._desfase - f.t + f.atras, 0, ADELANTO_MAX) / K.cree)) / 1e3;
        ax += f.vx * s;
        ay += f.vy * s;
        v = sigue;
      }
      const o = f.sale, dt = o ? ahora - o.t : -1;
      if (!o || dt > 250 || dt < -100) {
        f.sale = { t: ahora, x: ax, y: ay };
        return { x: ax, y: ay };
      }
      if (dt > 0) {
        const k = 1 - Math.exp(-dt / K.arrima), viva = ahora - this._desfase - f.t < ADELANTO_MAX ? v * dt / 1e3 : 0, px = o.x + f.vx * viva, py = o.y + f.vy * viva;
        o.x = px + k * (ax - px);
        o.y = py + k * (ay - py);
        o.t = ahora;
      }
      return { x: o.x, y: o.y };
    }
    /**
     * La orientación, para dibujar el mando sin tirones: quieta con la mano quieta y sin retraso en un tajo.
     * orientacion({ fino: true }), más quieta aún; como en puntero(), la hora puede ir delante.
     */
    orientacion(ahora, opciones) {
      if (typeof ahora === "object" && ahora) {
        opciones = ahora;
        ahora = void 0;
      }
      ahora ??= this.reloj();
      const q = this._orientacion(ahora, opciones);
      return !this._p ? q : gira(q, this._apartar(opciones?.fino ? "giroFino" : "giro", apartaGiro, q, ahora), 1);
    }
    _orientacion(ahora, opciones) {
      if (typeof ahora === "object" && ahora) {
        opciones = ahora;
        ahora = void 0;
      }
      ahora ??= this.reloj();
      const fino = !!opciones?.fino, f = fino ? this._gFino : this._g, K = fino ? PUNTERO.giroFino : PUNTERO.giro;
      if (!f) return this.pose?.q ?? [1, 0, 0, 0];
      const s = acotar(ahora - this._desfase - f.t, 0, ADELANTO_MAX), q = gira(f.q, f.w, K.cree * (1 - Math.exp(-s / K.cree)) / 1e3);
      const o = f.sale, dt = o ? ahora - o.t : -1;
      if (!o || dt > 250 || dt < -100) {
        f.sale = { t: ahora, q };
        return q;
      }
      if (dt > 0) {
        o.q = hacia(s >= ADELANTO_MAX ? o.q : gira(o.q, f.w, dt / 1e3), q, 1 - Math.exp(-dt / K.arrima));
        o.t = ahora;
      }
      return o.q;
    }
    /**
     * Dónde está la mano, en metros: { x derecha, y delante, z arriba }, y cero apuntando al centro. Es un modelo, no una medida:
     * sale de hacia dónde apunta el mando más un empujoncito cuando empujan de verdad, que se va solo en medio segundo.
     * Nunca pasa de 35 cm ni se va sola. Se pone a cero al centrar, en la pausa y al reconectar.
     */
    mano(ahora = this.reloj()) {
      const b = this._b, K = MANO;
      if (!b) return { x: 0, y: 0, z: 0 };
      const edad = ahora - this._desfase - b.t, s = acotar(edad, 0, ADELANTO_MAX) / 1e3, queda = Math.exp(-Math.max(0, edad - 150) / 200);
      const cero = Math.exp(-Math.max(0, ahora - this._desfase - b.desde) / 400), a = brazo(rotar(this.orientacion(ahora), [0, 1, 0]));
      const va = b.x.map((c, i) => (c + b.v[i] * s) * queda), o = b.sale, dt = o ? ahora - o.t : -1;
      if (!o || dt > 250 || dt < -100) b.sale = { t: ahora, x: va };
      else if (dt > 0) {
        const k = 1 - Math.exp(-dt / K.arrima);
        o.x = o.x.map((c, i) => c + k * (va[i] - c));
        o.t = ahora;
      }
      const p = a.map((c, i) => (c - b.cero[i] * cero) * queda + b.sale.x[i]), l = Math.hypot(...p), f = l > 1e-6 ? K.tope * Math.tanh(l / K.tope) / l : 1;
      return { x: p[0] * f, y: p[1] * f, z: p[2] * f };
    }
    get porSegundo() {
      const a = this.reloj();
      return this._llegadas.filter((t) => t > a - 1e3).length;
    }
    pulsado(boton) {
      return !!(this._mascara & 1 << BOTONES.indexOf(boton));
    }
    /** Ida y vuelta de verdad, en ms: cambia JUGANDO, espera a verlo en `marcas` y lo deja como estaba. */
    async medirRetraso() {
      if (!this.pose || !this.conectado) return null;
      const antes = this.pose.jugando, t0 = this.reloj();
      this.cola.poner(ordenes.jugando(!antes));
      const visto = await new Promise((r) => {
        const fuera = this.on("pose", (p) => {
          if (p.jugando !== antes) fin(this.reloj() - t0);
        });
        const tope = setTimeout(() => fin(null), 1500);
        const fin = (v) => {
          fuera();
          clearTimeout(tope);
          r(v);
        };
      });
      this.cola.poner(ordenes.jugando(antes));
      return visto;
    }
    /* --- lo que se le pide --- */
    _pedir(bytes, { clave = String(bytes[0]), recordar = false } = {}) {
      if (recordar) {
        this._recordadas.delete(clave);
        this._recordadas.set(clave, bytes);
      }
      if (bytes[0] >= 16 && bytes[0] <= 18) this._vibraHasta = this.reloj() + loQueVibra(bytes);
      if (!this._admite(bytes[0])) return this;
      this.cola.poner(bytes, clave);
      return this;
    }
    /** 'toque', 'tic', 'doble', 'exito', 'aviso' o 'error'. */
    vibrar(perfil = "toque") {
      return this._pedir(ordenes.vibrar(perfil));
    }
    /** Seguido, hasta 3 s. Con 0 ms se para. */
    vibrarLargo(ms, fuerza) {
      return this._pedir(ordenes.vibrarLargo(ms, fuerza));
    }
    /** Hasta 16 tramos [fuerza %, ms]. */
    vibrarPatron(tramos) {
      return this._pedir(ordenes.vibrarPatron(tramos));
    }
    /** Color y modo: 'fija', 'respira', 'parpadea' o 'destello'. */
    luz(color, modo, periodo) {
      return this._pedir(ordenes.luz(color, modo, periodo), { recordar: modo !== "destello" && modo !== 3 });
    }
    tono(hz, ms, volumen) {
      return this._pedir(ordenes.tono(hz, ms, volumen));
    }
    /** 'golpe', 'moneda', 'acierto', 'fallo', 'rodando', 'bolos' o 'calla'. */
    sonido(cualSonido) {
      return this._pedir(ordenes.sonido(cualSonido));
    }
    /** Con true avisa de soplidos y palmadas (eventos `soplido` y `palmada`), también al reconectar. Apagado hasta que se pide. */
    escuchar(si = true) {
      const b = ordenes.escuchar(si);
      if (si) return this._pedir(b, { recordar: true });
      this._recordadas.delete("50");
      this._pedir(b);
      this._soplar(false, 0, false);
      return this;
    }
    /** Línea 0 la grande, 1 la pequeña. Vacío la borra. */
    texto(linea, texto) {
      const b = ordenes.texto(linea, texto);
      return this._pedir(b, { clave: `64.${b[2]}`, recordar: true });
    }
    color(c) {
      return this._pedir(ordenes.color(c), { recordar: true });
    }
    /** Qué botones de pantalla se ven: de la página Más: ['1', '2', '+', '-'] o la máscara. */
    botones(cuales) {
      return this._pedir(ordenes.botones(cuales), { recordar: true });
    }
    /** Un botón del juego en la pantalla del mando, de 1 a 4. Sin texto se quita. */
    botonPropio(id, texto) {
      const b = ordenes.botonPropio(id, texto);
      return this._pedir(b, { clave: `67.${b[2]}`, recordar: true });
    }
    /**
     * Qué páginas enseña el mando y en cuál empieza: paginas({ empieza: 'cuatro', deja: ['cuatro', 'panel'] }).
     * Con una sola no se desliza; paginas() las deja todas. Ver PAGINAS.
     */
    paginas(cuales) {
      return this._pedir(ordenes.paginas(cuales), { recordar: true });
    }
    /** Lo que pone en un botón en vez de su letra: letrero('a', 'Saltar'). Vacío la devuelve. */
    letrero(boton, texto) {
      const b = ordenes.letrero(boton, texto);
      return this._pedir(b, { clave: `70.${b[2]}`, recordar: true });
    }
    jugador(n) {
      return this._pedir(ordenes.jugador(n), { recordar: true });
    }
    /** Apaga la pantalla del mando, o la enciende. Se repone al reconectar, salvo que lo despierte la persona. */
    duerme(si = true) {
      const b = ordenes.duerme(si);
      if (si) return this._pedir(b, { recordar: true });
      this._recordadas.delete("71");
      this._alDespertar = this.reloj();
      return this._pedir(b);
    }
    /**
     * Deja una nota en lo que graba el Kode, hasta 16 bytes: nota('hoyo 3'). La clase es 'texto', 'empieza' o 'acaba' (una ronda), 'marca'
     * (la persona ha marcado algo) o 'esperaba' (lo que el juego esperaba que hiciera). Devuelve si sale hacia el mando: false sin conexión,
     * con uno simulado o si van más de 5 en un segundo. Las tiradas se cuentan en `notasTiradas`, que va también en el diagnóstico 'enlace'.
     */
    nota(texto, clase) {
      const b = ordenes.nota(texto, clase), t = this.reloj();
      if (!this.conectado || this.simulado) return false;
      this._notas = this._notas.filter((x) => t - x < 1e3);
      if (this._notas.length >= NOTAS_POR_SEGUNDO || !this.cola.ponerLuego(() => b, () => {
        this.notasTiradas++;
      })) {
        this.notasTiradas++;
        return false;
      }
      this._notas.push(t);
      return true;
    }
    /** Hacia donde apunta ahora es el centro. */
    centrar() {
      this._b = null;
      return this._pedir(ordenes.centrar());
    }
    /** Con true, nada se recalibra. */
    jugando(si) {
      return this._pedir(ordenes.jugando(si), { recordar: true });
    }
    calibrar(desdeCero) {
      return this._pedir(ordenes.calibrar(desdeCero));
    }
    /**
     * Para una página de pruebas: cómo están los sensores. 'nada' (0), 'resumen' (1, dos veces por segundo) o 'crudo' (2, además
     * cada lectura, 25 por segundo). Llega por el evento `diagnostico` y queda en `ultimoDiagnostico`. Se repone al reconectar.
     */
    diagnostico(modo = "resumen") {
      const b = ordenes.diagnostico(modo);
      if (b[2]) return this._pedir(b, { recordar: true });
      this._recordadas.delete("96");
      return this._pedir(b);
    }
    /** Pide las últimas líneas del registro del mando: llegan de una en una como `diagnostico` de clase 'texto'. */
    registro() {
      if (!this._saludado) this._quiereRegistro = true;
      return this._pedir(ordenes.registro());
    }
    /**
     * La corrección del acelerómetro que guarda el Kode: lo bueno = (crudo - sesgo) · escala. `await acelerometro()` la lee,
     * `await acelerometro({ sesgo, escala })` la guarda y `await acelerometro(null)` la borra. Devuelve { resultado, clave, texto,
     * puesta, sesgo, escala }, con lo que queda puesto; mira `clave`: 'leida', 'guardada' y 'borrada' es que ha ido bien.
     * Falla, con un mensaje para enseñar, si no hay mando, si su app es antigua o si no contesta en 2 s.
     */
    acelerometro(correccion) {
      let bytes;
      try {
        bytes = ordenes.acelerometro(correccion);
      } catch (e) {
        return Promise.reject(e);
      }
      const una = (this._turnoAcel ?? Promise.resolve()).then(() => this._preguntarAcel(bytes));
      this._turnoAcel = una.catch(() => {
      });
      return una;
    }
    _preguntarAcel(bytes) {
      const vale = bytes[0] === 99 ? [2, 4, 5, 6] : bytes[1] ? [1, 3, 4, 5, 6] : [0, 6], ANTIGUA = "La app del Kode es antigua: actualízala para corregir el acelerómetro";
      return new Promise((bien, mal) => {
        if (this.grabado) {
          mal(new Error("Es una grabación: no hay un Kode que conteste"));
          return;
        }
        if (!this.conectado) {
          mal(new Error("El mando no está conectado"));
          return;
        }
        const fuera = [], fin = (como, que) => {
          clearTimeout(tope);
          fuera.forEach((f) => f());
          como(que);
        };
        const tope = setTimeout(() => fin(mal, new Error(this._saludado ? "El Kode no contesta: puede que su app sea antigua. Actualízala o prueba otra vez" : "El Kode no contesta: prueba otra vez")), 2e3);
        const manda = () => {
          if (this._admite(bytes[0])) this.cola.poner(bytes, "acelerometro");
          else fin(mal, new Error(ANTIGUA));
        };
        fuera.push(this.on("adios", () => fin(mal, new Error("El mando se ha desconectado"))), this.on("diagnostico", (d) => {
          if (d.clase !== "acelerometro" || d.resultado <= 6 && !vale.includes(d.resultado)) return;
          const { resultado, clave, texto, puesta, sesgo, escala } = d;
          fin(bien, { resultado, clave, texto, puesta, sesgo, escala });
        }));
        if (this._saludado) manda();
        else {
          const f = this.on("hola", () => {
            f();
            manda();
          });
          fuera.push(f);
        }
      });
    }
    /** 'mando', 'camara' o 'volante', y los grados del centro al borde. */
    agarre(cualAgarre, grados) {
      const b = ordenes.agarre(cualAgarre, grados);
      this.agarreActual = Object.keys(AGARRES)[b[2]];
      return this._pedir(b, { recordar: true });
    }
    /* --- grabar --- */
    get grabando() {
      return !!this._grabacion;
    }
    /** Empieza a guardar lo que manda el mando, byte a byte y con su hora. Otra llamada empieza de nuevo. */
    grabar() {
      const t0 = this.reloj(), agarre = this._recordadas.get("83");
      this._grabacion = { t0, datos: { formato: FORMATO, version: 1, protocolo: VERSION, nombre: this.nombre, agarre: this.agarreActual, grados: agarre ? agarre[3] : 20, dura: 0, paquetes: [] } };
      for (const c of [this._crudos.hola, this._crudos.pagina, this._crudos.guia, this._crudos.dormido, this._crudos.sensores, this._crudos.brujula, this._crudos.enlace]) if (c && this.conectado) this._grabacion.datos.paquetes.push([0, c]);
      for (const id of this._propios) this._apuntar(t0, Uint8Array.of(4, id, 1));
      if (this.dedo.apoyado) this._apuntar(t0, paqueteDedo(this.dedo));
      return this;
    }
    /** Deja de grabar y devuelve la grabación, lista para JSON.stringify; null si no se estaba grabando. */
    parar() {
      const g = this._grabacion;
      if (!g) return null;
      this._grabacion = null;
      g.datos.dura = redondo(this.reloj() - g.t0);
      return g.datos;
    }
    _apuntar(llegada, bytes, que) {
      const g = this._grabacion, t = Math.max(0, redondo(llegada - g.t0));
      g.datos.paquetes.push(que ? [t, "", que] : [t, aBase64(bytes)]);
    }
    /* --- ir y venir --- */
    _entra(escribir) {
      if (this._grabacion && !this.conectado) this._apuntar(this.reloj(), null, "vuelve");
      this.conectado = true;
      this.cola.arrancar(escribir);
      for (const [clave, bytes] of this._recordadas) if (this._admite(bytes[0])) this.cola.poner(bytes, clave);
    }
    _sale(volvera) {
      const estaba = this.conectado;
      this._quiereRegistro = false;
      this.conectado = false;
      this.cola.parar();
      if (estaba && this._grabacion) this._apuntar(this.reloj(), null, volvera ? "corte" : "adios");
      this._soltarTodo();
      if (estaba) this._emitir("adios", { volvera });
    }
    /** Que no se quede nada pulsado para siempre. Cada cosa avisa una vez. */
    _soltarTodo() {
      if (this.pose) this.pose = { ...this.pose, pausa: false, mascara: 0, botones: Object.fromEntries(BOTONES.map((b) => [b, false])) };
      this._dedoCambia({ ...this.dedo, apoyado: false }, true);
      this._pulsar(0, this._t ?? 0, true);
      for (const id of [...this._propios]) this._panelCambia(id, false, true);
      this._pausar(false, true);
      this._soplar(false, 0, true);
      this._calibrar(SIN_GUIA, true);
      this._sueno(false, false, true);
      delete this._crudos.guia;
      delete this._crudos.dormido;
    }
    desconectar() {
      this._sale(false);
    }
  }
  const mandos = [];
  const hayBluetooth = () => typeof navigator !== "undefined" && !!navigator.bluetooth;
  const plazo = (promesa, ms) => {
    let t;
    return Promise.race([promesa, new Promise((_, no) => {
      t = setTimeout(() => no(new Error("tarda demasiado")), ms);
    })]).finally(() => clearTimeout(t));
  };
  class MandoBluetooth extends Mando {
    constructor(aparato, opciones) {
      super({ nombre: aparato.name || "Kode", ...opciones });
      this.aparato = aparato;
      this._quiere = true;
      this._volviendo = false;
      this._vuelta = 0;
      this.perdido = false;
      this.ultimoFallo = null;
      this._alAviso = (e) => this.recibir(e.target.value);
      this._alCorte = () => {
        this._soltar();
        this._sale(this._quiere);
        if (this._quiere && this._listo) this._volver();
      };
      aparato.addEventListener("gattserverdisconnected", this._alCorte);
    }
    _soltar() {
      this._estado?.removeEventListener("characteristicvaluechanged", this._alAviso);
      this._estado = null;
    }
    async _abrir() {
      const gatt = this.aparato.gatt, vuelta = this._vuelta, sigue = () => {
        if (vuelta !== this._vuelta) throw new Error("lo abre otro intento");
      };
      await plazo(gatt.connect(), 12e3);
      sigue();
      const s = await plazo(gatt.getPrimaryService(SERVICIO), 8e3);
      const [estado, mandar] = [await plazo(s.getCharacteristic(ESTADO), 5e3), await plazo(s.getCharacteristic(ORDEN), 5e3)];
      sigue();
      this._soltar();
      this._limpiar();
      this._estado = estado;
      estado.addEventListener("characteristicvaluechanged", this._alAviso);
      await plazo(estado.startNotifications(), 5e3);
      sigue();
      if (!gatt.connected) throw new Error("se ha cortado");
      this._listo = true;
      this.perdido = false;
      this.ultimoFallo = null;
      this._entra((b, conRespuesta) => plazo(
        conRespuesta || !mandar.properties.writeWithoutResponse ? mandar.writeValueWithResponse(b) : mandar.writeValueWithoutResponse(b),
        4e3
      ));
    }
    _cortar() {
      this._soltar();
      try {
        this.aparato.gatt.disconnect();
      } catch {
      }
    }
    async _volver() {
      if (this._volviendo) return;
      this._volviendo = true;
      const vuelta = this._vuelta, mia = () => this._quiere && vuelta === this._vuelta;
      for (let n = 0; mia(); n++) {
        await new Promise((r) => setTimeout(r, Math.min(300 * 2 ** n, 4e3)));
        if (!mia()) break;
        try {
          await this._abrir();
          break;
        } catch (e) {
          if (!mia()) break;
          this.ultimoFallo = e;
          this._cortar();
          if (/no longer in range/i.test(e?.message ?? "")) await this._buscar(mia);
        }
      }
      if (vuelta !== this._vuelta) return;
      this._volviendo = false;
      if (this._quiere && !this.conectado) this._volver();
    }
    async _buscar(mia) {
      const d = this.aparato;
      if (typeof d.watchAdvertisements === "function") {
        const fin = new AbortController();
        let oye;
        try {
          const visto = new Promise((si) => {
            oye = () => si(true);
            d.addEventListener("advertisementreceived", oye);
          });
          await plazo(d.watchAdvertisements({ signal: fin.signal }), 4e3);
          await plazo(visto, 8e3);
          return;
        } catch {
        } finally {
          d.removeEventListener("advertisementreceived", oye);
          fin.abort();
        }
      }
      if (mia() && !this.perdido) {
        this.perdido = true;
        this._emitir("perdido", {});
      }
    }
    /** Deja el reintento que hubiera, esté como esté, y lo abre de nuevo. Lo llama conectar() al elegir uno que ya estaba y se había ido. */
    async reabrir(aparato = this.aparato) {
      this._vuelta++;
      this._quiere = true;
      this._volviendo = true;
      this._cortar();
      if (aparato !== this.aparato) {
        this.aparato.removeEventListener("gattserverdisconnected", this._alCorte);
        this.aparato = aparato;
        aparato.addEventListener("gattserverdisconnected", this._alCorte);
      }
      const vuelta = this._vuelta;
      for (let n = 0; ; n++) {
        try {
          await this._abrir();
          break;
        } catch (e) {
          if (vuelta !== this._vuelta) throw e;
          this.ultimoFallo = e;
          this._cortar();
          if (n >= 2 || !this._quiere) {
            this._volviendo = false;
            if (this._quiere) this._volver();
            throw e;
          }
        }
      }
      this._volviendo = false;
      if (this._quiere && !this.conectado) this._volver();
      return this;
    }
    desconectar() {
      this._quiere = false;
      this._vuelta++;
      this._volviendo = false;
      this._soltar();
      this._sale(false);
      this.aparato.removeEventListener("gattserverdisconnected", this._alCorte);
      try {
        this.aparato.gatt.disconnect();
      } catch {
      }
      const i = mandos.indexOf(this);
      if (i >= 0) mandos.splice(i, 1);
    }
  }
  async function conectar({ bluetooth = globalThis.navigator?.bluetooth, ...opciones } = {}) {
    if (!bluetooth) throw Object.assign(new Error("Este navegador no tiene Web Bluetooth: usa Chrome o Edge."), { name: "SinBluetooth" });
    const aparato = await bluetooth.requestDevice({ filters: [{ services: [SERVICIO] }] });
    const ya = mandos.find((m) => m.aparato === aparato || m.aparato.id === aparato.id);
    if (ya) return ya.conectado ? ya : ya.reabrir(aparato);
    const mando = new MandoBluetooth(aparato, opciones);
    for (let n = 0; ; n++) {
      try {
        await mando._abrir();
        break;
      } catch (e) {
        if (n >= 2) {
          mando.desconectar();
          throw e;
        }
        mando._soltar();
        try {
          aparato.gatt.disconnect();
        } catch {
        }
      }
    }
    mandos.push(mando);
    return mando;
  }
  const pantallaNueva = () => ({ textos: ["", ""], color: null, luz: null, botones: 960, propios: {}, jugador: 0, pagina: "accion", paginas: [...PAGINAS], letreros: {} });
  function pintar(p, o, d) {
    const texto = () => new TextDecoder().decode(d.slice(1));
    if (o === 32) p.luz = { color: [d[0], d[1], d[2]], modo: d[3], periodo: d[4] | d[5] << 8 };
    else if (o === 64) p.textos[d[0]] = texto();
    else if (o === 65) p.color = [...d];
    else if (o === 66) p.botones = d[0] | d[1] << 8;
    else if (o === 67) {
      if (d.length > 1) p.propios[d[0]] = texto();
      else delete p.propios[d[0]];
    } else if (o === 68) p.jugador = d[0];
    else if (o === 69) {
      p.paginas = PAGINAS.filter((_, i) => !d[1] || d[1] & 1 << i);
      p.pagina = PAGINAS[d[0]];
    } else if (o === 70) {
      if (d.length > 1) p.letreros[BOTONES[d[0]]] = texto();
      else delete p.letreros[BOTONES[d[0]]];
    }
  }
  const suave = (s) => s * s * (3 - 2 * s);
  const SIM_FORMA = [1.06, 0.95, 1];
  const SIM_SESGO = [0.42, -0.31, 0.18];
  function apertura(R) {
    if (!R) return 0;
    const p = (i, j) => (i === j ? 1 : 0) - R[i][0] * R[j][0] - R[i][1] * R[j][1] - R[i][2] * R[j][2], [a, b, c, d, e, f] = [p(0, 0), p(1, 1), p(2, 2), p(0, 1), p(0, 2), p(1, 2)];
    const m = (a + b + c) / 3, r = Math.sqrt(((a - m) ** 2 + (b - m) ** 2 + (c - m) ** 2 + 2 * (d * d + e * e + f * f)) / 6);
    if (r < 1e-9) return Math.max(0, m);
    const A = (a - m) / r, B = (b - m) / r, C = (c - m) / r, D = d / r, E = e / r, F = f / r, det = A * (B * C - F * F) - D * (D * C - F * E) + E * (D * F - B * E);
    return Math.max(0, m + 2 * r * Math.cos(Math.acos(acotar(det / 2, -1, 1)) / 3 + 2 * Math.PI / 3));
  }
  const BRAZO = 0.65;
  class MandoSimulado extends Mando {
    constructor({ porSegundo = 100, auto = true, perdida = 0, temblor = 0, nombre = "Mando de prueba", conPaginas = true, conDiagnostico = conPaginas, conOido = conPaginas, conGuia = conPaginas, conDuerme = conPaginas, ...resto } = {}) {
      const propio = { t: 0 };
      super({ nombre, ...auto ? {} : { reloj: () => propio.t }, ...resto });
      this.simulado = true;
      this._propio = propio;
      this._cada = 1e3 / porSegundo;
      this.perdida = perdida;
      this.temblor = temblor;
      this.pide = { yaw: 0, pitch: 0, roll: 0 };
      this.saludSimulada = 0;
      this.recibidas = [];
      this.pantalla = pantallaNueva();
      this._tiene = conPaginas;
      this._toca = null;
      this._aDedo = 0;
      this._botones = 0;
      this._num = 0;
      this._id = 0;
      this._ms = 1e3;
      this._mano = { yaw: 0, pitch: 0, roll: 0 };
      this._centro = { yaw: 0, pitch: 0 };
      this._vecesCentrado = 0;
      this._borde = 20;
      this._juega = false;
      this._calibra = 0;
      this._pide = 0;
      this._cuerpo = [];
      this.ruido = 0;
      this._qAntes = null;
      this._pAntes = null;
      this._vAntes = [0, 0, 0];
      this._guion = null;
      this._brazo = false;
      this._pico = null;
      this._azar = 12345;
      this._aHola = 0;
      this._acel = null;
      this._enlace = { motivo: 0, cortes: 0, enviadas: 0, tiradas: 0, ms: 0 };
      this._conDiag = conDiagnostico;
      this._fallo = "nada";
      this._sim = { R: null, n: 0, lecturas: 0, perdidas: 0, errores: 0, desborda: 0, quieto: 0, sinCuadrar: 0, calibrando: 0, seq: 0 };
      this._conGuia = conGuia;
      this._conOido = conOido;
      this._sopla = false;
      this._idOido = 0;
      this._calibra = this._guiaDura = this._guiaFin = this._guiaRes = 0;
      this._apunta = false;
      this._conDuerme = conDuerme;
      this._apagado = false;
      this._tapa = 0;
      this._tapaDedo = false;
      this.encender(auto);
    }
    encender(auto = true) {
      this._limpiar();
      this._escucha = this._sopla = false;
      this._olvidaGuia();
      this._entra(async (b) => this._obedece(b));
      this._aHola = 0;
      this._auto = auto;
      Object.assign(this._enlace, { enviadas: 0, tiradas: 0, ms: 0 });
      this._modoDiag = 0;
      this._aDiag = 0;
      this._aCrudo = 0;
      if (!auto) return;
      let antes = this.reloj();
      this._reloj = setInterval(() => {
        const ahora = this.reloj();
        if (ahora - antes > 300) antes = ahora - this._cada;
        while (ahora - antes >= this._cada) {
          antes += this._cada;
          this._paso(this._cada);
        }
      }, 5);
    }
    /** Un corte de radio; `ms` después vuelve. */
    cortar(ms = 0) {
      if (this.conectado) {
        this._enlace.motivo = 8;
        this._enlace.cortes = Math.min(255, this._enlace.cortes + 1);
      }
      clearInterval(this._reloj);
      this._sale(ms > 0);
      this._guion?.fin();
      this._guion = null;
      this._botones = 0;
      this._toca = null;
      this._pide = 0;
      this._cuerpo = [];
      this._escucha = this._sopla = this._apagado = this._tapaDedo = false;
      this._tapa = 0;
      this._olvidaGuia();
      if (ms) setTimeout(() => this.encender(this._auto), ms);
    }
    desconectar() {
      clearInterval(this._reloj);
      this._quitarRaton?.();
      this._sale(false);
    }
    avanzar(ms) {
      for (let t = 0; t < ms - 1e-6; t += this._cada) {
        this._propio.t += this._cada;
        this._paso(this._cada);
      }
    }
    /** Dormido, cualquier botón o toque lo despierta, y ese no llega al juego. */
    pulsar(b) {
      const m = 1 << BOTONES.indexOf(b);
      if (this._apagado) {
        this._tapa |= m;
        this._apagar(false);
      }
      this._botones |= m;
    }
    soltar(b) {
      const m = ~(1 << BOTONES.indexOf(b));
      this._botones &= m;
      this._tapa &= m;
    }
    _apagar(si) {
      if (!this._conDuerme || si === this._apagado) return;
      if (si) {
        this.levantarDedo();
        this._tapa = this._botones;
      }
      this._apagado = si;
      this._decirDormido();
    }
    _decirDormido() {
      if (this._conDuerme) this._llega(Uint8Array.of(16, this._apagado ? 1 : 0));
    }
    /** Un paso: el cuerpo entero se mueve `largo` metros en `dura` ms, y el pie da en el suelo con `golpe` g. */
    darPaso(sentido = "adelante", { largo = 0.55, dura = 750, golpe = 0.3 } = {}) {
      const d = { adelante: [0, 1], atras: [0, -1], derecha: [1, 0], izquierda: [-1, 0] }[sentido];
      if (!d) throw new TypeError(`paso: no existe «${sentido}»`);
      this._cuerpo.push({ t: 0, d, largo, dura, golpe });
    }
    /** Una estocada: el brazo va al frente y vuelve, con los pies quietos. */
    estocar({ largo = 0.5, dura = 260 } = {}) {
      this._cuerpo.push({ t: 0, d: [0, 1], largo, dura, golpe: 0 }, { t: -dura - 80, d: [0, -1], largo, dura: dura * 1.6, golpe: 0 });
    }
    _empujeCuerpo(dt) {
      const e = [0, 0, 0];
      for (const c of this._cuerpo) {
        if ((c.t += dt) < 0 || c.t > c.dura + 60) continue;
        const u = Math.min(1, c.t / c.dura), a = (60 * u - 180 * u * u + 120 * u ** 3) * c.largo / (c.dura / 1e3) ** 2 / 9.81;
        e[0] += c.d[0] * a;
        e[1] += c.d[1] * a;
        if (c.golpe) {
          const h = (c.t - c.dura * 0.8) / 25;
          e[2] += c.golpe * Math.exp(-h * h) - 0.25 * c.golpe * Math.sin(Math.PI * u);
        }
      }
      this._cuerpo = this._cuerpo.filter((c) => c.t <= c.dura + 60);
      if (this.ruido) for (let i = 0; i < 3; i++) e[i] += this.ruido * (this._random() + this._random() + this._random() - 1.5) * 2;
      return e;
    }
    /** Como mantener el rojo 4 s: pausa pedida, y `ms` después ya ha calibrado y centrado. */
    pedirPausa(ms = 2500) {
      this._apagar(false);
      this._pide = ms;
      this._empiezaGuia(ms);
    }
    /** Como mantener «Saltar» en el Kode. */
    saltarCalibracion() {
      if (this._calibra <= 0) return;
      this._calibra = 0;
      this._guiaFin = 2;
      if (this._pide > 0) this._pide = 1e-3;
      else this._apunta = true;
    }
    /** Al cortarse: la calibración sigue donde iba, como en el Kode, y al volver se cuenta otra vez. */
    _olvidaGuia() {
      this._guiaDicha = null;
      this._aGuia = 0;
      if (!(this._guiaRes > 0)) this._guiaFin = 0;
    }
    _empiezaGuia(ms) {
      this._calibra = this._guiaDura = ms;
      this._guiaFin = this._guiaRes = 0;
      this._apunta = false;
    }
    /** Lo que tendría pintado el Kode: al cambiar, y cada segundo mientras guía por si se pierde uno. */
    _guiar(dt) {
      if (this._guiaRes > 0 && (this._guiaRes -= dt) <= 0) this._apunta = true;
      if (this._apunta && (this._juega || this._botones & ~this._tapa & 1)) this._apunta = false;
      const va = this._calibra > 0 ? acotar(1 - this._calibra / this._guiaDura, 0, 0.99) : null, activa = va !== null || this._guiaRes > 0 || this._apunta;
      const b = [7, activa ? 1 : 0, va !== null ? 1 + Math.floor(va * 3) : this._apunta ? 4 : 0, va !== null && this._fallo === "iman" ? 2 : 0, va === null ? 255 : Math.round(va * 100), this._guiaFin];
      if (!this._guiaDicha && !activa) return;
      if (this._conGuia && (`${b}` !== this._guiaDicha || (this._aGuia -= dt) <= 0)) {
        this._guiaDicha = `${b}`;
        this._aGuia = activa ? 1e3 : 5e3;
        this._llega(Uint8Array.from(b));
      }
    }
    _centrarYa() {
      this._vecesCentrado = this._vecesCentrado + 1 & 7;
      if (!this.conRaton) this._centro = { yaw: this._mano.yaw, pitch: this._mano.pitch };
      this._qAntes = this._pAntes = null;
      this._vAntes = [0, 0, 0];
      if (this.saludSimulada === 1) this.saludSimulada = 0;
    }
    /** Desliza hasta otra página, si el juego la deja. Los botones de `pulsar` valen en todas. */
    pasarPagina(nombre) {
      if (!this._tiene || !this.pantalla.paginas.includes(nombre) || nombre === this.pantalla.pagina) return;
      this.levantarDedo();
      this.pantalla.pagina = nombre;
      this._decirPagina();
    }
    _decirPagina() {
      if (this._tiene) this._llega(Uint8Array.of(6, PAGINAS.indexOf(this.pantalla.pagina)));
    }
    /** Un dedo en la página Panel, de -1 a 1. Otra llamada lo mueve; en otra página no hace nada. */
    tocarDedo(x, y) {
      if (this._apagado) {
        this._apagar(false);
        this._tapaDedo = true;
      }
      if (this._tapaDedo) return;
      if (!this._tiene || this.pantalla.pagina !== "panel") return;
      const nuevo = !this._toca;
      this._toca = { x, y, apoyado: true };
      this._botones |= TOQUE;
      if (nuevo) {
        this._aDedo = 1e3 / 60;
        this._llega(paqueteDedo(this._toca));
      }
    }
    levantarDedo() {
      this._tapaDedo = false;
      if (!this._toca) return;
      const d = this._toca;
      this._toca = null;
      this._botones &= ~TOQUE;
      this._llega(paqueteDedo({ ...d, apoyado: false }));
    }
    /** Un botón propio del juego, como si se tocara en la pantalla. */
    tocarPanel(id, pulsado) {
      if (this._apagado) {
        if (pulsado) this._apagar(false);
        return;
      }
      this._llega(Uint8Array.of(4, id, pulsado ? 1 : 0));
    }
    /** Empieza o deja de soplar; `fuerza` de 0 a 100. Sin `escuchar(true)` no lo oye nadie. */
    soplar(si = true, fuerza = 80) {
      if (!this._escucha || si === this._sopla) return;
      this._sopla = si;
      this._decirOido(si ? 1 : 2, si ? fuerza : 0);
    }
    /** Una palmada. Soplando no se oye, como en el Kode. */
    palmear(fuerza = 60) {
      if (this._escucha && !this._sopla) this._decirOido(3, fuerza);
    }
    _decirOido(tipo, fuerza) {
      const b = Uint8Array.of(14, this._idOido = this._idOido + 1 & 255, tipo, acotar(Math.round(fuerza), 0, 100));
      for (let i = 0; i < 3; i++) this._llega(b);
    }
    /**
     * Poses programadas: [{ ms, yaw, pitch, roll, pulsa, suelta }], con `ms` desde el principio.
     * Entre dos poses se pasa suave; `pulsa` y `suelta` son nombres de botón. La promesa acaba con la última.
     */
    programar(cuadros) {
      this._guion?.fin();
      return new Promise((fin) => {
        const botones = cuadros.filter((c) => c.pulsa || c.suelta);
        const poses = [{ ms: 0, ...this._mano }];
        for (const c of cuadros) {
          const u = poses[poses.length - 1];
          if ("yaw" in c || "pitch" in c || "roll" in c) poses.push({ ms: c.ms, yaw: c.yaw ?? u.yaw, pitch: c.pitch ?? u.pitch, roll: c.roll ?? u.roll });
        }
        this._guion = { t: 0, botones, poses, dura: Math.max(...cuadros.map((c) => c.ms)), fin };
      });
    }
    /**
     * Un lanzamiento de bolos entero, con A. `fuerza` y `efecto` en °/s, `desvio` en grados a la derecha,
     * `suelta` de 0 a 1 es cuándo se abre la mano en el recorrido hacia delante; `atras` la abre yendo hacia atrás.
     */
    balancear({ fuerza = 450, desvio = 0, efecto = 0, suelta = 0.6, atras = false } = {}) {
      const sube = atras ? 1.5 * 100 / fuerza * 1e3 : 420, baja = 1.5 * 140 / fuerza * 1e3;
      const c = [{ ms: 60, pulsa: "a" }, { ms: 120, pitch: 0 }, { ms: 120 + sube, pitch: -100, yaw: desvio }];
      if (atras) return this.programar([...c, { ms: 120 + sube * 0.5, suelta: "a" }, { ms: 700 + sube, pitch: 0, yaw: 0 }]);
      const t = 120 + sube;
      return this.programar([
        ...c,
        { ms: t + baja * suelta, suelta: "a" },
        { ms: t + baja, pitch: 40, roll: efecto / 1.5 * baja / 1e3 },
        { ms: t + baja + 500, pitch: 0, yaw: 0, roll: 0 }
      ]);
    }
    /** Un gesto a mano, tres veces como el de verdad. */
    gesto({ tipo = "golpe", direccion = 90, fuerza = 400, efecto = 0 } = {}) {
      const n = Number(Object.keys(GESTOS).find((k) => GESTOS[k] === tipo));
      const b = new DataView(new ArrayBuffer(12));
      b.setUint8(0, 2);
      b.setUint8(1, this._id = this._id + 1 & 255);
      b.setUint8(2, n);
      b.setInt16(4, Math.round(direccion * 10), true);
      b.setUint16(6, acotar(Math.round(n === 2 || n === 3 ? fuerza * 1e3 : fuerza), 0, 65535), true);
      b.setInt16(8, acotar(Math.round(efecto), -32768, 32767), true);
      b.setUint16(10, Math.round(this._ms) & 65535, true);
      for (let i = 0; i < 3; i++) this._llega(b);
    }
    /**
     * Ratón y teclado. Mover apunta; el botón (o espacio) es A: mantenlo, tira hacia atrás, empuja hacia delante y suelta.
     * Q y E giran la muñeca durante el balanceo. Flechas, la cruceta; B, X, Y, L, R, 1, 2, + y −, los suyos; Escape, HOME;
     * Intro, un lanzamiento normal hecho solo. Con `escuchar(true)`, S mantenida es soplar y P una palmada.
     */
    usarRaton(donde = window) {
      let x = 0, y = 0, x0 = 0, y0 = 0, efecto = 0;
      const alto = () => window.innerHeight, enBoton = (e) => e.target?.closest?.("button, a, input, select, label");
      const mover = () => {
        if (this._guion) return;
        const t = Math.tan(this._borde / G);
        this.pide.yaw = this._brazo ? (x - x0) * 30 : Math.atan(x * t) * G;
        this.pide.pitch = this._brazo ? (y - y0) * 110 : Math.atan2(y * t, Math.hypot(1, x * t)) * G;
        this.pide.roll = efecto && this._brazo ? efecto * acotar((y - y0) * 70 + 60, 0, 130) : 0;
      };
      const coger = () => {
        if (this._brazo) return;
        this._brazo = true;
        x0 = x;
        y0 = y;
        this.pulsar("a");
        mover();
      };
      const soltarA = () => {
        this.soltar("a");
        setTimeout(() => {
          this._brazo = false;
          mover();
        }, 260);
      };
      const teclas = { ArrowUp: "arriba", ArrowDown: "abajo", ArrowLeft: "izquierda", ArrowRight: "derecha", b: "b", x: "x", y: "y", l: "l", r: "r", 1: "1", 2: "2", "+": "+", "-": "-", Escape: "home" };
      const oir = {
        pointermove: (e) => {
          x = e.clientX / window.innerWidth * 2 - 1;
          y = 1 - e.clientY / alto() * 2;
          mover();
        },
        pointerdown: (e) => {
          if (!enBoton(e)) {
            if (e.button === 0) coger();
            else if (e.button === 2) this.pulsar("b");
          }
        },
        pointerup: (e) => {
          if (e.button === 2) this.soltar("b");
          else if (this.pulsado("a") || this._brazo) soltarA();
        },
        contextmenu: (e) => {
          if (!enBoton(e)) e.preventDefault();
        },
        keydown: (e) => {
          if (e.repeat || enBoton(e) && (e.key === " " || e.key === "Enter")) return;
          const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
          if (k === " ") {
            coger();
            e.preventDefault();
          } else if (k === "Enter") {
            if (!this._guion) this.balancear();
          } else if (k === "s") this.soplar(true);
          else if (k === "p") this.palmear();
          else if (k === "q" || k === "e") {
            efecto = k === "q" ? -1 : 1;
            mover();
          } else if (teclas[k]) {
            this.pulsar(teclas[k]);
            if (k.startsWith("Arrow")) e.preventDefault();
          }
        },
        keyup: (e) => {
          const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
          if (k === " ") {
            if (this._brazo) soltarA();
          } else if (k === "s") this.soplar(false);
          else if (k === "q" || k === "e") {
            efecto = 0;
            mover();
          } else if (teclas[k]) this.soltar(teclas[k]);
        },
        blur: () => {
          this._botones = 0;
          this._brazo = false;
          efecto = 0;
          this.soplar(false);
        }
      };
      for (const [ev, fn] of Object.entries(oir)) (ev === "blur" ? window : donde).addEventListener(ev, fn);
      this.conRaton = true;
      this._quitarRaton = () => {
        for (const [ev, fn] of Object.entries(oir)) (ev === "blur" ? window : donde).removeEventListener(ev, fn);
        this.conRaton = false;
      };
      return this._quitarRaton;
    }
    _random() {
      this._azar = this._azar * 1103515245 + 12345 & 2147483647;
      return this._azar / 2147483647;
    }
    _llega(v) {
      const copia = v instanceof Uint8Array ? v.slice() : new Uint8Array(v.buffer.slice(0)), tira = this.perdida && this._random() < this.perdida;
      if (copia[0] === 1) this._enlace[tira ? "tiradas" : "enviadas"]++;
      if (tira) return;
      if (this.temblor && this._auto) setTimeout(() => this.conectado && this.recibir(copia), this._random() * this.temblor);
      else this.recibir(copia);
    }
    _paso(dt) {
      const s = dt / 1e3, m = this._mano, g = this._guion;
      this._ms += dt;
      this._enlace.ms += dt;
      if (g) {
        g.t += dt;
        while (g.botones.length && g.botones[0].ms <= g.t) {
          const c2 = g.botones.shift();
          if (c2.pulsa) this.pulsar(c2.pulsa);
          if (c2.suelta) this.soltar(c2.suelta);
        }
        const n = g.poses.findIndex((p) => p.ms >= g.t), i = Math.max(1, n < 0 ? g.poses.length - 1 : n), a = g.poses[i - 1], b2 = g.poses[i];
        if (b2) {
          const k = suave(acotar((g.t - a.ms) / (b2.ms - a.ms || 1), 0, 1));
          for (const e of ["yaw", "pitch", "roll"]) m[e] = a[e] + (b2[e] - a[e]) * k;
        }
        if (g.t >= g.dura) {
          this._guion = null;
          Object.assign(this.pide, m);
          g.fin();
        }
      } else {
        const k = 1 - Math.exp(-dt / 25);
        for (const e of ["yaw", "pitch", "roll"]) m[e] += (this.pide[e] - m[e]) * k;
      }
      const q = desdeAngulos(m.yaw - this._centro.yaw, m.pitch, m.roll);
      const d = this._qAntes ? qmul(qconj(this._qAntes), q) : [1, 0, 0, 0];
      const giro = [1, 2, 3].map((i) => 2 * Math.sign(d[0] || 1) * d[i] / s * G);
      const pos = rotar(q, [0, BRAZO, 0]), vel = this._pAntes ? pos.map((c2, i) => (c2 - this._pAntes[i]) / s) : [0, 0, 0];
      const empuje = vel.map((c2, i) => acotar((c2 - this._vAntes[i]) / s / 9.81, -16, 16));
      this._empujeCuerpo(dt).forEach((c2, i) => {
        empuje[i] = acotar(empuje[i] + c2, -16, 16);
      });
      this._qAntes = q;
      this._pAntes = pos;
      this._vAntes = vel;
      if (this._calibra > 0 && (this._calibra -= dt) <= 0) {
        this.saludSimulada = 0;
        this._guiaFin = this._fallo === "imu" || this._fallo === "desbordada" ? 4 : this._fallo === "brujula" ? 3 : 1;
        if (this._pide <= 0) this._guiaRes = 1500;
      }
      if (this._pide > 0 && (this._pide -= dt) <= 0) this._centrarYa();
      if ((this._aHola -= dt) <= 0) {
        this._aHola = 5e3;
        this._llega(Uint8Array.of(3, VERSION, 87, 15 | (this._tiene ? 16 : 0) | (this._conDiag ? 32 : 0) | (this._conOido ? 64 : 0) | (this._conGuia ? 128 : 0), ...utf8(this.nombre)));
        this._decirPagina();
        this._decirDormido();
      }
      this._guiar(dt);
      this._sensores(dt, giro, empuje);
      if (this._fallo === "imu") return;
      const b = new DataView(new ArrayBuffer(32)), i16 = (p, v) => b.setInt16(p, acotar(Math.round(v), -32767, 32767), true);
      b.setUint8(0, 1);
      b.setUint8(1, this._num = this._num + 1 & 255);
      b.setUint16(2, Math.round(this._ms) & 65535, true);
      b.setUint16(4, this._apagado ? 0 : this._botones & ~this._tapa, true);
      q.forEach((c2, i) => i16(6 + 2 * i, c2 * 3e4));
      giro.forEach((c2, i) => i16(14 + 2 * i, acotar(c2, -3276, 3276) * 10));
      empuje.forEach((c2, i) => i16(20 + 2 * i, c2 * 1e3));
      const c = corte(q, this._centro.pitch, this._borde);
      i16(26, acotar(c.x, -3.2, 3.2) * 1e4);
      i16(28, acotar(c.y, -3.2, 3.2) * 1e4);
      b.setUint8(30, this.saludSimulada);
      b.setUint8(31, (Math.hypot(...giro) < 3 ? 1 : 0) | (this._calibra > 0 ? 2 : 0) | (this._juega ? 4 : 0) | (this._motivo() ? 8 : 0) | (this._pide > 0 ? 16 : 0) | this._vecesCentrado << 5);
      this._llega(b);
      if (this._toca && (this._aDedo -= dt) <= 0) {
        this._aDedo += 1e3 / 60;
        this._llega(paqueteDedo(this._toca));
      }
      this._buscarGesto(q, giro);
    }
    /**
     * Que falle un sensor, para probar una página: 'imu' (no contesta: tampoco hay poses), 'brujula' (no contesta), 'iman' (campo
     * demasiado fuerte), 'desbordada', 'pocoGirado' (se arregla girándolo: ver darVueltas) o 'guardar' (no puede guardar la corrección
     * del acelerómetro). 'nada' lo arregla.
     */
    fallar(cual2 = "nada") {
      if (!["nada", "imu", "brujula", "iman", "desbordada", "pocoGirado", "guardar"].includes(cual2)) throw new TypeError(`fallar: no existe «${cual2}»`);
      this._fallo = cual2;
      this._sim.sinCuadrar = 0;
      if (cual2 === "pocoGirado") {
        this._sim.R = null;
        this._sim.n = 0;
      }
      return this;
    }
    /** Lo gira en todas las direcciones, como al calibrar. */
    darVueltas(ms = 8e3) {
      const n = Math.max(4, Math.round(ms / 500));
      return this.programar([...Array.from({ length: n }, (_, i) => ({ ms: (i + 1) * ms / (n + 1), yaw: 137 * (i + 1), pitch: 75 * Math.sin(2.4 * (i + 1)), roll: 101 * (i + 1) })), { ms, yaw: 137 * n, pitch: 0, roll: 101 * n }]);
    }
    /** El número de MOTIVOS. */
    _motivo() {
      return { imu: 2, brujula: 1, iman: 8, desbordada: 3, pocoGirado: 6 }[this._fallo] ?? 0;
    }
    /** Lo que verían los sensores en esta postura: gravedad y el campo de una habitación, con un imán propio y algo achatado. */
    _sensores(dt, giro, empuje) {
      if (!this._conDiag) return;
      const f = this._fallo, d = this._sim, m = this._mano, q = desdeAngulos(m.yaw, m.pitch, m.roll), w = Math.hypot(...giro), alMundo = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((e) => rotar(q, e));
      const alCuerpo = (v) => alMundo.map((e) => e[0] * v[0] + e[1] * v[1] + e[2] * v[2]);
      d.quieto = w < 3 ? d.quieto + dt : 0;
      d.sinCuadrar = f === "iman" || f === "desbordada" ? d.sinCuadrar + dt : 0;
      if (this._calibra > 0) d.calibrando += dt;
      if (f === "imu") d.errores = Math.min(65535, d.errores + 1);
      const usa = Math.min(1, w / 60) * dt / 8;
      if (usa > 0.1 * dt / 8 || !d.R) {
        d.n = d.n * Math.exp(-usa / 4e3) + usa;
        const k = d.R ? usa / d.n : 1;
        d.R = d.R ? d.R.map((l, i) => l.map((c, j) => c + k * (alMundo[i][j] - c))) : alMundo.map((e) => [...e]);
        d.lecturas = Math.min(65535, d.lecturas + 1);
      }
      if (!this._modoDiag) {
        if (f === "pocoGirado" && apertura(d.R) > 0.1) this._fallo = "nada";
        return;
      }
      const total = f === "iman" ? 190 : 45, dip = 55 / G, campo = alCuerpo([0, total * Math.cos(dip), -total * Math.sin(dip)]), centro = f === "desbordada" ? [2400, -18, 31] : [24, -18, 31], pon = (b, p, v) => b.setInt16(p, acotar(Math.round(v), -32767, 32767), true);
      const azar = (r) => r * (this._random() + this._random() + this._random() - 1.5) * 2, tope = 1600, bruja = f === "brujula" ? [0, 0, 0] : campo.map((c, i) => acotar(centro[i] + c / SIM_FORMA[i] + azar(0.3), -tope, tope));
      if (f === "desbordada") d.desborda = Math.min(65535, d.desborda + 1);
      const acel = alCuerpo([empuje[0], empuje[1], empuje[2] + 1]), con = (n, fn) => {
        const b = new DataView(new ArrayBuffer(n));
        fn(b);
        this._llega(b);
      };
      if (this._modoDiag === 2 && f !== "imu" && (this._aCrudo -= dt) <= 0) {
        this._aCrudo += 40;
        con(26, (b) => {
          b.setUint8(0, 10);
          b.setUint8(1, d.seq = d.seq + 1 & 255);
          b.setUint16(2, Math.round(this._ms) & 65535, true);
          for (let i = 0; i < 3; i++) {
            pon(b, 4 + 2 * i, (acel[i] + azar(2e-3)) * 2e3);
            pon(b, 10 + 2 * i, (giro[i] + SIM_SESGO[i] + azar(0.08)) * 15);
            pon(b, 16 + 2 * i, bruja[i] * 20);
          }
          b.setUint8(22, f === "brujula" ? 0 : 1);
        });
      }
      if ((this._aDiag -= dt) > 0) return;
      this._aDiag += 500;
      const viva = f !== "imu", hay = viva && f !== "brujula", motivo = this._motivo(), abre = apertura(d.R), u = (b, p, v) => b.setUint16(p, acotar(Math.round(v), 0, 65535), true);
      con(40, (b) => {
        [8, 1, viva ? 1 : 2, viva ? 1 : 3, viva ? 112 : 0, f === "brujula" ? 0 : 144].forEach((v, i) => b.setUint8(i, v));
        u(b, 6, viva ? 8968 : 0);
        u(b, 8, hay ? 1e3 : 0);
        u(b, 10, viva ? 24 : 0);
        u(b, 14, d.errores);
        u(b, 16, f === "brujula" ? 999 : 0);
        b.setUint8(19, (f !== "brujula" ? 1 : 0) | (viva ? 2 : 0) | 4 | (this._calibra > 0 ? 8 : 0) | (this._juega ? 16 : 0));
        if (viva) {
          for (let i = 0; i < 3; i++) {
            pon(b, 20 + 2 * i, SIM_SESGO[i] * 100);
            pon(b, 26 + 2 * i, acel[i] * 8e3);
          }
          u(b, 32, 20);
          u(b, 34, 8);
          pon(b, 36, 285);
          u(b, 38, d.quieto / 100);
        }
      });
      con(50, (b) => {
        b.setUint8(0, 9);
        b.setUint8(1, motivo);
        b.setUint8(2, this._calibra > 0 || f === "pocoGirado" ? 1 : f === "brujula" ? 3 : motivo ? 4 : 2);
        b.setUint8(3, this._calibra > 0 ? 100 * (1 - this._calibra / 1500) : f === "pocoGirado" ? Math.min(99, abre * 1e3) : hay ? 100 : 0);
        u(b, 8, 100);
        u(b, 14, 30);
        if (!hay) return;
        u(b, 4, d.lecturas);
        u(b, 6, abre * 1e3);
        if (f === "pocoGirado" || f === "desbordada") {
          u(b, 48, d.desborda);
          u(b, 42, d.sinCuadrar / 100);
          u(b, 46, d.calibrando / 100);
          return;
        }
        u(b, 10, total * 10);
        u(b, 12, 4);
        centro.forEach((c, i) => pon(b, 16 + 2 * i, c * 10));
        [...SIM_FORMA, 0, 0, 0].forEach((c, i) => pon(b, 22 + 2 * i, c * 1e3));
        u(b, 34, total * 10);
        u(b, 36, 450);
        pon(b, 38, 550);
        pon(b, 40, 550);
        u(b, 42, d.sinCuadrar / 100);
        u(b, 46, d.calibrando / 100);
        u(b, 48, d.desborda);
      });
      con(24, (b) => {
        const e = this._enlace;
        b.setUint8(0, 12);
        b.setUint8(1, 1);
        b.setUint8(2, e.motivo);
        b.setUint8(3, e.cortes);
        u(b, 4, 1500);
        u(b, 8, 4e3);
        u(b, 10, 247);
        b.setUint32(12, e.enviadas, true);
        b.setUint32(16, e.tiradas, true);
        u(b, 20, Math.floor(e.ms / 1e3));
      });
      if (f === "pocoGirado" && abre > 0.1) this._fallo = "nada";
    }
    /** Como el Kode: a lo que no puede ser, o jugando o calibrando, dice que no y deja la que había. Aguanta los cortes. */
    _acelerometro(o, d) {
      const v = vista(d), lee = o === 98 && !d.length, pide = o === 98 && d.length === 12 ? { sesgo: [0, 2, 4].map((p) => v.getInt16(p, true)), escala: [6, 8, 10].map((p) => v.getUint16(p, true)) } : null;
      const r = lee ? 0 : o === 99 ? d.length ? 6 : 0 : !pide ? 6 : pide.sesgo.some((x) => Math.abs(x) > 2500) || pide.escala.some((x) => Math.abs(x - 1e4) > 1200) ? 3 : 0;
      const dice2 = lee || r ? r : this._juega || this._calibra > 0 ? 4 : this._fallo === "guardar" ? 5 : pide ? 1 : 2;
      if (dice2 === 1) this._acel = pide;
      else if (dice2 === 2) this._acel = null;
      const b = new DataView(new ArrayBuffer(16)), a = this._acel ?? { sesgo: [0, 0, 0], escala: [1e4, 1e4, 1e4] };
      [13, 1, dice2, this._acel ? 1 : 0].forEach((x, i) => b.setUint8(i, x));
      a.sesgo.forEach((x, i) => b.setInt16(4 + 2 * i, x, true));
      a.escala.forEach((x, i) => b.setUint16(10 + 2 * i, x, true));
      this._llega(b);
    }
    _decirRegistro() {
      const l = ["Mando de prueba: esto no es un Kode", this._fallo === "imu" ? "sensor de movimiento: no contesta" : "sensor de movimiento: bien", `brújula: ${MOTIVOS[this._motivo()][0]}`];
      l.forEach((t, i) => this._llega(Uint8Array.of(11, i + 1, l.length, ...utf8(t))));
    }
    /** Golpe o giro, con los topes de mo_game.c: se dice en cuanto empieza a bajar. */
    _buscarGesto(q, giro) {
      const lado = Math.hypot(giro[0], giro[2]), tuerce = Math.abs(giro[1]), v = Math.max(lado, tuerce), p = this._pico;
      if (!p) {
        if (lado > 250 || tuerce > 336 && lado < tuerce / 2) this._pico = { v: 0, dicho: false, giro: tuerce > lado };
      } else if (v < 140) this._pico = null;
      else if (!p.dicho && v > p.v) {
        const w = rotar(q, [giro[0], 0, giro[2]]), f = rotar(q, [0, 1, 0]);
        const va = [w[1] * f[2] - w[2] * f[1], w[2] * f[0] - w[0] * f[2], w[0] * f[1] - w[1] * f[0]];
        const h = Math.hypot(f[0], f[1]) || 1, d = [f[1] / h, -f[0] / h, 0];
        const u = [d[1] * f[2], -d[0] * f[2], d[0] * f[1] - d[1] * f[0]];
        p.v = v;
        p.efecto = giro[1];
        p.direccion = Math.atan2(va[0] * u[0] + va[1] * u[1] + va[2] * u[2], va[0] * d[0] + va[1] * d[1]) * G;
      } else if (!p.dicho && v < p.v * 0.85) {
        p.dicho = true;
        if (p.v > (p.giro ? 420 : 300)) {
          this.gesto(p.giro ? { tipo: "giro", direccion: Math.sign(p.efecto), fuerza: p.v } : { tipo: "golpe", direccion: p.direccion, fuerza: p.v, efecto: p.efecto });
        }
      }
    }
    _obedece(bytes) {
      for (const { orden: o, datos: d } of leerOrdenes(bytes)) {
        const antes = this.pantalla.pagina;
        if (this._tiene || !DE_PAGINAS.has(o)) pintar(this.pantalla, o, d);
        if (this.pantalla.pagina !== antes) {
          this.levantarDedo();
          this._decirPagina();
        }
        if (o === 80) this._centrarYa();
        else if (o === 81) this._juega = !!d[0];
        else if (o === 71) this._apagar(!!d[0]);
        else if (o === 50 && this._conOido) {
          if (!d[0]) this.soplar(false);
          this._escucha = !!d[0];
        } else if (o === 82) {
          this._empiezaGuia(1500);
          this._sim.calibrando = 0;
        } else if (o === 96 && this._conDiag) {
          this._modoDiag = Math.min(2, d[0]);
          this._aDiag = this._aCrudo = 0;
        } else if (o === 97 && this._conDiag) this._decirRegistro();
        else if ((o === 98 || o === 99) && this._conDiag) this._acelerometro(o, d);
        else if (o === 83) this._borde = d[1] || 20;
        const r = { t: this.reloj(), orden: o, datos: [...d] };
        this.recibidas.push(r);
        if (this.recibidas.length > 2e3) this.recibidas.shift();
        this._emitir("orden", r);
      }
    }
  }
  class MandoGrabado extends Mando {
    constructor(grabacion, { velocidad = 1, auto = true } = {}) {
      if (grabacion?.formato !== FORMATO || grabacion.version !== 1 || !Array.isArray(grabacion.paquetes)) throw new TypeError("no es una grabación de un mando que se pueda leer");
      const paquetes = grabacion.paquetes.map((p) => {
        if (!Array.isArray(p) || !Number.isFinite(p[0]) || typeof p[1] !== "string") throw new TypeError("la grabación está rota");
        try {
          return { t: p[0], bytes: p[2] ? null : deBase64(p[1]), que: p[2] };
        } catch {
          throw new TypeError("la grabación está rota");
        }
      });
      if (!(velocidad > 0)) throw new TypeError("velocidad: más de 0");
      const hora = { t: 0, real: null, velocidad };
      super({ nombre: grabacion.nombre || "Kode", reloj: () => hora.t + (hora.real === null ? 0 : acotar(performance.now() - hora.real, 0, 300) * hora.velocidad) });
      this._hora = hora;
      this._paquetes = paquetes;
      this._auto = auto;
      this.simulado = true;
      this.grabado = true;
      this.dura = Math.max(Number(grabacion.dura) || 0, paquetes.at(-1)?.t ?? 0);
      if (grabacion.agarre in AGARRES) this.agarreActual = grabacion.agarre;
      this.otraVez();
    }
    get velocidad() {
      return this._hora.velocidad;
    }
    otraVez() {
      clearInterval(this._reloj);
      this._sale(false);
      this._hora.t = 0;
      this._hora.real = null;
      this._i = 0;
      this.acabado = false;
      this.recibidas = [];
      this.pantalla = pantallaNueva();
      this.pose = null;
      this.pagina = null;
      this.salud = 0;
      this.ultimoDiagnostico = {};
      this._olvidarDudas();
      this._alDespertar = -Infinity;
      this._limpiar();
      this._vuelve();
      if (!this._auto) return this;
      this._hora.real = performance.now();
      this._reloj = setInterval(() => {
        const ahora = performance.now(), dt = Math.min(300, ahora - this._hora.real);
        this._hora.real = ahora;
        this._hasta(this._hora.t + dt * this._hora.velocidad);
      }, 5);
      return this;
    }
    /** Corre `ms` de la grabación; sin nada, hasta el final. */
    avanzar(ms = Infinity) {
      this._hasta(this._hora.t + ms);
      return this;
    }
    _vuelve() {
      this._entra(async (bytes) => {
        for (const { orden: o, datos: d } of leerOrdenes(bytes)) {
          pintar(this.pantalla, o, d);
          const r = { t: this.reloj(), orden: o, datos: [...d] };
          this.recibidas.push(r);
          if (this.recibidas.length > 2e3) this.recibidas.shift();
          this._emitir("orden", r);
        }
      });
    }
    _hasta(t) {
      if (this.acabado) return;
      const real = this._hora.real;
      this._hora.real = null;
      while (!this.acabado && this._i < this._paquetes.length && this._paquetes[this._i].t <= t) {
        const p = this._paquetes[this._i++];
        this._hora.t = Math.max(this._hora.t, p.t);
        if (p.que === "vuelve") {
          if (!this.conectado) this._vuelve();
        } else if (p.que) {
          this._sale(p.que === "corte");
          if (this._i) this._limpiar();
        } else this.recibir(p.bytes, p.t);
      }
      if (this.acabado) return;
      this._hora.real = real;
      this._hora.t = Math.min(t, this.dura);
      if (t >= this.dura) this._acabar();
    }
    _acabar() {
      clearInterval(this._reloj);
      this._hora.real = null;
      this.acabado = true;
      this._soltarTodo();
      this._emitir("fin", {});
      if (this.acabado) this._sale(false);
    }
    desconectar() {
      clearInterval(this._reloj);
      this._hora.real = null;
      this.acabado = true;
      this._sale(false);
    }
  }
  return __toCommonJS(stdin_exports);
})();
