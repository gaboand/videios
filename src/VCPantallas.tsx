import { interpolate } from "remotion";
import { aparece, Boton, BORDE, clamp, Dedo, FUENTE, HEAD, I, Icono, Logo, num, Pastilla, pulsado, Puntero, sube, Tarjeta, TINTA, TINTA_2 } from "./CFCBase";

// Screens of the Voice Connect video (cloud telephony), drawn in code from the
// captures. Each receives f = frames since its scene started. Content areas:
// notebook 1224 x 748, tablet 1124 x 768, phone 390 x 844. Data: user Martín
// Guzmán, extensions 100-108, September 2026; customers' phones are masked.

const NAVY = "#0b3466";
const GRIS_ICONO = "#3f3f46";
const tel = (n: string) => `11 XXXX ${n.slice(-4)}`;

const V = {
  auricular: "M4 14 V12 A8 8 0 0 1 20 12 V14 M4 14 H7 V19 H4 Z M20 14 H17 V19 H20 Z M20 19 C20 21 17 21.5 13 21.5",
  mic: "M12 3 A3 3 0 0 1 15 6 V11 A3 3 0 0 1 9 11 V6 A3 3 0 0 1 12 3 Z M6 11 A6 6 0 0 0 18 11 M12 17 V21 M9 21 H15",
  ajustes: "M4 7 H20 M4 12 H20 M4 17 H20 M9 5 V9 M15 10 V14 M7 15 V19",
  usuario: "M12 3 A9 9 0 1 1 12 21 A9 9 0 1 1 12 3 M12 7 A3 3 0 1 1 12 13 A3 3 0 1 1 12 7 M6.5 18 C8 15.5 16 15.5 17.5 18",
  salir: "M10 5 H5 V19 H10 M14 8 L18 12 L14 16 M18 12 H9",
  candadoUser: "M9 6 A3 3 0 1 1 9 12 A3 3 0 1 1 9 6 M3 20 C4 15 12 15 13 17 M15 15 H21 V20 H15 Z M16.5 15 V13.5 A1.5 1.5 0 0 1 19.5 13.5 V15",
  entrante: "M12 5 V19 M6 13 L12 19 L18 13",
  saliente: "M12 19 V5 M6 11 L12 5 L18 11",
  play: "M8 5 L19 12 L8 19 Z",
  pausa: "M8 5 V19 M16 5 V19",
};
// Side bar of the desktop app, as in the captures ("" is the separator).
export const VC_ICONOS = [I.casa, V.auricular, I.historial, I.barras, V.mic, V.ajustes, I.escudo, "", V.usuario, V.salir];
export const VC_ACT = { inicio: 0, envivo: 1, historial: 2, actividad: 3, grabaciones: 4, config: 5 };

const Titulo: React.FC<{ t: string; x: number; y?: number; s?: number }> = ({ t, x, y = 24, s = 25 }) => <div style={{ position: "absolute", left: x, top: y, fontSize: s, fontWeight: 700, color: TINTA }}>{t}</div>;

// ---------- 1. Home: the seven entries ----------
const ACCESOS: [string, string, string][] = [
  ["En vivo", "Llamadas en curso y estado de los internos", V.auricular],
  ["Historial", "Todas las llamadas, con filtros", I.historial],
  ["Actividad", "Llamadas por día y por persona", I.barras],
  ["Grabaciones", "Escuchar y bajar las llamadas grabadas", V.mic],
  ["Configuración", "Internos, números, horarios, menú y cola", V.ajustes],
  ["Administración de Usuarios", "Alta, baja y edición de usuarios del sistema", I.usuarios],
  ["Permisos por Rol", "Administrar qué vistas y funciones puede ver cada rol", V.candadoUser],
];
export const VC_INICIO_CLIC = 86;
export const VCInicio: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <div style={{ position: "absolute", left: 44, top: 30, fontSize: 28, fontWeight: 500, color: TINTA, borderLeft: `3px solid ${TINTA}`, paddingLeft: 10, lineHeight: 1 }}>Voice Connect</div>
    {ACCESOS.map(([t, d, ic], i) => {
      const a = aparece(f, 4 + i * 4);
      return (
        <Tarjeta key={t} style={{ left: 50 + (i % 4) * 280, top: 106 + Math.floor(i / 4) * 150, width: 252, height: 132, padding: "16px 16px", boxSizing: "border-box", opacity: a, transform: `translateY(${(1 - a) * 14}px) scale(${i === 0 ? 1 - pulsado(f, VC_INICIO_CLIC) * 0.04 : 1})`, boxShadow: i === 0 && f > VC_INICIO_CLIC - 16 ? "0 0 0 2px #93c5fd" : "0 1px 4px rgba(20,30,50,0.06)" }}>
          <div style={{ width: 38, height: 38, borderRadius: 8, background: GRIS_ICONO, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icono d={ic} s={20} />
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: TINTA, marginTop: 12 }}>{t}</div>
          <div style={{ fontSize: 11.5, color: TINTA_2, marginTop: 4, lineHeight: 1.35 }}>{d}</div>
        </Tarjeta>
      );
    })}
    <Puntero f={f} desde={40} clics={[VC_INICIO_CLIC]} pts={[[40, 700, 560], [VC_INICIO_CLIC, 170, 170]]} />
  </div>
);

// ---------- 2. Live: calls in progress and extensions ----------
type Estado = "Hablando" | "Libre" | "Desconectado";
const ESTADO_COLOR: Record<Estado, [string, string]> = { Hablando: ["#15803d", "#dcfce7"], Libre: ["#1d4ed8", "#dbeafe"], Desconectado: ["#4b5563", "#e5e7eb"] };
const INTERNOS: [number, string][] = [
  [100, "Martín"],
  [101, "Sofía"],
  [102, "Carolina"],
  [103, "Julieta"],
  [104, "Agustina"],
  [105, "Valentina"],
  [106, "Nicolás"],
  [107, "Tomás"],
  [108, "Graciela"],
];
const EV_COLA = 70;
const EV_TOMA = 140;
const EV_CORTA = 205;
const reloj = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const estadoInterno = (n: number, f: number): Estado => {
  if (n === 102 || n === 108) {
    return "Desconectado";
  }
  if (n === 101) {
    return f >= EV_TOMA ? "Hablando" : "Libre";
  }
  if (n === 100) {
    return f >= EV_CORTA ? "Libre" : "Hablando";
  }
  return [103, 105, 106].includes(n) ? "Hablando" : "Libre";
};
export const VCEnVivo: React.FC<{ f: number }> = ({ f }) => {
  const s = f / 30;
  type Fila = { id: string; dir: "Entrante" | "Saliente"; quien: string; telefono: string; estado: "Hablando" | "En cola"; t: number; de: number; hasta?: number };
  const filas: Fila[] = [
    { id: "cola", dir: "Entrante", quien: f >= EV_TOMA ? "101 Sofía" : "—", telefono: tel("1155557412"), estado: f >= EV_TOMA ? "Hablando" : "En cola", t: f >= EV_TOMA ? (f - EV_TOMA) / 30 : (f - EV_COLA) / 30, de: EV_COLA },
    { id: "105", dir: "Entrante", quien: "105 Valentina", telefono: tel("1155558280"), estado: "Hablando", t: 139 + s, de: -99 },
    { id: "103", dir: "Entrante", quien: "103 Julieta", telefono: tel("1155558669"), estado: "Hablando", t: 128 + s, de: -99 },
    { id: "106", dir: "Saliente", quien: "106 Nicolás", telefono: tel("1155551028"), estado: "Hablando", t: 113 + s, de: -99 },
    { id: "100", dir: "Saliente", quien: "100 Martín", telefono: tel("1155555047"), estado: "Hablando", t: 89 + s, de: -99, hasta: EV_CORTA },
  ];
  const enCurso = 4 + (f >= EV_TOMA ? 1 : 0) - (f >= EV_CORTA ? 1 : 0);
  const cola = f >= EV_COLA && f < EV_TOMA ? 1 : 0;
  const libres = 3 - (f >= EV_TOMA ? 1 : 0) + (f >= EV_CORTA ? 1 : 0);
  const kpis: [string, string, boolean][] = [
    ["En curso", String(enCurso), f >= EV_TOMA && f < EV_TOMA + 20],
    ["Esperando en la cola", String(cola), f >= EV_COLA && f < EV_COLA + 20],
    ["Internos conectados", "7 de 9", false],
    ["Internos libres", String(libres), (f >= EV_TOMA && f < EV_TOMA + 20) || (f >= EV_CORTA && f < EV_CORTA + 20)],
  ];
  let y = 0;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Titulo t="En vivo" x={112} y={22} />
      {kpis.map(([k, v, luz], i) => (
        <Tarjeta key={k} style={{ left: 112 + i * 252, top: 66, width: 240, height: 70, padding: "12px 14px", boxSizing: "border-box", border: `1px solid ${BORDE}`, boxShadow: luz ? "0 0 0 2px #fdba74" : "0 1px 4px rgba(20,30,50,0.06)" }}>
          <div style={{ fontSize: 11.5, color: TINTA_2 }}>{k}</div>
          <div style={{ fontSize: 23, fontWeight: 700, color: TINTA, marginTop: 4 }}>{v}</div>
        </Tarjeta>
      ))}
      <Tarjeta style={{ left: 112, top: 150, width: 996, height: 282, padding: "14px 16px", boxSizing: "border-box", border: `1px solid ${BORDE}`, overflow: "hidden" }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: TINTA }}>Llamadas en curso</div>
        <div style={{ position: "relative", marginTop: 8 }}>
          {filas.map((r) => {
            const entra = r.de < 0 ? 1 : interpolate(f, [r.de, r.de + 12], [0, 1], clamp);
            const sale = r.hasta === undefined ? 0 : interpolate(f, [r.hasta, r.hasta + 12], [0, 1], clamp);
            const h = 44 * entra * (1 - sale);
            const top = y;
            y += h;
            if (h < 0.5) {
              return null;
            }
            const enCola = r.estado === "En cola";
            const toma = r.id === "cola" && f >= EV_TOMA && f < EV_TOMA + 24;
            return (
              <div key={r.id} style={{ position: "absolute", left: 0, right: 0, top, height: 44, display: "flex", alignItems: "center", fontSize: 13.5, color: TINTA, borderBottom: `1px solid ${BORDE}`, opacity: Math.min(entra, 1 - sale), background: toma ? "rgba(220,252,231,0.7)" : enCola ? "rgba(254,243,199,0.6)" : "transparent" }}>
                <div style={{ width: 110, display: "flex", alignItems: "center", gap: 6, color: TINTA_2 }}>
                  <Icono d={r.dir === "Entrante" ? V.entrante : V.saliente} s={13} c={TINTA_2} w={2.2} />
                  {r.dir}
                </div>
                <div style={{ width: 170, fontWeight: 500 }}>{r.quien}</div>
                <div style={{ flex: 1 }}>{r.telefono}</div>
                <Pastilla t={r.estado} c={enCola ? "#92400e" : "#15803d"} bg={enCola ? "#fef3c7" : "#dcfce7"} />
                <div style={{ width: 70, textAlign: "right", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{reloj(Math.max(0, r.t))}</div>
              </div>
            );
          })}
        </div>
      </Tarjeta>
      <Tarjeta style={{ left: 112, top: 446, width: 996, height: 268, padding: "14px 16px", boxSizing: "border-box", border: `1px solid ${BORDE}` }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: TINTA }}>Internos</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10, marginTop: 12 }}>
          {INTERNOS.map(([n, nombre]) => {
            const e = estadoInterno(n, f);
            const cambia = (n === 101 && f >= EV_TOMA && f < EV_TOMA + 24) || (n === 100 && f >= EV_CORTA && f < EV_CORTA + 24);
            const off = e === "Desconectado";
            return (
              <div key={n} style={{ height: 88, borderRadius: 8, border: `1px solid ${BORDE}`, background: off ? "#f8fafc" : "white", padding: "10px 10px", boxSizing: "border-box", boxShadow: cambia ? "0 0 0 2px #fdba74" : "none", transform: `scale(${cambia ? 1.04 : 1})` }}>
                <div style={{ fontSize: 11, color: TINTA_2 }}>{n}</div>
                <div style={{ fontSize: 14.5, fontWeight: 600, color: off ? "#9ca3af" : TINTA, marginTop: 2 }}>{nombre}</div>
                <div style={{ marginTop: 8 }}>
                  <Pastilla t={e} c={ESTADO_COLOR[e][0]} bg={ESTADO_COLOR[e][1]} s={10.5} />
                </div>
              </div>
            );
          })}
        </div>
      </Tarjeta>
    </div>
  );
};

// ---------- 3. Call history with filters ----------
type Llamada = [string, "Entrante" | "Saliente", string, string, string, "Atendida" | "No atendida" | "Fallida", string];
const HISTORIAL: Llamada[] = [
  ["21/09 17:48", "Entrante", tel("1155553695"), "1155550100", "106 Nicolás", "Atendida", "2:43"],
  ["21/09 17:45", "Saliente", "103", tel("1155555735"), "103 Julieta", "No atendida", "-"],
  ["21/09 17:43", "Entrante", tel("1155557838"), "1155550100", "104 Agustina", "Atendida", "1:30"],
  ["21/09 17:37", "Saliente", "106", tel("1155557360"), "106 Nicolás", "No atendida", "-"],
  ["21/09 17:35", "Entrante", tel("1155551314"), "1155550100", "101 Sofía", "Atendida", "0:28"],
  ["21/09 17:32", "Saliente", "105", tel("1155555125"), "105 Valentina", "No atendida", "-"],
  ["21/09 17:26", "Saliente", "101", tel("1155558816"), "101 Sofía", "Fallida", "-"],
  ["21/09 17:25", "Saliente", "107", tel("1155550929"), "107 Tomás", "Atendida", "2:21"],
  ["21/09 17:19", "Saliente", "105", tel("1155554263"), "105 Valentina", "Atendida", "2:39"],
  ["21/09 17:15", "Saliente", "104", tel("1155551843"), "104 Agustina", "Atendida", "4:24"],
  ["21/09 17:10", "Saliente", "101", tel("1155550881"), "101 Sofía", "No atendida", "-"],
  ["21/09 16:56", "Saliente", "103", tel("1155557203"), "103 Julieta", "Atendida", "0:59"],
];
const NO_ATENDIDAS: Llamada[] = [
  ["21/09 17:45", "Saliente", "103", tel("1155555735"), "103 Julieta", "No atendida", "-"],
  ["21/09 17:37", "Saliente", "106", tel("1155557360"), "106 Nicolás", "No atendida", "-"],
  ["21/09 17:32", "Saliente", "105", tel("1155555125"), "105 Valentina", "No atendida", "-"],
  ["21/09 17:10", "Saliente", "101", tel("1155550881"), "101 Sofía", "No atendida", "-"],
  ["21/09 16:41", "Entrante", tel("1155552210"), "1155550100", "—", "No atendida", "-"],
  ["21/09 16:22", "Saliente", "107", tel("1155559047"), "107 Tomás", "No atendida", "-"],
  ["21/09 15:58", "Saliente", "104", tel("1155553316"), "104 Agustina", "No atendida", "-"],
  ["21/09 15:31", "Saliente", "105", tel("1155556682"), "105 Valentina", "No atendida", "-"],
  ["21/09 14:47", "Saliente", "103", tel("1155554409"), "103 Julieta", "No atendida", "-"],
  ["21/09 14:20", "Entrante", tel("1155557795"), "1155550100", "—", "No atendida", "-"],
  ["21/09 13:52", "Saliente", "106", tel("1155551127"), "106 Nicolás", "No atendida", "-"],
  ["21/09 13:05", "Saliente", "101", tel("1155558864"), "101 Sofía", "No atendida", "-"],
];
const RES_COLOR: Record<string, [string, string]> = { Atendida: ["#15803d", "#dcfce7"], "No atendida": ["#b45309", "#fef3c7"], Fallida: ["#b91c1c", "#fee2e2"] };
export const VC_HIST_SELECT = 44;
export const VC_HIST_OPCION = 66;
export const VC_HIST_BUSCAR = 92;
const Select: React.FC<{ label: string; valor: string; w: number; foco?: boolean }> = ({ label, valor, w, foco }) => (
  <div style={{ width: w }}>
    <div style={{ fontSize: 11, color: TINTA_2 }}>{label}</div>
    <div style={{ marginTop: 4, height: 32, border: `1px solid ${foco ? "#60a5fa" : "#d1d5db"}`, boxShadow: foco ? "0 0 0 3px rgba(96,165,250,0.25)" : "none", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 10px", fontSize: 12.5, color: TINTA, background: "white" }}>
      {valor}
      <span style={{ fontSize: 10 }}>⌄</span>
    </div>
  </div>
);
export const VCHistorial: React.FC<{ f: number }> = ({ f }) => {
  const filtrado = f >= VC_HIST_BUSCAR + 4;
  const menu = f >= VC_HIST_SELECT + 2 && f < VC_HIST_OPCION + 4;
  const valor = f >= VC_HIST_OPCION ? "No atendida" : "Todos";
  const filas = filtrado ? NO_ATENDIDAS : HISTORIAL;
  const cambio = filtrado ? interpolate(f, [VC_HIST_BUSCAR + 4, VC_HIST_BUSCAR + 14], [0, 1], clamp) : 1;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Titulo t="Historial" x={112} y={22} />
      <Tarjeta style={{ left: 112, top: 64, width: 996, height: 74, padding: "10px 14px", boxSizing: "border-box", border: `1px solid ${BORDE}`, display: "flex", alignItems: "flex-end", gap: 10, zIndex: 3 }}>
        <Select label="Desde" valor="16/09/2026" w={130} />
        <Select label="Hasta" valor="22/09/2026" w={130} />
        <Select label="Tipo" valor="Todas" w={128} />
        <Select label="Resultado" valor={valor} w={140} foco={menu} />
        <Select label="Interno" valor="Todos" w={128} />
        <div style={{ width: 128 }}>
          <div style={{ fontSize: 11, color: TINTA_2 }}>Teléfono</div>
          <div style={{ marginTop: 4, height: 32, border: "1px solid #d1d5db", borderRadius: 6 }} />
        </div>
        <div style={{ flex: 1, height: 34, borderRadius: 6, background: NAVY, color: "white", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 - pulsado(f, VC_HIST_BUSCAR) * 0.05})` }}>Buscar</div>
      </Tarjeta>
      {menu ? (
        <div style={{ position: "absolute", left: 112 + 14 + 3 * 138, top: 136, width: 140, background: "white", borderRadius: 6, boxShadow: "0 10px 24px rgba(0,0,0,0.18)", border: `1px solid ${BORDE}`, zIndex: 10, overflow: "hidden" }}>
          {["Todos", "Atendida", "No atendida", "Ocupado", "Fallida"].map((o) => (
            <div key={o} style={{ padding: "7px 10px", fontSize: 12.5, color: TINTA, background: o === "No atendida" && f >= VC_HIST_OPCION - 14 ? "#dbeafe" : "white" }}>
              {o}
            </div>
          ))}
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 112, top: 150, fontSize: 13, color: TINTA }}>{filtrado ? `${Math.round(interpolate(f, [VC_HIST_BUSCAR + 4, VC_HIST_BUSCAR + 20], [457, 68], clamp))} llamadas` : "457 llamadas"}</div>
      <Tarjeta style={{ left: 112, top: 174, width: 996, overflow: "hidden" }}>
        <div style={{ height: 38, background: NAVY, display: "flex", alignItems: "center", padding: "0 14px", color: "white", fontSize: 11.5, fontWeight: 700 }}>
          {["FECHA", "TIPO", "ORIGEN", "DESTINO", "INTERNO", "RESULTADO", "DURACIÓN"].map((t, i) => (
            <div key={t} style={{ width: [130, 130, 150, 150, 140, 160, 100][i], textAlign: i === 6 ? "right" : "left" }}>
              {t}
            </div>
          ))}
        </div>
        <div style={{ opacity: cambio }}>
          {filas.map((r, i) => (
            <div key={i} style={{ height: 43, display: "flex", alignItems: "center", padding: "0 14px", fontSize: 12.5, color: TINTA, borderBottom: `1px solid ${BORDE}`, opacity: aparece(f - (filtrado ? VC_HIST_BUSCAR : 0), 2 + i * 2) }}>
              <div style={{ width: 130 }}>{r[0]}</div>
              <div style={{ width: 130, display: "flex", alignItems: "center", gap: 5 }}>
                <Icono d={r[1] === "Entrante" ? V.entrante : V.saliente} s={12} c={TINTA} w={2.2} />
                {r[1]}
              </div>
              <div style={{ width: 150 }}>{r[2]}</div>
              <div style={{ width: 150 }}>{r[3]}</div>
              <div style={{ width: 140 }}>{r[4]}</div>
              <div style={{ width: 160 }}>
                <Pastilla t={r[5]} c={RES_COLOR[r[5]][0]} bg={RES_COLOR[r[5]][1]} s={10.5} />
              </div>
              <div style={{ width: 100, textAlign: "right" }}>{r[6]}</div>
            </div>
          ))}
        </div>
      </Tarjeta>
      <Puntero
        f={f}
        desde={20}
        clics={[VC_HIST_SELECT, VC_HIST_OPCION, VC_HIST_BUSCAR]}
        pts={[
          [20, 700, 560],
          [VC_HIST_SELECT, 112 + 14 + 3 * 138 + 70, 106],
          [VC_HIST_OPCION, 112 + 14 + 3 * 138 + 60, 136 + 2 * 29 + 15],
          [VC_HIST_BUSCAR, 1030, 106],
        ]}
      />
    </div>
  );
};

// ---------- 4. Activity on the phone ----------
const DIAS = Array.from({ length: 30 }, (_, i) => {
  const finde = i % 7 === 5 || i % 7 === 6;
  const tot = finde ? 20 + ((i * 7) % 15) : 95 + ((i * 37) % 45);
  const at = Math.round(tot * (0.45 + ((i * 13) % 10) / 100));
  return { tot, at };
});
const PERSONAS: [string, number, number, number, string, string][] = [
  ["104 Agustina", 327, 128, 69, "7 h 13 min", "2:11"],
  ["105 Valentina", 300, 140, 80, "9 h 27 min", "2:34"],
  ["101 Sofía", 313, 126, 63, "7 h 12 min", "2:16"],
  ["107 Tomás", 313, 134, 62, "8 h 5 min", "2:28"],
  ["103 Julieta", 287, 121, 80, "7 h 21 min", "2:11"],
  ["106 Nicolás", 276, 113, 58, "7 h 14 min", "2:32"],
];
const CabeceraMovil: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 390, height: 96, background: HEAD, zIndex: 5 }}>
    <div style={{ position: "absolute", left: 18, right: 18, top: 50, display: "flex", alignItems: "center", gap: 12 }}>
      <Icono d={I.menu} s={24} c="white" w={2.2} />
      <Logo w={86} />
      <div style={{ flex: 1 }} />
      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#8b8f96", color: HEAD, fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>?</div>
      <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#e5e7eb" }} />
      <div style={{ fontSize: 12, fontWeight: 700, color: "white" }}>MGUZMAN</div>
    </div>
  </div>
);
export const VCActividad: React.FC<{ f: number }> = ({ f }) => {
  const k = sube(f, 8, 36);
  const barras = sube(f, 26, 44);
  const scroll = interpolate(f, [120, 176], [0, 640], { ...clamp, easing: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) });
  return (
    <div style={{ position: "absolute", inset: 0, background: "#eef1f5", fontFamily: FUENTE, overflow: "hidden" }}>
      <CabeceraMovil />
      <div style={{ position: "absolute", left: 0, right: 0, top: 96, transform: `translateY(${-scroll}px)`, padding: "0 14px" }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: TINTA, marginTop: 16 }}>Actividad</div>
        <div style={{ marginTop: 10, background: "white", borderRadius: 12, padding: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {["Hoy", "7 días", "30 días"].map((t) => (
              <div key={t} style={{ height: 40, borderRadius: 8, border: `1px solid ${t === "30 días" ? NAVY : "#cbd5e1"}`, background: t === "30 días" ? NAVY : "white", color: t === "30 días" ? "white" : TINTA, fontSize: 13.5, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {t}
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 10, fontSize: 11.5, color: TINTA }}>
            {[
              ["Desde", "23/08/2026"],
              ["Hasta", "22/09/2026"],
            ].map(([a, b]) => (
              <div key={a}>
                {a}
                <div style={{ marginTop: 4, height: 34, border: "1px solid #cbd5e1", borderRadius: 8, display: "flex", alignItems: "center", padding: "0 10px", fontSize: 13 }}>{b}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 10, height: 38, borderRadius: 8, background: NAVY, color: "white", fontSize: 13.5, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>Ver</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
          {[
            ["Llamadas", num(2335 * k), "Sin contar las internas"],
            ["Atendidas", num(1174 * k), "50% del total"],
            ["Perdidas", num(107 * k), "Entrantes sin atender"],
            ["Tiempo hablado", `${Math.round(46 * k)} h ${Math.round(32 * k)} min`, ""],
          ].map(([a, b, c]) => (
            <div key={a} style={{ background: "white", borderRadius: 10, padding: "10px 12px", height: 80, boxSizing: "border-box" }}>
              <div style={{ fontSize: 12, color: TINTA }}>{a}</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: TINTA, marginTop: 2 }}>{b}</div>
              <div style={{ fontSize: 11, color: TINTA_2, marginTop: 1 }}>{c}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, background: "white", borderRadius: 12, padding: "12px 12px" }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: TINTA }}>Llamadas por día</div>
          <div style={{ display: "flex", gap: 14, marginTop: 6, fontSize: 11.5, color: TINTA }}>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: "#2563eb" }} /> Atendidas
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: "#f97316" }} /> Sin atender
            </span>
          </div>
          <div style={{ position: "relative", height: 170, marginTop: 10, borderLeft: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb", display: "flex", alignItems: "flex-end", gap: 3, padding: "0 4px" }}>
            {DIAS.map((d, i) => {
              const v = interpolate(barras, [i / 60, i / 60 + 0.5], [0, 1], clamp);
              return (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", height: "100%" }}>
                  <div style={{ height: (d.tot - d.at) * 1.1 * v, background: "#f97316", borderRadius: "2px 2px 0 0" }} />
                  <div style={{ height: d.at * 1.1 * v, background: "#2563eb" }} />
                </div>
              );
            })}
          </div>
          <div style={{ fontSize: 12.5, color: NAVY, marginTop: 10 }}>▸ Ver los números por día</div>
        </div>
        <div style={{ fontSize: 17, fontWeight: 700, color: TINTA, marginTop: 18 }}>Por persona</div>
        {PERSONAS.map(([n, r, a, rc, th, pr], i) => (
          <div key={n} style={{ marginTop: 10, background: "white", borderRadius: 10, padding: "12px 14px", opacity: aparece(f, 130 + i * 6) }}>
            <div style={{ fontSize: 14.5, fontWeight: 700, color: TINTA }}>{n}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", rowGap: 6, marginTop: 6, fontSize: 11, color: TINTA_2 }}>
              {[
                ["Realizadas", String(r)],
                ["Le atendieron", String(a)],
                ["Recibidas", String(rc)],
                ["Tiempo hablado", th],
                ["Promedio", pr],
              ].map(([x, y]) => (
                <div key={x}>
                  {x}
                  <div style={{ fontSize: 14, fontWeight: 600, color: TINTA }}>{y}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- 5. Recordings (tablet): play one ----------
const GRABACIONES = HISTORIAL.filter((r) => r[5] === "Atendida").concat([["21/09 16:55", "Saliente", "105", tel("1155552557"), "105 Valentina", "Atendida", "1:47"], ["21/09 16:49", "Saliente", "104", tel("1155558284"), "104 Agustina", "Atendida", "1:36"], ["21/09 16:49", "Entrante", tel("1155555407"), "1155550100", "103 Julieta", "Atendida", "0:31"]]);
export const VC_GRAB_TOQUE = 44;
export const VCGrabaciones: React.FC<{ f: number }> = ({ f }) => {
  const abierto = aparece(f, VC_GRAB_TOQUE + 6);
  const t = Math.max(0, (f - VC_GRAB_TOQUE - 10) / 30);
  const prog = Math.min(1, t / 163);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Titulo t="Grabaciones" x={36} y={20} />
      <div style={{ position: "absolute", left: 36, top: 60, fontSize: 13, color: TINTA_2 }}>Se guardan 6 meses. Después se borra el audio y la llamada queda en el historial.</div>
      <Tarjeta style={{ left: 36, top: 90, width: 1052, height: 70, padding: "10px 14px", boxSizing: "border-box", border: `1px solid ${BORDE}`, display: "flex", alignItems: "flex-end", gap: 10 }}>
        <Select label="Desde" valor="16/09/2026" w={150} />
        <Select label="Hasta" valor="22/09/2026" w={150} />
        <Select label="Tipo" valor="Todas" w={150} />
        <Select label="Interno" valor="Todos" w={150} />
        <div style={{ width: 150 }}>
          <div style={{ fontSize: 11, color: TINTA_2 }}>Teléfono</div>
          <div style={{ marginTop: 4, height: 32, border: "1px solid #d1d5db", borderRadius: 6 }} />
        </div>
        <div style={{ flex: 1, height: 34, borderRadius: 6, background: NAVY, color: "white", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>Buscar</div>
      </Tarjeta>
      <div style={{ position: "absolute", left: 36, top: 172, fontSize: 13, color: TINTA }}>238 grabaciones</div>
      <Tarjeta style={{ left: 36, top: 196, width: 1052, overflow: "hidden" }}>
        <div style={{ height: 40, background: NAVY, display: "flex", alignItems: "center", padding: "0 14px", color: "white", fontSize: 11.5, fontWeight: 700 }}>
          {["FECHA", "TIPO", "ORIGEN", "DESTINO", "INTERNO", "DURACIÓN", "GRABACIÓN"].map((x, i) => (
            <div key={x} style={{ width: [120, 120, 150, 150, 150, 90, 200][i], textAlign: i === 5 ? "right" : "left", paddingLeft: i === 6 ? 26 : 0 }}>
              {x}
            </div>
          ))}
        </div>
        {GRABACIONES.slice(0, 10).map((r, i) => {
          const sel = i === 0 && f >= VC_GRAB_TOQUE;
          return (
            <div key={i} style={{ height: 48, display: "flex", alignItems: "center", padding: "0 14px", fontSize: 12.5, color: TINTA, borderBottom: `1px solid ${BORDE}`, background: sel ? "#eff6ff" : "white", opacity: aparece(f, 2 + i * 2) }}>
              <div style={{ width: 120 }}>{r[0]}</div>
              <div style={{ width: 120, display: "flex", alignItems: "center", gap: 5 }}>
                <Icono d={r[1] === "Entrante" ? V.entrante : V.saliente} s={12} c={TINTA} w={2.2} />
                {r[1]}
              </div>
              <div style={{ width: 150 }}>{r[2]}</div>
              <div style={{ width: 150 }}>{r[3]}</div>
              <div style={{ width: 150 }}>{r[4]}</div>
              <div style={{ width: 90, textAlign: "right" }}>{r[6]}</div>
              <div style={{ width: 200, display: "flex", gap: 6, paddingLeft: 26 }}>
                <Boton t={sel ? "Escuchando" : "Escuchar"} c="white" bg={sel ? "#15803d" : NAVY} borde={sel ? "#15803d" : NAVY} s={11.5} style={{ padding: "6px 10px", transform: `scale(${i === 0 ? 1 - pulsado(f, VC_GRAB_TOQUE) * 0.08 : 1})` }} />
                <Boton t="Bajar" s={11.5} style={{ padding: "6px 10px" }} />
              </div>
            </div>
          );
        })}
      </Tarjeta>
      {abierto > 0.01 ? (
        <Tarjeta style={{ left: 120, right: 120, top: 560, height: 104, padding: "14px 20px", boxSizing: "border-box", boxShadow: "0 16px 40px rgba(0,0,0,0.25)", opacity: abierto, transform: `translateY(${(1 - abierto) * 30}px)`, display: "flex", alignItems: "center", gap: 18, zIndex: 8 }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: NAVY, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icono d={V.pausa} s={22} c="white" w={3} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: TINTA }}>21/09 17:48 · Entrante · 106 Nicolás</div>
            <div style={{ display: "flex", alignItems: "center", gap: 2, height: 34, marginTop: 6 }}>
              {Array.from({ length: 90 }).map((_, i) => {
                const h = 6 + Math.abs(Math.sin(i * 1.7) * 14 + Math.sin(i * 0.43) * 10);
                const pasado = i / 90 < prog * 1.0 + 0.001;
                return <div key={i} style={{ flex: 1, height: h, borderRadius: 2, background: pasado ? "#FF8C42" : "#cbd5e1", transform: `scaleY(${pasado ? 1 + 0.15 * Math.sin(f / 3 + i) : 1})` }} />;
              })}
            </div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: TINTA, fontVariantNumeric: "tabular-nums", width: 90, textAlign: "right" }}>
            {reloj(t)} / 2:43
          </div>
        </Tarjeta>
      ) : null}
      <Dedo f={f} desde={16} hasta={110} toques={[VC_GRAB_TOQUE]} pts={[[16, 900, 600], [VC_GRAB_TOQUE, 36 + 14 + 780 + 26 + 36, 196 + 40 + 24]]} />
    </div>
  );
};

// ---------- 6-7. Settings (straight tablet): extensions, numbers, queue ----------
const PESTANAS = ["Internos", "Números", "Horario", "Menú", "Cola", "Avisos"];
const Pestanas: React.FC<{ activa: string; tocada?: string; f: number; t?: number }> = ({ activa, tocada, f, t = -99 }) => (
  <div style={{ position: "absolute", left: 220, top: 68, display: "flex", gap: 6 }}>
    {PESTANAS.map((p) => (
      <div key={p} style={{ fontSize: 13, fontWeight: 600, padding: "8px 13px", borderRadius: 7, border: `1px solid ${p === activa ? NAVY : "#d1d5db"}`, background: p === activa ? NAVY : "white", color: p === activa ? "white" : TINTA, transform: `scale(${p === tocada ? 1 - pulsado(f, t) * 0.08 : 1})` }}>
        {p}
      </div>
    ))}
  </div>
);
export const VC_NUEVO = 40;
export const VC_GUARDA_INT = 92;
export const VC_TAB_NUM = 140;
const NOMBRE_NUEVO = "Lucía";
export const VCConfig: React.FC<{ f: number }> = ({ f }) => {
  const enNumeros = f >= VC_TAB_NUM + 4;
  const modal = f >= VC_NUEVO + 4 && f < VC_GUARDA_INT + 6 ? aparece(f, VC_NUEVO + 4) : 0;
  const creado = f >= VC_GUARDA_INT + 6;
  const letras = Math.floor(interpolate(f, [VC_NUEVO + 22, VC_NUEVO + 40], [0, NOMBRE_NUEVO.length], clamp));
  const lista: [number, string][] = creado ? [...INTERNOS, [109, NOMBRE_NUEVO]] : INTERNOS;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Titulo t="Configuración" x={220} y={20} />
      <Pestanas activa={enNumeros ? "Números" : "Internos"} tocada="Números" f={f} t={VC_TAB_NUM} />
      {!enNumeros ? (
        <Tarjeta style={{ left: 220, top: 118, width: 690, height: 630, padding: "12px 16px", boxSizing: "border-box", border: `1px solid ${BORDE}`, overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: TINTA }}>Internos</div>
            <Boton t="Nuevo interno" c="white" bg={NAVY} borde={NAVY} s={12.5} style={{ transform: `scale(${1 - pulsado(f, VC_NUEVO) * 0.08})` }} />
          </div>
          {lista.map(([n, nombre], i) => {
            const nuevo = n === 109;
            const a = nuevo ? aparece(f, VC_GUARDA_INT + 6) : 1;
            return (
              <div key={n} style={{ height: 54, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: i < lista.length - 1 ? `1px solid ${BORDE}` : "none", opacity: a, background: nuevo ? `rgba(220,252,231,${interpolate(f, [VC_GUARDA_INT + 30, VC_GUARDA_INT + 60], [1, 0.4], clamp)})` : "transparent", borderRadius: 6, padding: "0 6px" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: TINTA }}>
                    {n} {nombre}
                  </div>
                  <div style={{ fontSize: 11.5, color: TINTA_2 }}>Sale con el número general</div>
                </div>
                <Boton t="Editar" c="white" bg={NAVY} borde={NAVY} s={12} />
              </div>
            );
          })}
        </Tarjeta>
      ) : (
        <>
          <Tarjeta style={{ left: 220, top: 118, width: 690, padding: "12px 16px", boxSizing: "border-box", border: `1px solid ${BORDE}`, opacity: aparece(f, VC_TAB_NUM + 4) }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: TINTA }}>Números</div>
              <Boton t="Nuevo número" c="white" bg={NAVY} borde={NAVY} s={12.5} />
            </div>
            {[
              ["1155550100 (Principal)", "Va al menú"],
              ["1155550200 (Secundario)", "Va al menú"],
              ["1155550300 (Entidad)", "No atiende"],
            ].map(([a, b], i) => (
              <div key={a} style={{ height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: i < 2 ? `1px solid ${BORDE}` : "none" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: TINTA }}>{a}</div>
                  <div style={{ fontSize: 11.5, color: TINTA_2 }}>{b}</div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <Boton t="Editar" c="white" bg={NAVY} borde={NAVY} s={12} />
                  <Boton t="Borrar" s={12} />
                </div>
              </div>
            ))}
          </Tarjeta>
          <Tarjeta style={{ left: 220, top: 340, width: 690, padding: "14px 16px", boxSizing: "border-box", border: `1px solid ${BORDE}`, opacity: aparece(f, VC_TAB_NUM + 10) }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: TINTA }}>Salida de los internos</div>
            <div style={{ fontSize: 12, color: TINTA, marginTop: 10 }}>Número general</div>
            <div style={{ width: 300, height: 36, marginTop: 4, border: "1px solid #d1d5db", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 12px", fontSize: 14, color: TINTA }}>
              1155550100 (Principal) <span style={{ fontSize: 10 }}>⌄</span>
            </div>
            <div style={{ fontSize: 11.5, color: TINTA_2, marginTop: 6 }}>Con este número llaman los internos que no tienen uno propio.</div>
            <div style={{ display: "inline-block", marginTop: 12, background: NAVY, color: "white", fontSize: 13, fontWeight: 600, borderRadius: 7, padding: "10px 34px" }}>Guardar</div>
          </Tarjeta>
        </>
      )}
      {modal > 0.01 ? (
        <div style={{ position: "absolute", inset: 0, background: `rgba(15,23,42,${0.35 * modal})`, zIndex: 9 }}>
          <Tarjeta style={{ left: 380, top: 220, width: 380, padding: "18px 20px", boxSizing: "border-box", opacity: modal, transform: `scale(${0.95 + 0.05 * modal})`, boxShadow: "0 20px 50px rgba(0,0,0,0.3)" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: TINTA }}>Nuevo interno</div>
            {[
              ["Número", "109", false],
              ["Nombre", NOMBRE_NUEVO.slice(0, letras), f > VC_NUEVO + 18 && f < VC_NUEVO + 44],
              ["Sale con", "Número general", false],
            ].map(([a, b, foco]) => (
              <div key={a as string} style={{ marginTop: 12 }}>
                <div style={{ fontSize: 12, color: TINTA_2 }}>{a}</div>
                <div style={{ height: 36, marginTop: 4, border: `1px solid ${foco ? "#60a5fa" : "#d1d5db"}`, boxShadow: foco ? "0 0 0 3px rgba(96,165,250,0.25)" : "none", borderRadius: 6, display: "flex", alignItems: "center", padding: "0 12px", fontSize: 14, color: TINTA }}>{b}</div>
              </div>
            ))}
            <div style={{ marginTop: 16, height: 38, borderRadius: 7, background: NAVY, color: "white", fontSize: 13.5, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 - pulsado(f, VC_GUARDA_INT) * 0.05})` }}>Guardar</div>
          </Tarjeta>
        </div>
      ) : null}
      <Dedo
        f={f}
        desde={16}
        hasta={160}
        toques={[VC_NUEVO, VC_NUEVO + 18, VC_GUARDA_INT, VC_TAB_NUM]}
        pts={[
          [16, 900, 600],
          [VC_NUEVO, 845, 142],
          [VC_NUEVO + 18, 570, 368],
          [VC_GUARDA_INT, 570, 488],
          [VC_TAB_NUM, 325, 85],
        ]}
      />
    </div>
  );
};

const COLA: [number, string, boolean][] = INTERNOS.map(([n, nombre]) => [n, nombre, [101, 103, 104, 105, 106, 107].includes(n)]);
export const VC_COLA_TILDE = 40;
export const VC_COLA_GUARDA = 96;
export const VCCola: React.FC<{ f: number }> = ({ f }) => {
  const aviso = aparece(f, VC_COLA_GUARDA + 6);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Titulo t="Configuración" x={220} y={20} />
      <Pestanas activa="Cola" f={f} />
      <Tarjeta style={{ left: 220, top: 118, width: 690, padding: "14px 16px", boxSizing: "border-box", border: `1px solid ${BORDE}` }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: TINTA }}>Cola</div>
        <div style={{ fontSize: 12, color: TINTA_2, marginTop: 4 }}>Les suena a todos a la vez y atiende el primero que contesta.</div>
        <div style={{ fontSize: 12, color: TINTA, marginTop: 12 }}>Personas</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", rowGap: 14, marginTop: 10 }}>
          {COLA.map(([n, nombre, on]) => {
            const tilde = on || (n === 100 && f >= VC_COLA_TILDE + 2);
            const p = n === 100 ? pulsado(f, VC_COLA_TILDE) : 0;
            return (
              <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, color: TINTA }}>
                <div style={{ width: 17, height: 17, borderRadius: 3, border: `1.5px solid ${tilde ? NAVY : "#9ca3af"}`, background: tilde ? NAVY : "white", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + p * 0.3})` }}>{tilde ? <Icono d={I.check} s={12} c="white" w={3} /> : null}</div>
                {n} {nombre}
              </div>
            );
          })}
        </div>
        {[
          ["Segundos que suena en cada vuelta", "15"],
          ["Espera máxima, en segundos", "300"],
        ].map(([a, b]) => (
          <div key={a} style={{ marginTop: 14 }}>
            <div style={{ fontSize: 12, color: TINTA }}>{a}</div>
            <div style={{ width: 300, height: 36, marginTop: 4, border: "1px solid #d1d5db", borderRadius: 6, display: "flex", alignItems: "center", padding: "0 12px", fontSize: 14, color: TINTA }}>{b}</div>
          </div>
        ))}
        <div style={{ display: "inline-block", marginTop: 14, background: NAVY, color: "white", fontSize: 13, fontWeight: 600, borderRadius: 7, padding: "10px 34px", transform: `scale(${1 - pulsado(f, VC_COLA_GUARDA) * 0.06})` }}>Guardar</div>
      </Tarjeta>
      <Tarjeta style={{ left: 220, top: 532, width: 690, padding: "14px 16px", boxSizing: "border-box", border: `1px solid ${BORDE}` }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: TINTA }}>Música de espera</div>
        <div style={{ fontSize: 12, color: TINTA_2, marginTop: 4 }}>La escucha el cliente hasta que lo atienden. MP3 o WAV, hasta 8 MB.</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
          <div>
            <div style={{ fontSize: 13.5, color: TINTA }}>Música de espera</div>
            <div style={{ fontSize: 11.5, color: TINTA_2 }}>Sin audio propio</div>
          </div>
          <Boton t="Subir" c="white" bg={NAVY} borde={NAVY} s={12.5} />
        </div>
      </Tarjeta>
      <div style={{ position: "absolute", left: 600, top: 128, opacity: aviso, transform: `translateY(${(1 - aviso) * 14}px)`, background: "#14532d", color: "white", fontSize: 13, fontWeight: 600, borderRadius: 8, padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, boxShadow: "0 8px 20px rgba(0,0,0,0.25)", zIndex: 8 }}>
        <Icono d={I.check} s={16} c="#4ade80" w={3} /> Cola guardada: 7 personas atienden
      </div>
      <Dedo f={f} desde={14} hasta={140} toques={[VC_COLA_TILDE, VC_COLA_GUARDA]} pts={[[14, 900, 600], [VC_COLA_TILDE, 245, 226], [VC_COLA_GUARDA, 290, 474]]} />
    </div>
  );
};
