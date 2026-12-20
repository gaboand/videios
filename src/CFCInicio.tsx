import { Img, interpolate, staticFile } from "remotion";
import { aparece, Boton, clamp, FUENTE, HEAD, Icono, I, Logo, NAVY_ICONO, num, Pastilla, Puntero, pulsado, sube, Tarjeta, TINTA, TINTA_2, Volver, BORDE } from "./CFCBase";

// Notebook screens of the first part of the full Contact Flow video: log in,
// the home with the live room, the campaigns (list and new voice campaign)
// and the flow editor. Each receives f = frames since its scene started.
// Content area of the notebook: 1224 x 748 (under the header, right of the side bar).

// ---------- 1. Log in (whole screen, 1280 x 800) ----------
export const LOGIN_CLIC = 84;
const USUARIO = "MGUZMAN";
export const Login: React.FC<{ f: number }> = ({ f }) => {
  const letras = Math.floor(interpolate(f, [16, 38], [0, USUARIO.length], clamp));
  const puntos = Math.floor(interpolate(f, [50, 68], [0, 12], clamp));
  const p = pulsado(f, LOGIN_CLIC);
  return (
    <div style={{ position: "absolute", inset: 0, background: "white", fontFamily: FUENTE }}>
      <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: 52, background: HEAD, display: "flex", alignItems: "center", paddingLeft: 18 }}>
        <Logo w={82} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 52, width: 640, bottom: 0, overflow: "hidden" }}>
        <Img src={staticFile("contactflow/login-ilustracion.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1 + f * 0.0006})` }} />
      </div>
      <div style={{ position: "absolute", left: 640, right: 0, top: 52, bottom: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 140 }}>
        <Logo w={170} oscuro />
        <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: 3, color: "#4b5563", marginTop: 12 }}>CONTACT FLOW</div>
        <div style={{ fontSize: 26, fontWeight: 600, color: TINTA, marginTop: 30 }}>Inicia sesión</div>
        <div style={{ width: 300, marginTop: 16, background: "#4a4a4a", borderRadius: 10, padding: "22px 24px", boxSizing: "border-box", boxShadow: "8px 12px 22px rgba(0,0,0,0.3)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "white" }}>Usuario:</div>
          <div style={{ height: 30, background: "#e8f0fe", borderRadius: 4, marginTop: 6, fontSize: 13.5, color: "#111", display: "flex", alignItems: "center", paddingLeft: 10 }}>
            {USUARIO.slice(0, letras)}
            {f > 12 && f < 44 && Math.floor(f / 8) % 2 === 0 ? <span style={{ width: 1.5, height: 16, background: "#111", marginLeft: 1 }} /> : null}
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "white", marginTop: 16 }}>Contraseña:</div>
          <div style={{ height: 30, background: "#e8f0fe", borderRadius: 4, marginTop: 6, fontSize: 13, color: "#111", display: "flex", alignItems: "center", paddingLeft: 10, letterSpacing: 1 }}>
            {"•".repeat(puntos)}
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "white", marginTop: 18 }}>¿Has olvidado tu contraseña?</div>
          <div style={{ height: 36, marginTop: 18, background: "#2541c7", borderRadius: 4, color: "white", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 - p * 0.05})`, filter: `brightness(${1 - p * 0.2})` }}>
            Ingresar
          </div>
        </div>
      </div>
      <Puntero
        f={f}
        clics={[12, 46, LOGIN_CLIC]}
        pts={[
          [0, 1130, 700],
          [12, 975, 415],
          [46, 975, 483],
          [LOGIN_CLIC, 960, 568],
        ]}
      />
    </div>
  );
};

// ---------- 2. Home with the live room ----------
// 15 calling seats (first island and the top row of the second), each going
// through Llamando (3 s) -> En conversación (7 s) -> a result (6 s), out of phase.
const LLAMANDO = 90;
const CONVERSA = 210;
const RESULTADO = 180;
const CICLO = LLAMANDO + CONVERSA + RESULTADO;
const FIN_LLAMADA = LLAMANDO + CONVERSA;
const C_LLAMANDO = "#3b82f6";
const C_CONVERSA = "#4ade80";
const RESULTADOS = ["#15803d", "#f59e0b", "#ea580c"]; // Agendado, Reintento, A búsqueda
const desfase = (i: number) => (i * 211 + 37) % CICLO;
const tipoResultado = (i: number, n: number) => {
  const h = (i * 7 + n * 5 + 3) % 10;
  return h < 3 ? 0 : h < 7 ? 1 : 2;
};
const colorPuesto = (i: number, f: number) => {
  if (i >= 15) {
    return null;
  }
  const t = f + desfase(i);
  const fase = ((t % CICLO) + CICLO) % CICLO;
  if (fase < LLAMANDO) {
    return C_LLAMANDO;
  }
  if (fase < FIN_LLAMADA) {
    return C_CONVERSA;
  }
  return RESULTADOS[tipoResultado(i, Math.floor(t / CICLO))];
};
// Calls finished since the scene started, per result type.
const terminadas = (f: number) => {
  const r = [0, 0, 0];
  for (let i = 0; i < 15; i++) {
    const o = desfase(i);
    for (let n = 0; n < 3; n++) {
      const fin = n * CICLO + FIN_LLAMADA - o;
      if (fin > 0 && fin <= f) {
        r[tipoResultado(i, n)]++;
      }
    }
  }
  return r;
};
const activos = (f: number) => {
  let n = 0;
  for (let i = 0; i < 15; i++) {
    const fase = (f + desfase(i)) % CICLO;
    n += fase < FIN_LLAMADA ? 1 : 0;
  }
  return n;
};

const Puesto: React.FC<{ color: string | null; giro?: number; arriba?: boolean }> = ({ color, giro = 0, arriba }) => {
  const base = color ?? "#e5e7eb";
  const silla = color ? `color-mix(in srgb, ${color} 55%, white)` : "#d1d5db";
  return (
    <svg width={48} height={48} viewBox="0 0 44 44" style={{ transform: `rotate(${giro}deg)`, display: "block" }}>
      {arriba ? <rect x={11} y={1} width={22} height={8} rx={3.5} fill={silla} /> : <rect x={11} y={35} width={22} height={8} rx={3.5} fill={silla} />}
      <rect x={2} y={arriba ? 8 : 6} width={40} height={29} rx={5} fill={base} stroke="rgba(0,0,0,0.12)" />
      <rect x={11} y={arriba ? 13 : 11} width={22} height={13} rx={2} fill={color ? "rgba(0,0,0,0.35)" : "#9ca3af"} />
      <rect x={13} y={arriba ? 15 : 13} width={18} height={9} rx={1} fill={color ? "rgba(255,255,255,0.75)" : "#d1d5db"} />
      <rect x={16} y={arriba ? 29 : 27} width={12} height={3} rx={1.5} fill="rgba(255,255,255,0.7)" />
    </svg>
  );
};

// Channel card beside the central desk: an icon travels the dashed track in
// 3.2 s and the sent counter adds one each time it arrives.
const VIAJE = 96;
const Canal: React.FC<{ f: number; icono: string; casos: number; enviados: number; fase: number; style: React.CSSProperties }> = ({ f, icono, casos, enviados, fase, style }) => {
  const t = f + fase;
  const env = enviados + Math.floor(t / VIAJE);
  const x = (t % VIAJE) / VIAJE;
  const pc = Math.floor((env / casos) * 100);
  return (
    <div style={{ position: "absolute", width: 300, height: 70, borderRadius: 10, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", ...style }}>
      <div style={{ position: "absolute", left: 14, top: 12, width: 26, height: 26, borderRadius: 6, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icono d={icono} s={16} c="#e5e7eb" />
      </div>
      <div style={{ position: "absolute", left: 48, right: 62, top: 24, borderTop: "2px dashed rgba(255,255,255,0.3)" }} />
      <div style={{ position: "absolute", left: 48 + x * 180, top: 15, width: 18, height: 18, borderRadius: 5, background: "#4ade80", display: "flex", alignItems: "center", justifyContent: "center", opacity: interpolate(x, [0, 0.08, 0.92, 1], [0, 1, 1, 0]) }}>
        <Icono d={icono} s={12} c="#052e16" w={2.2} />
      </div>
      <div style={{ position: "absolute", right: 14, top: 14, fontSize: 15, fontWeight: 700, color: "#4ade80" }}>{pc}%</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 44, textAlign: "center", fontSize: 12.5, fontWeight: 600, color: "white" }}>
        Casos: {num(casos)} / Enviados: {num(env)}
      </div>
    </div>
  );
};

const TILES: [string, string, string][] = [
  ["Campañas", "Agente de Voz, Email, WhatsApp y SMS", I.megafono],
  ["Estrategias", "Flujos de contacto y plantillas de mensajes", I.flujo],
  ["Reportes", "Segmentación de casos e indicadores de gestión", I.torta],
  ["Sistemas", "Usuarios, permisos, parámetros y control de cambios", I.engranaje],
];
export const SALA_CLIC = 258;
export const Sala: React.FC<{ f: number }> = ({ f }) => {
  const fin = terminadas(f);
  const intentos = 720 + fin[0] + fin[1] + fin[2];
  const act = activos(f);
  const fila = (y: number, desde: (g: number) => number, arriba: boolean, grupos: number[]) =>
    grupos.map((g) => (
      <div key={`${y}-${g}`} style={{ position: "absolute", left: 160 + g * 300, top: y, display: "flex", gap: 6 }}>
        {[0, 1, 2, 3, 4].map((k) => (
          <Puesto key={k} arriba={arriba} color={colorPuesto(desde(g) + k, f)} />
        ))}
      </div>
    ));
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 28, top: 22, fontSize: 23, fontWeight: 600, color: TINTA, borderLeft: `3px solid ${TINTA}`, paddingLeft: 10, lineHeight: 1 }}>Contact Flow</div>
      <div style={{ position: "absolute", right: 28, top: 18, height: 32, background: "white", borderRadius: 16, border: `1px solid ${BORDE}`, display: "flex", alignItems: "center", padding: "0 6px" }}>
        {[
          [I.telefono, "4.500"],
          [I.sms, "856"],
          [I.sobre, "15.235"],
          [I.wsp, "3.240"],
        ].map(([d, v], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 14px", borderLeft: i ? `1px solid ${BORDE}` : "none" }}>
            <Icono d={d} s={13} c={TINTA_2} />
            <span style={{ fontSize: 12.5, fontWeight: 600, color: TINTA }}>{v}</span>
          </div>
        ))}
      </div>
      {TILES.map(([t, d, ic], i) => (
        <Tarjeta key={t} style={{ left: 70 + i * 276, top: 70, width: 262, height: 104, padding: "14px 14px", boxSizing: "border-box", transform: `scale(${i === 0 ? 1 - pulsado(f, SALA_CLIC) * 0.04 : 1})` }}>
          <div style={{ width: 32, height: 32, borderRadius: 7, background: NAVY_ICONO, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icono d={ic} s={17} />
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: TINTA, marginTop: 9 }}>{t}</div>
          <div style={{ fontSize: 11, color: TINTA_2, marginTop: 4 }}>{d}</div>
        </Tarjeta>
      ))}
      {/* Room */}
      <div style={{ position: "absolute", left: 24, top: 190, width: 1176, height: 500, background: "#707888", borderRadius: 16 }}>
        {fila(14, (g) => g * 10, true, [0, 1, 2])}
        {[0, 1, 2].map((g) => (
          <div key={g} style={{ position: "absolute", left: 160 + g * 300, top: 66, width: 264, height: 3, background: "#1f2937", borderRadius: 2 }} />
        ))}
        {fila(72, (g) => g * 10 + 5, false, [0, 1, 2])}
        {[0, 1].map((lado) => (
          <div key={lado} style={{ position: "absolute", left: lado ? 1176 - 30 - 118 : 30, top: 150, display: "flex", gap: 22 }}>
            {[0, 1].map((col) => (
              <div key={col} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[0, 1, 2, 3].map((r) => (
                  <Puesto key={r} giro={col === 0 ? -90 : 90} arriba color={null} />
                ))}
              </div>
            ))}
            <div style={{ position: "absolute", left: 57, top: 0, width: 3, height: 230, background: "#1f2937", borderRadius: 2 }} />
          </div>
        ))}
        {/* Central supervision desk */}
        <div style={{ position: "absolute", left: 186, top: 152, width: 804, height: 330, borderRadius: 14, background: "linear-gradient(160deg, #2f4f7d, #22395c)", boxShadow: "0 8px 24px rgba(0,0,0,0.25)" }}>
          <div style={{ position: "absolute", right: 16, top: 12, display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#d1d5db" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", boxShadow: `0 0 ${4 + 4 * Math.sin(f / 6)}px #4ade80` }} />
            Estado en vivo
          </div>
          <div style={{ position: "absolute", left: 402 - 88, top: 14, width: 176, height: 76, borderRadius: 16, background: "#4a6fa8", boxShadow: "0 6px 14px rgba(0,0,0,0.25)" }}>
            {[0, 1].map((k) => (
              <div key={k} style={{ position: "absolute", left: 26 + k * 70, top: 12, width: 54, height: 36, borderRadius: 4, background: "#0f172a", border: "3px solid #1e293b" }} />
            ))}
            <div style={{ position: "absolute", left: 62, top: 56, width: 44, height: 8, borderRadius: 2, background: "#e5e7eb" }} />
            {[0, 1].map((k) => (
              <div key={k} style={{ position: "absolute", left: 50 + k * 56, top: 80, width: 22, height: 14, borderRadius: 7, background: "#1e293b" }} />
            ))}
          </div>
          <Canal f={f} icono={I.sobre} casos={4765} enviados={2857} fase={0} style={{ left: 0 + 2, top: 22 }} />
          <Canal f={f} icono={I.wsp} casos={260} enviados={153} fase={44} style={{ right: 2, top: 22 }} />
          <div style={{ position: "absolute", left: 402 - 105, top: 118, width: 210, borderRadius: 12, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", padding: "12px 10px", boxSizing: "border-box", textAlign: "center", color: "white" }}>
            <div style={{ fontSize: 14.5, fontWeight: 700 }}>Campaña: Entidad</div>
            <div style={{ fontSize: 12.5, color: "#cbd5e1", marginTop: 2 }}>Fecha: 20/09/2026</div>
            <div style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>
              Casos: 1.201 / Intentos: {num(intentos)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 42px)", justifyContent: "center", gap: "5px 4px", height: 40, marginTop: 10, fontSize: 12, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>
              {[
                [C_LLAMANDO, act],
                [RESULTADOS[0], 43 + fin[0]],
                [RESULTADOS[1], 548 + fin[1]],
                [RESULTADOS[2], 129 + fin[2]],
                ["#9ca3af", 1201 - intentos - 15],
              ].map(([c, n], i) => (
                <span key={i} style={{ display: "flex", alignItems: "center", justifyContent: i === 4 ? "center" : "flex-start", gap: 4, gridColumn: i === 4 ? "1 / -1" : undefined }}>
                  <span style={{ width: 9, height: 9, borderRadius: "50%", background: c as string }} />
                  {num(n as number)}
                </span>
              ))}
            </div>
            <div style={{ display: "inline-block", marginTop: 12 }}>
              <Pastilla t="EN CURSO" c="#166534" bg="#dcfce7" s={11} />
            </div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 706, display: "flex", justifyContent: "center", gap: 26 }}>
        {[
          ["Llamando", C_LLAMANDO],
          ["En conversación", C_CONVERSA],
          ["Agendado", RESULTADOS[0]],
          ["Reintento", RESULTADOS[1]],
          ["A búsqueda", RESULTADOS[2]],
        ].map(([n, c]) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: TINTA }}>
            <div style={{ width: 16, height: 13, borderRadius: 3, background: c }} />
            {n}
          </div>
        ))}
      </div>
      <Puntero f={f} desde={200} clics={[SALA_CLIC]} pts={[[200, 700, 640], [SALA_CLIC, 150, 130]]} />
    </div>
  );
};

// ---------- 3. Campaigns: pick the channel, then the new voice campaign ----------
export const CAMP_CLIC = 74;
export const CAMP_FORM = 92;
const CANALES: [string, string, string][] = [
  ["Agente de Voz", "El agente llama a cada cliente de la base", I.robot],
  ["Email", "Un email a cada cliente, con la plantilla que elijas", I.sobre],
  ["WhatsApp", "Un WhatsApp con un mensaje aprobado", I.wsp],
  ["SMS", "Un mensaje de texto a cada cliente", I.sms],
];
const FILAS_CAMP: [string, string, string, number, number, string][] = [
  ["Agente de Voz", "Entidad", "EN CURSO", 720, 1201, "20/09/2026, 09:00"],
  ["Email", "Entidad", "EN CURSO", 2857, 4765, "20/09/2026, 09:00"],
  ["WhatsApp", "Entidad", "EN CURSO", 153, 260, "20/09/2026, 09:00"],
  ["SMS", "Aviso de vencimiento", "TERMINADA", 144, 144, "18/09/2026, 10:30"],
];
const Lista: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <div style={{ position: "absolute", left: 36, top: 18 }}>
      <Volver />
      <div style={{ fontSize: 24, fontWeight: 700, color: TINTA, marginTop: 4 }}>Campañas</div>
      <div style={{ fontSize: 14, color: TINTA_2, marginTop: 2 }}>Elegí el canal.</div>
    </div>
    {CANALES.map(([t, d, ic], i) => (
      <Tarjeta key={t} style={{ left: 36 + i * 266, top: 120, width: 252, height: 104, padding: 14, boxSizing: "border-box", transform: `scale(${i === 0 ? 1 - pulsado(f, CAMP_CLIC) * 0.04 : 1})`, boxShadow: i === 0 && f > CAMP_CLIC - 14 ? "0 0 0 2px #93c5fd" : "0 1px 4px rgba(20,30,50,0.06)" }}>
        <div style={{ width: 32, height: 32, borderRadius: 7, background: NAVY_ICONO, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icono d={ic} s={17} />
        </div>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: TINTA, marginTop: 9 }}>{t}</div>
        <div style={{ fontSize: 11, color: TINTA_2, marginTop: 4 }}>{d}</div>
      </Tarjeta>
    ))}
    <Tarjeta style={{ left: 36, top: 240, width: 1052, height: 62, display: "flex", alignItems: "center", padding: "0 20px", boxSizing: "border-box" }}>
      {[
        ["Campañas", "4", ""],
        ["Corriendo", "3", ""],
        ["Clientes", "6.226", ""],
        ["Procesados", num(3730 + Math.floor(sube(f, 0, 90) * 6)), "60%"],
        ["Pendientes", num(2496 - Math.floor(sube(f, 0, 90) * 6)), ""],
      ].map(([k, v, s]) => (
        <div key={k} style={{ flex: 1 }}>
          <div style={{ fontSize: 11.5, color: TINTA }}>{k}</div>
          <div style={{ fontSize: 19, fontWeight: 700, color: TINTA }}>
            {v} <span style={{ fontSize: 11, fontWeight: 400 }}>{s}</span>
          </div>
        </div>
      ))}
    </Tarjeta>
    <Tarjeta style={{ left: 36, top: 318, width: 1052, height: 410, overflow: "hidden" }}>
      <div style={{ height: 40, background: "#0b3c6c", display: "flex", alignItems: "center", color: "white", fontSize: 12, fontWeight: 600, padding: "0 18px" }}>
        <div style={{ width: 400 }}>CAMPAÑA</div>
        <div style={{ width: 170 }}>ESTADO</div>
        <div style={{ width: 280 }}>AVANCE</div>
        <div>PENDIENTES</div>
      </div>
      {FILAS_CAMP.map(([canal, nom, est, hechos, total, fecha], i) => {
        const a = aparece(f, 6 + i * 6);
        const curso = est === "EN CURSO";
        return (
          <div key={i} style={{ height: 70, borderBottom: `1px solid ${BORDE}`, display: "flex", alignItems: "center", padding: "0 18px", opacity: a, transform: `translateY(${(1 - a) * 12}px)` }}>
            <div style={{ width: 400 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Pastilla t={canal} c={TINTA} bg="#eef1f5" s={11} />
                <span style={{ fontSize: 14, fontWeight: 600, color: TINTA }}>{nom}</span>
              </div>
              <div style={{ fontSize: 11.5, color: TINTA_2, marginTop: 6 }}>Creada {fecha}</div>
            </div>
            <div style={{ width: 170 }}>
              <Pastilla t={est} c={curso ? "#1d4ed8" : "#15803d"} bg={curso ? "#dbeafe" : "#dcfce7"} />
            </div>
            <div style={{ width: 280, display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 150, height: 5, borderRadius: 3, background: "#e5e7eb" }}>
                <div style={{ width: `${(hechos / total) * 100}%`, height: "100%", borderRadius: 3, background: "#1f6f8b" }} />
              </div>
              <span style={{ fontSize: 12, color: TINTA }}>
                {num(hechos)} / {num(total)} · {Math.round((hechos / total) * 100)}%
              </span>
            </div>
            <div style={{ fontSize: 13, color: TINTA, width: 100 }}>{num(total - hechos)}</div>
            <div style={{ flex: 1 }} />
            <Boton t="Detalle" c="white" bg="#0b3c6c" borde="#0b3c6c" />
          </div>
        );
      })}
    </Tarjeta>
  </div>
);

const DIAS: [string, string, string, boolean][] = [
  ["Lunes", "09:00", "20:00", true],
  ["Martes", "09:00", "20:00", true],
  ["Miércoles", "09:00", "20:00", true],
  ["Jueves", "09:00", "20:00", true],
  ["Viernes", "09:00", "20:00", true],
  ["Sábado", "09:00", "13:00", true],
  ["Domingo", "", "", false],
];
const Check: React.FC<{ on: number }> = ({ on }) => (
  <div style={{ width: 15, height: 15, borderRadius: 3, border: `1.5px solid ${on > 0.5 ? "#1e4b7a" : "#9ca3af"}`, background: on > 0.5 ? "#1e4b7a" : "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
    {on > 0.5 ? <Icono d={I.check} s={11} c="white" w={3} /> : null}
  </div>
);
const Campo: React.FC<{ label: string; valor: string; alto?: number; flecha?: boolean; foco?: boolean }> = ({ label, valor, alto = 32, flecha, foco }) => (
  <div style={{ marginTop: 12 }}>
    <div style={{ fontSize: 12, fontWeight: 600, color: TINTA }}>{label}</div>
    <div style={{ height: alto, marginTop: 5, border: `1px solid ${foco ? "#60a5fa" : "#d1d5db"}`, boxShadow: foco ? "0 0 0 3px rgba(96,165,250,0.25)" : "none", borderRadius: 6, display: "flex", alignItems: alto > 40 ? "flex-start" : "center", padding: alto > 40 ? "8px 10px" : "0 10px", boxSizing: "border-box", fontSize: 13, fontWeight: 600, color: TINTA, justifyContent: "space-between" }}>
      {valor}
      {flecha ? <span style={{ fontSize: 11 }}>⌄</span> : null}
    </div>
  </div>
);
const NOMBRE = "Entidad";
const Formulario: React.FC<{ f: number }> = ({ f }) => {
  const g = f - CAMP_FORM;
  const letras = Math.floor(interpolate(g, [14, 30], [0, NOMBRE.length], clamp));
  const csv = aparece(g, 92);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 36, top: 16, display: "flex", alignItems: "center", gap: 10 }}>
        <Icono d={I.robot} s={24} c={NAVY_ICONO} w={2.2} />
        <div style={{ fontSize: 22, fontWeight: 700, color: TINTA }}>Nueva campaña de Agente de Voz</div>
      </div>
      <div style={{ position: "absolute", left: 36, top: 50, fontSize: 13, color: TINTA_2 }}>Configurá la campaña, subí la base y definí cuándo llama.</div>
      <div style={{ position: "absolute", right: 36, top: 18, display: "flex", gap: 8 }}>
        <Boton t="? Ayuda del archivo" />
        <Boton t="← Volver" />
      </div>
      <Tarjeta style={{ left: 36, top: 86, width: 470, height: 360, padding: "16px 20px", boxSizing: "border-box" }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: TINTA }}>
          <span style={{ display: "inline-block", width: 20, height: 20, borderRadius: "50%", background: "#e8eef6", textAlign: "center", fontSize: 11, lineHeight: "20px", marginRight: 8 }}>1</span>Datos de la campaña
        </div>
        <Campo label="Nombre" valor={NOMBRE.slice(0, letras)} foco={g > 8 && g < 36} />
        <Campo label="Descripción  (opcional)" valor={g > 34 ? "Clientes con un vencimiento" : ""} alto={48} />
        <Campo label="Agente" valor="Deja mensaje en buzón" flecha />
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ width: 130 }}>
            <Campo label="Seg. entre llamadas" valor="5" />
          </div>
          <div style={{ flex: 1 }}>
            <Campo label="Flujo de contacto" valor={g > 50 ? "Mora temprana multicanal" : "Sin flujo"} flecha foco={g > 46 && g < 60} />
          </div>
        </div>
      </Tarjeta>
      <Tarjeta style={{ left: 36, top: 460, width: 470, height: 260, padding: "16px 20px", boxSizing: "border-box" }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: TINTA }}>
          <span style={{ display: "inline-block", width: 20, height: 20, borderRadius: "50%", background: "#e8eef6", textAlign: "center", fontSize: 11, lineHeight: "20px", marginRight: 8 }}>2</span>Base de contactos
        </div>
        <div style={{ position: "absolute", left: 20, right: 20, top: 52, bottom: 18, border: "2px dashed #cbd5e1", borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ opacity: 1 - csv, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 26, height: 30, borderRadius: 4, background: "#2a8fa8", color: "white", fontSize: 8, fontWeight: 700, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 4, boxSizing: "border-box" }}>CSV</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: TINTA, marginTop: 10 }}>Hacé clic o arrastrá el CSV acá</div>
            <div style={{ fontSize: 11.5, color: TINTA_2, marginTop: 4 }}>Exportado del CRM para Agente de Voz, sin tocar</div>
          </div>
          <div style={{ position: "absolute", opacity: csv, transform: `scale(${0.9 + csv * 0.1})`, display: "flex", alignItems: "center", gap: 12, background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10, padding: "12px 16px" }}>
            <div style={{ width: 26, height: 30, borderRadius: 4, background: "#2a8fa8", color: "white", fontSize: 8, fontWeight: 700, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 4, boxSizing: "border-box" }}>CSV</div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: TINTA }}>entidad_septiembre.csv</div>
              <div style={{ fontSize: 12, color: "#15803d", fontWeight: 600, marginTop: 2 }}>✓ {num(Math.round(1201 * sube(g, 96, 20)))} contactos</div>
            </div>
          </div>
        </div>
      </Tarjeta>
      <Tarjeta style={{ left: 520, top: 86, width: 568, height: 410, padding: "16px 20px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: TINTA }}>
            <span style={{ display: "inline-block", width: 20, height: 20, borderRadius: "50%", background: "#e8eef6", textAlign: "center", fontSize: 11, lineHeight: "20px", marginRight: 8 }}>3</span>Horario
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 600, color: TINTA }}>
            <Check on={1} /> Programar horario
          </div>
        </div>
        <div style={{ fontSize: 11.5, color: TINTA_2, marginTop: 6 }}>Arranca sola al entrar en una franja y se pausa al salir. Hasta 3 franjas por día.</div>
        {DIAS.map(([d, a, b, on], i) => {
          const k = on ? (g > 60 + i * 5 ? 1 : 0) : 0;
          return (
            <div key={d} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: i ? 8 : 12, height: 30, borderBottom: i === 5 ? `1px solid ${BORDE}` : "none", paddingBottom: i === 5 ? 8 : 0, opacity: on ? 1 : 0.55 }}>
              <Check on={k} />
              <div style={{ width: 72, fontSize: 12.5, fontWeight: 600, color: TINTA }}>{d}</div>
              {on ? (
                <>
                  <div style={{ width: 170, height: 28, border: `1px solid ${BORDE}`, borderRadius: 6, background: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 8px", boxSizing: "border-box", fontSize: 12, fontWeight: 600, color: TINTA, opacity: 0.35 + k * 0.65 }}>
                    {a} <span style={{ color: TINTA_2, fontWeight: 400 }}>a</span> {b} <span style={{ color: TINTA_2 }}>×</span>
                  </div>
                  <div style={{ width: 170, height: 28, border: "1px dashed #cbd5e1", borderRadius: 6, fontSize: 11.5, color: "#1e4b7a", display: "flex", alignItems: "center", justifyContent: "center" }}>+ Franja</div>
                </>
              ) : (
                <div style={{ fontSize: 12, color: TINTA_2 }}>Sin llamados</div>
              )}
            </div>
          );
        })}
      </Tarjeta>
      <Tarjeta style={{ left: 520, top: 510, width: 568, height: 210, padding: "16px 20px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: TINTA }}>
            <span style={{ display: "inline-block", width: 20, height: 20, borderRadius: "50%", background: "#e8eef6", textAlign: "center", fontSize: 11, lineHeight: "20px", marginRight: 8 }}>4</span>Rellamados
          </div>
          <Boton t="1 rellamado  ⌄" />
        </div>
        <div style={{ fontSize: 11.5, color: TINTA_2, marginTop: 8 }}>Cada rellamado empieza cuando terminó la vuelta anterior, dentro de su horario.</div>
        <div style={{ marginTop: 10, background: "#f1f5f9", borderRadius: 8, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10, fontSize: 12.5, fontWeight: 600, color: TINTA }}>
          Rellamado 1 <span style={{ fontWeight: 400 }}>Día</span> <Boton t="21/09/2026" /> <span style={{ fontWeight: 400 }}>Desde</span> <Boton t="14:00" /> <span style={{ fontWeight: 400 }}>Hasta</span> <Boton t="20:00" />
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: TINTA, marginTop: 12 }}>A quiénes se vuelve a llamar</div>
        <div style={{ display: "flex", gap: 18, marginTop: 8, fontSize: 12.5, color: TINTA }}>
          {[
            ["Apagado o sin señal", 1],
            ["No atendió", 1],
            ["Ocupado", 0],
          ].map(([t, on]) => (
            <span key={t} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Check on={on as number} /> {t}
            </span>
          ))}
        </div>
      </Tarjeta>
    </div>
  );
};
export const Campanas: React.FC<{ f: number }> = ({ f }) => {
  const k = interpolate(f, [CAMP_FORM - 6, CAMP_FORM + 4], [0, 1], clamp);
  const g = f - CAMP_FORM;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {k < 1 ? (
        <div style={{ position: "absolute", inset: 0, opacity: 1 - k }}>
          <Lista f={f} />
        </div>
      ) : null}
      {k > 0 ? (
        <div style={{ position: "absolute", inset: 0, opacity: k }}>
          <Formulario f={f} />
        </div>
      ) : null}
      <Puntero
        f={f}
        clics={[CAMP_CLIC, CAMP_FORM + 10, CAMP_FORM + 48, CAMP_FORM + 86]}
        pts={[
          [0, 700, 560],
          [CAMP_CLIC, 162, 172],
          [CAMP_FORM + 10, 276, 170],
          [CAMP_FORM + 48, 348, 378],
          [CAMP_FORM + 70, 276, 520],
          [CAMP_FORM + 86, 271, 607],
        ]}
      />
      {g > 70 && g < 90 ? (
        <div style={{ position: "absolute", left: interpolate(g, [70, 86], [156, 226], clamp), top: interpolate(g, [70, 86], [480, 580], clamp), opacity: interpolate(g, [70, 74, 86, 90], [0, 0.9, 0.9, 0]), width: 30, height: 34, borderRadius: 4, background: "#2a8fa8", color: "white", fontSize: 8, fontWeight: 700, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 4, boxSizing: "border-box", boxShadow: "0 6px 14px rgba(0,0,0,0.25)", zIndex: 19 }}>
          CSV
        </div>
      ) : null}
    </div>
  );
};

// ---------- 4. Flow editor: a multichannel flow built left to right ----------
type Nodo = { t: string; sub?: string; x: number; y: number; w: number; h: number; tipo: "inicio" | "accion" | "decision" | "fin"; c?: string };
const NODOS: Nodo[] = [
  { t: "Inicio", x: 24, y: 300, w: 84, h: 68, tipo: "inicio" },
  { t: "Teléfono 1", sub: "Llamar", x: 136, y: 310, w: 124, h: 48, tipo: "accion", c: "#3b82f6" },
  { t: "¿Atendió?", x: 290, y: 302, w: 118, h: 64, tipo: "decision", c: "#8b5cf6" },
  { t: "Contactado", x: 446, y: 186, w: 130, h: 46, tipo: "fin" },
  { t: "Enviar WhatsApp", sub: "aviso-de-vencimiento", x: 446, y: 310, w: 150, h: 48, tipo: "accion", c: "#22c55e" },
  { t: "¿Respondió?", x: 626, y: 302, w: 118, h: 64, tipo: "decision", c: "#8b5cf6" },
  { t: "Lo atiende el bot", x: 778, y: 196, w: 140, h: 46, tipo: "fin" },
  { t: "Enviar email", sub: "Link al bot de chat", x: 778, y: 412, w: 140, h: 48, tipo: "accion", c: "#f59e0b" },
];
const ARISTAS: [number, number, string?][] = [
  [0, 1],
  [1, 2],
  [2, 3, "Sí"],
  [2, 4, "No"],
  [4, 5],
  [5, 6, "Sí"],
  [5, 7, "No"],
];
const PALETA: [string, string][] = [
  ["Inicio", "M7 5 L19 12 L7 19 Z"],
  ["Llamar", I.telefono],
  ["Según el resultado", "M6 6 A2 2 0 1 1 6 10 A2 2 0 1 1 6 6 M18 4 A2 2 0 1 1 18 8 M18 16 A2 2 0 1 1 18 20 M8 8 L16 6 M8 8 L16 18"],
  ["Decisión", "M6 4 V12 M6 12 C6 16 12 16 18 12 M18 4 V12"],
  ["Etiquetar", "M4 4 H12 L20 12 L12 20 L4 12 Z"],
  ["Comentario", I.chat],
  ["Fin", "M5 4 V20 M5 4 H17 L14 8 L17 12 H5"],
  ["Enviar SMS", I.sms],
  ["Enviar email", I.sobre],
  ["Enviar WhatsApp", I.wsp],
];
export const EDITOR_PUBLICA = 146;
const T_NODO = (i: number) => 8 + i * 13;
export const Editor: React.FC<{ f: number }> = ({ f }) => {
  const CX = 262;
  const CY = 56;
  const publicado = aparece(f, EDITOR_PUBLICA + 4);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 12, top: 12, width: 236, bottom: 12, background: "white", borderRadius: 6, padding: "10px 10px", boxSizing: "border-box" }}>
        <div style={{ fontSize: 16, fontWeight: 600, color: TINTA }}>Nodos del Flujo</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 10 }}>
          {PALETA.map(([n, d]) => (
            <div key={n} style={{ height: 40, background: "#d6eaf8", borderRadius: 5, display: "flex", alignItems: "center", gap: 8, padding: "0 8px", fontSize: 11, color: TINTA, lineHeight: 1.1 }}>
              <Icono d={d} s={16} c="#1e4b7a" />
              {n}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 8 }}>
          <div style={{ width: 106, height: 40, background: "#d6eaf8", borderRadius: 5, display: "flex", alignItems: "center", gap: 6, padding: "0 8px", fontSize: 11, color: TINTA, lineHeight: 1.1 }}>
            <Icono d={I.chats} s={16} c="#1e4b7a" />
            Enviar link al bot de chat
          </div>
        </div>
        {[
          ["Nuevo Flujo", "#1f7a35"],
          ["Guardar", "#0d6efd"],
          ["Publicar", "#1f7a35"],
          ["Limpiar Canvas", "#6b7280"],
        ].map(([t, c], i) => (
          <div key={t} style={{ height: 30, marginTop: i ? 8 : 18, borderRadius: 5, background: c, color: "white", fontSize: 12.5, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${t === "Publicar" ? 1 - pulsado(f, EDITOR_PUBLICA) * 0.06 : 1})` }}>
            {t}
          </div>
        ))}
      </div>
      <Boton t="Flujos Guardados" c="#1e4b7a" bg="#eef5fd" borde="#bfd6f0" style={{ position: "absolute", right: 24, top: 14 }} />
      <div style={{ position: "absolute", left: CX, top: CY, right: 16, bottom: 14, background: "#a3a3a3", backgroundImage: "linear-gradient(rgba(0,0,0,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.09) 1px, transparent 1px)", backgroundSize: "16px 16px", borderRadius: 4, overflow: "hidden" }}>
        <svg width={950} height={680} style={{ position: "absolute", left: 0, top: 0 }}>
          {ARISTAS.map(([a, b, et], i) => {
            const A = NODOS[a];
            const B = NODOS[b];
            const x1 = A.x + A.w;
            const y1 = A.y + A.h / 2 + (b === 3 || b === 6 ? -14 : b === 7 || (a === 2 && b === 4) ? 10 : 0);
            const x2 = B.x;
            const y2 = B.y + B.h / 2;
            const m = (x1 + x2) / 2;
            const k = interpolate(f, [T_NODO(b) - 4, T_NODO(b) + 8], [0, 1], clamp);
            return (
              <g key={i} opacity={k > 0 ? 1 : 0}>
                <path d={`M${x1} ${y1} C${m} ${y1} ${m} ${y2} ${x2} ${y2}`} fill="none" stroke="#3a3a3a" strokeWidth={2} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
                <circle cx={x1} cy={y1} r={4.5} fill="#111" />
                {et ? (
                  <text x={m + 4} y={(y1 + y2) / 2 - 4} fontSize={11} fontWeight={600} fill="#1f2937" opacity={k} fontFamily={FUENTE}>
                    {et}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
        {NODOS.map((n, i) => {
          const a = aparece(f, T_NODO(i));
          const comun: React.CSSProperties = { position: "absolute", left: n.x, top: n.y, width: n.w, height: n.h, opacity: Math.min(1, a * 1.5), transform: `scale(${0.6 + 0.4 * a})`, color: "white", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", boxSizing: "border-box" };
          if (n.tipo === "inicio") {
            return (
              <div key={i} style={{ ...comun, borderRadius: "50%", background: "#1f7a35", border: "2px solid #14532d" }}>
                {n.t}
              </div>
            );
          }
          if (n.tipo === "fin") {
            return (
              <div key={i} style={{ ...comun, borderRadius: 6, background: "#3c4a5e", border: "1px solid #1f2937" }}>
                {n.t}
              </div>
            );
          }
          return (
            <div key={i} style={{ ...comun, borderRadius: 4, background: "#2b2b2b", borderLeft: `${n.tipo === "decision" ? 16 : 14}px solid ${n.c}`, flexDirection: "column", lineHeight: 1.2 }}>
              {n.t}
              {n.sub ? <div style={{ fontSize: 9.5, fontWeight: 400, color: "#d1d5db", marginTop: 2 }}>{n.sub}</div> : null}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 640, top: 690, opacity: publicado, transform: `translateY(${(1 - publicado) * 14}px)`, background: "#14532d", color: "white", fontSize: 13, fontWeight: 600, borderRadius: 8, padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, boxShadow: "0 8px 20px rgba(0,0,0,0.25)" }}>
        <Icono d={I.check} s={16} c="#4ade80" w={3} /> Flujo “Mora temprana multicanal” publicado
      </div>
      <Puntero f={f} desde={110} clics={[EDITOR_PUBLICA]} pts={[[110, 700, 500], [EDITOR_PUBLICA, 130, 440]]} />
    </div>
  );
};
