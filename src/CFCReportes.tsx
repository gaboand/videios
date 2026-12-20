import { interpolate } from "remotion";
import { aparece, Boton, BORDE, clamp, FiltroPeriodo, I, Icono, Lectura, num, Pastilla, pct, pulsado, Puntero, sube, Tarjeta, TINTA, TINTA_2, Volver } from "./CFCBase";

// Middle screens of the full Contact Flow video: templates (tablet), campaign
// results (notebook), the WhatsApp inbox answered by the bot (notebook),
// channel comparison (tablet), segmentation (straight tablet) and units (tablet).
// Each receives f = frames since its scene started. Content areas: notebook
// 1224 x 748, tablet 1124 x 768.

// ---------- 5. Message templates (tablet) ----------
const PLANTILLAS: [string, string, string, string[], number][] = [
  ["Email", "aviso_vencimiento", "Aviso de vencimiento", ["contact.firstName", "contact.lastName", "link"], 2840],
  ["Email", "primer_reclamo", "Primer reclamo", ["contact.firstName", "contact.lastName", "empresa", "link"], 1325],
  ["Email", "segundo_reclamo", "Segundo reclamo", ["contact.firstName", "contact.entity", "contact.totalUpdatedDebt"], 600],
  ["SMS", "aviso_vencimiento_sms", "Aviso de vencimiento", ["contact.firstName", "contact.lastName"], 96],
  ["SMS", "recordatorio_pago", "Recordatorio de pago", ["contact.firstName", "link"], 48],
  ["WhatsApp", "aviso-de-vencimiento", "Aviso de vencimiento", ["contact.firstName"], 150],
  ["WhatsApp", "recordatorio-de-pago", "Recordatorio de pago", ["contact.firstName", "contact.entity"], 70],
  ["WhatsApp", "confirmacion-de-acuerdo", "Confirmación de acuerdo", [], 40],
];
const COLOR_CANAL: Record<string, [string, string]> = { Email: ["#7c3aed", "#f3e8ff"], SMS: ["#1d4ed8", "#dbeafe"], WhatsApp: ["#15803d", "#dcfce7"] };
export const Plantillas: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <div style={{ position: "absolute", left: 40, top: 30, fontSize: 24, fontWeight: 700, color: TINTA }}>Plantillas de mensajes</div>
    <Boton t="+ Nueva plantilla" c="white" bg="#1e3a8a" borde="#1e3a8a" s={13} style={{ position: "absolute", right: 40, top: 26, padding: "9px 14px" }} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 76, borderTop: `1px solid ${BORDE}` }} />
    <div style={{ position: "absolute", left: 40, right: 60, top: 92, fontSize: 12.5, color: TINTA_2, lineHeight: 1.55, fontWeight: 500 }}>
      Los nodos “Enviar SMS”, “Enviar email” y “Enviar WhatsApp” de un flujo mandan una de estas plantillas. El texto puede llevar variables entre llaves dobles, por ejemplo {"{{contact.firstName}}"}, que se reemplazan por los datos del contacto en el momento del envío. En WhatsApp el texto es una plantilla aprobada: acá se elige cuál y con qué se llena cada parámetro.
    </div>
    <div style={{ position: "absolute", left: 40, top: 176, display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: TINTA }}>
      Canal <Boton t="Todos   ⌄" /> <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: TINTA_2 }}><span style={{ width: 12, height: 12, border: "1px solid #9ca3af", borderRadius: 2 }} /> Sólo activas</span>
    </div>
    <Tarjeta style={{ left: 40, top: 220, width: 1044, overflow: "hidden" }}>
      <div style={{ height: 42, background: "#0b3c6c", display: "flex", alignItems: "center", color: "white", fontSize: 12, fontWeight: 600, padding: "0 16px" }}>
        <div style={{ width: 92 }}>CANAL</div>
        <div style={{ width: 190 }}>CÓDIGO</div>
        <div style={{ width: 186 }}>NOMBRE</div>
        <div style={{ width: 340 }}>VARIABLES</div>
        <div style={{ width: 86 }}>ENVIADOS</div>
        <div>ESTADO</div>
      </div>
      {PLANTILLAS.map(([canal, cod, nom, vars, env], i) => {
        const a = aparece(f, 4 + i * 4);
        const [c, bg] = COLOR_CANAL[canal];
        return (
          <div key={cod} style={{ height: 52, borderBottom: `1px solid ${BORDE}`, display: "flex", alignItems: "center", padding: "0 16px", fontSize: 12.5, color: TINTA, opacity: a, transform: `translateX(${(1 - a) * 20}px)` }}>
            <div style={{ width: 92 }}>
              <Pastilla t={canal} c={c} bg={bg} s={10.5} />
            </div>
            <div style={{ width: 190, fontWeight: 500 }}>{cod}</div>
            <div style={{ width: 186 }}>{nom}</div>
            <div style={{ width: 340, display: "flex", flexWrap: "wrap", gap: 4 }}>
              {vars.length ? vars.map((v) => <span key={v} style={{ fontSize: 10.5, background: "#eef1f5", borderRadius: 10, padding: "3px 8px" }}>{v}</span>) : <span style={{ color: TINTA_2 }}>ninguna</span>}
            </div>
            <div style={{ width: 86, fontWeight: 500 }}>{num(env * sube(f, 10 + i * 4, 34))}</div>
            <div style={{ width: 70 }}>
              <Pastilla t="Activa" c="#15803d" bg="#dcfce7" s={10.5} />
            </div>
            <Boton t="Editar" c="white" bg="#1e3a8a" borde="#1e3a8a" s={11.5} style={{ padding: "6px 10px" }} />
          </div>
        );
      })}
    </Tarjeta>
  </div>
);

// ---------- 6. Campaign results, halfway through (notebook) ----------
// Every 0.3 s a case leaves Pendientes, another one ends and a result card grows.
type Res = { n: string; c: string; base: number; sub: string; r: number; mas?: string };
const RES: Res[] = [
  { n: "Compromiso logrado", c: "#16a34a", base: 43, sub: "Agendado", r: 39 / 72, mas: "+3 más" },
  { n: "Contacto sin cierre", c: "#34d399", base: 38, sub: "Sin acuerdo, se brindó teléfono", r: 1 },
  { n: "Se dejó mensaje", c: "#8b5cf6", base: 393, sub: "Se dejó mensaje", r: 1 },
  { n: "Negativa del deudor", c: "#f97316", base: 14, sub: "Rechazó la gestión", r: 18 / 23, mas: "+1 más" },
  { n: "Contacto con tercero", c: "#3b82f6", base: 11, sub: "Atendió un tercero", r: 1 },
  { n: "No contesta", c: "#eab308", base: 91, sub: "Ocupado", r: 59 / 152, mas: "+2 más" },
  { n: "Búsqueda de datos", c: "#ef4444", base: 130, sub: "Apagado o sin señal", r: 213 / 216, mas: "+3 más" },
  { n: "Errores técnicos", c: "#6b7280", base: 0, sub: "Falla nuestra o del proveedor: no dice nada del caso.", r: 0 },
];
const SECUENCIA = [2, 6, 2, 5, 2, 0, 6, 2, 1, 2, 5, 2, 6, 3];
const PASO = 9;
export const Resultados: React.FC<{ f: number }> = ({ f }) => {
  const pasos = Math.max(0, Math.min(SECUENCIA.length, Math.floor((f - 10) / PASO) + 1));
  const discados = 720 + pasos;
  const cuenta = RES.map((r, i) => r.base + SECUENCIA.slice(0, pasos).filter((k) => k === i).length);
  const ultimo = pasos > 0 ? SECUENCIA[pasos - 1] : -1;
  const brillo = pasos > 0 ? interpolate(f - (10 + (pasos - 1) * PASO), [0, 12], [1, 0], clamp) : 0;
  const enCurso = 12 + (pasos % 3 === 1 ? 1 : 0);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 100, top: 18 }}>
        <Volver t="Volver a campañas" />
        <div style={{ fontSize: 26, fontWeight: 700, color: TINTA, marginTop: 6 }}>Entidad</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8, fontSize: 12.5, color: TINTA_2 }}>
          <Pastilla t="EN CURSO" c="#1d4ed8" bg="#dbeafe" /> · Intervalo 3s
        </div>
      </div>
      <Boton t="Métricas" s={13} style={{ position: "absolute", right: 100, top: 40, padding: "9px 14px" }} />
      <div style={{ position: "absolute", left: 100, right: 100, top: 116, height: 54, borderRadius: 10, background: "#eef7fd", border: "1px solid #cfe6f7", display: "flex", alignItems: "center", gap: 12, padding: "0 16px" }}>
        <div style={{ width: 30, height: 30, borderRadius: 7, background: "#1d7fc4", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icono d={I.reloj} s={18} />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#0b3c6c" }}>Programación activa</div>
          <div style={{ fontSize: 12.5, color: "#0b3c6c", marginTop: 2 }}>Lun a Vie 09:00–20:00 · Sáb 09:00–13:00 (AR)</div>
        </div>
        <div style={{ flex: 1 }} />
        <Boton t="Cancelar programación" s={11.5} />
      </div>
      <Tarjeta style={{ left: 100, right: 100, top: 184, height: 88, padding: "14px 18px", boxSizing: "border-box" }}>
        <div style={{ display: "flex" }}>
          {[
            ["Casos en campaña", "1.201", ""],
            ["Discados", num(discados), `${Math.round((discados / 1201) * 100)}%`],
            ["Pendientes", num(469 - pasos), `${Math.round(((469 - pasos) / 1201) * 100)}%`],
            ["Sin datos", "0", "0%"],
            ["En curso", String(enCurso), ""],
          ].map(([k, v, s]) => (
            <div key={k} style={{ flex: 1 }}>
              <div style={{ fontSize: 11.5, color: TINTA }}>{k}</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: TINTA, marginTop: 2 }}>
                {v} <span style={{ fontSize: 11, fontWeight: 400 }}>{s}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ height: 7, borderRadius: 4, background: "#e5e7eb", marginTop: 10 }}>
          <div style={{ width: `${(discados / 1201) * 100}%`, height: "100%", borderRadius: 4, background: "#1f6f8b" }} />
        </div>
      </Tarjeta>
      <div style={{ position: "absolute", left: 100, right: 100, top: 288, display: "flex", alignItems: "center" }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: TINTA }}>Resultados</div>
        <div style={{ flex: 1 }} />
        <Boton t="Pendientes de llamar" c="#1d4ed8" borde="#c7d7f5" s={12} />
        <Boton t="Ver todos los contactos" c="#1d4ed8" borde="#c7d7f5" s={12} style={{ marginLeft: 8 }} />
      </div>
      {RES.map((r, i) => {
        const x = 100 + (i % 4) * 262;
        const y = 326 + Math.floor(i / 4) * 170;
        const n = cuenta[i];
        const p = (n / discados) * 100;
        const luz = i === ultimo ? brillo : 0;
        return (
          <Tarjeta key={r.n} style={{ left: x, top: y, width: 250, height: 156, padding: "14px 16px", boxSizing: "border-box", border: `1px solid ${BORDE}`, background: `rgba(${luz > 0 ? "232,241,253" : "255,255,255"}, 1)`, boxShadow: luz > 0 ? `0 0 0 ${2 * luz}px rgba(59,130,246,${0.6 * luz})` : "0 1px 4px rgba(20,30,50,0.06)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13.5, fontWeight: 600, color: TINTA }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: r.c }} />
              {r.n}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: 8 }}>
              <span style={{ fontSize: 25, fontWeight: 700, color: TINTA, transform: `scale(${1 + luz * 0.12})`, transformOrigin: "0 100%", display: "inline-block" }}>{num(n)}</span>
              <span style={{ fontSize: 13, color: TINTA }}>{pct(p)}</span>
            </div>
            <div style={{ height: 4, borderRadius: 2, background: "#e5e7eb", marginTop: 6 }}>
              <div style={{ width: `${Math.max(2, p)}%`, height: "100%", borderRadius: 2, background: i === 2 ? "#1f6f8b" : "#7fb5cf" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 12, color: TINTA }}>
              <span style={{ maxWidth: r.r ? 170 : 218, lineHeight: 1.3 }}>{r.sub}</span>
              {r.r ? <span style={{ fontWeight: 600 }}>{num(Math.round(n * r.r))}</span> : null}
            </div>
            {r.mas ? <div style={{ fontSize: 12, color: TINTA_2, marginTop: 2 }}>{r.mas}</div> : null}
          </Tarjeta>
        );
      })}
    </div>
  );
};

// ---------- 9. WhatsApp inbox answered by the bot (notebook) ----------
type Msj = { t: string; bot: boolean; en: number; meta?: string };
type Charla = { n: string; dni: string; tel: string; deuda: string; dias: string; fecha: string; msjs: Msj[]; escribe: [number, number][] };
const CHARLAS: Charla[] = [
  {
    n: "Christian Martinez",
    dni: "27.418.545",
    tel: "11 XXXXX 290",
    deuda: "$ 508.000",
    dias: "13 días",
    fecha: "20/09",
    msjs: [
      { t: "Hola, soy Lucía, asistente de Banco Entidad. ¿En qué te puedo ayudar?", bot: true, en: -99, meta: "Bot · 20/09 · Leído" },
      { t: "Hola, quiero pagar la cuota vencida", bot: false, en: 8 },
      { t: "Perfecto, Christian. ¿Te queda bien pagar los $508.000 el 28 de septiembre?", bot: true, en: 44, meta: "Bot · 20/09 · Leído" },
      { t: "Sí, dale", bot: false, en: 70 },
      { t: "Listo, quedó agendado. Te mando la confirmación. ¡Gracias!", bot: true, en: 98, meta: "Bot · 20/09 · Entregado" },
    ],
    escribe: [
      [18, 44],
      [78, 98],
    ],
  },
  {
    n: "Laura Benítez",
    dni: "30.845.112",
    tel: "11 XXXXX 834",
    deuda: "$ 320.000",
    dias: "45 días",
    fecha: "20/09",
    msjs: [
      { t: "Hola Laura, te escribimos desde Banco Entidad por tu cuota vencida.", bot: true, en: -99, meta: "Bot · 20/09 · Leído" },
      { t: "¿Puedo pagar en dos veces?", bot: false, en: 112 },
      { t: "Sí, Laura. Te propongo dos pagos: el 25/09 y el 10/10. ¿Te sirve?", bot: true, en: 162, meta: "Bot · 20/09 · Leído" },
      { t: "Perfecto, gracias", bot: false, en: 186 },
    ],
    escribe: [[140, 162]],
  },
  {
    n: "Diego Fernández",
    dni: "25.630.987",
    tel: "11 XXXXX 502",
    deuda: "$ 185.400",
    dias: "62 días",
    fecha: "20/09",
    msjs: [
      { t: "¿Qué día y horario te viene bien para que te llamemos?", bot: true, en: -99, meta: "Bot · 20/09 · Leído" },
      { t: "Mañana a las 10", bot: false, en: 194 },
      { t: "Agendado ✔ Te llamamos mañana a las 10.", bot: true, en: 228, meta: "Bot · 20/09 · Entregado" },
    ],
    escribe: [[212, 228]],
  },
  { n: "Mariana López", dni: "33.102.476", tel: "11 XXXXX 091", deuda: "$ 96.700", dias: "34 días", fecha: "19/09", msjs: [{ t: "Perfecto, quedamos que pagás el total el 30/09.", bot: true, en: -99 }], escribe: [] },
  { n: "Sergio Acosta", dni: "22.754.390", tel: "11 XXXXX 417", deuda: "$ 742.300", dias: "210 días", fecha: "19/09", msjs: [{ t: "Para poder ayudarte necesito identificarte.", bot: true, en: -99 }], escribe: [] },
  { n: "Paula Ríos", dni: "36.219.804", tel: "11 XXXXX 766", deuda: "$ 58.900", dias: "18 días", fecha: "18/09", msjs: [{ t: "¡Gracias por tu pago, Paula!", bot: true, en: -99 }], escribe: [] },
];
// Moments when another chat jumps to the top, and when the view moves to it.
const SUBE: [number, number][] = [
  [112, 1],
  [194, 2],
];
const ABRE: [number, number][] = [
  [0, 0],
  [128, 1],
  [206, 2],
];
export const WSP_TOMAR = 256;
const orden = (f: number) => {
  let o = [0, 1, 2, 3, 4, 5];
  for (const [t, c] of SUBE) {
    if (f >= t) {
      o = [c, ...o.filter((x) => x !== c)];
    }
  }
  return o;
};
const Escribiendo: React.FC<{ f: number; bot: boolean }> = ({ f, bot }) => (
  <div style={{ alignSelf: bot ? "flex-end" : "flex-start", background: bot ? "#d9fdd3" : "white", borderRadius: 10, padding: "10px 14px", display: "flex", gap: 5, boxShadow: "0 1px 1px rgba(0,0,0,0.08)", flexShrink: 0, marginTop: 8 }}>
    {[0, 1, 2].map((k) => (
      <div key={k} style={{ width: 7, height: 7, borderRadius: "50%", background: "#6b7280", opacity: 0.35 + 0.65 * Math.max(0, Math.sin((f - k * 4) / 4)) }} />
    ))}
  </div>
);
export const WhatsApp: React.FC<{ f: number }> = ({ f }) => {
  const abierta = [...ABRE].reverse().find(([t]) => f >= t)?.[1] ?? 0;
  const ch = CHARLAS[abierta];
  const ord = orden(f);
  const ordPrevio = orden(f - 12);
  const tomada = f >= WSP_TOMAR + 4;
  const cambio = interpolate(f, [ABRE.find(([, c]) => c === abierta)?.[0] ?? 0, (ABRE.find(([, c]) => c === abierta)?.[0] ?? 0) + 8], [0, 1], clamp);
  const ultimo = (c: Charla) => [...c.msjs].reverse().find((m) => m.en <= f);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 20, top: 14 }}>
        <div style={{ fontSize: 12, color: "#1d7fc4" }}>← Volver al inicio</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: TINTA, marginTop: 2 }}>WhatsApp</div>
      </div>
      <Tarjeta style={{ left: 20, top: 70, width: 1184, height: 664, overflow: "hidden", border: `1px solid ${BORDE}` }}>
        {/* Chat list */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 290, bottom: 0, borderRight: `1px solid ${BORDE}` }}>
          <div style={{ margin: 12, height: 34, border: `1px solid ${BORDE}`, borderRadius: 6, display: "flex", alignItems: "center", gap: 8, padding: "0 10px", fontSize: 12.5, color: "#9ca3af" }}>
            <Icono d={I.lupa} s={15} c={TINTA_2} /> Buscar nombre, DNI o teléfono
          </div>
          <div style={{ display: "flex", gap: 6, padding: "0 12px" }}>
            {["Todas", "Bot", "Personas", "Sin leer"].map((t, i) => (
              <span key={t} style={{ fontSize: 12, fontWeight: 500, color: i ? TINTA : "#1d4ed8", border: `1px solid ${i ? BORDE : "#93c5fd"}`, background: i ? "white" : "#eff6ff", borderRadius: 14, padding: "5px 11px" }}>
                {t}
              </span>
            ))}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 96, bottom: 0, overflow: "hidden" }}>
            {CHARLAS.map((c, i) => {
              const y0 = ordPrevio.indexOf(i) * 92;
              const y1 = ord.indexOf(i) * 92;
              const t = SUBE.find(([tt]) => f >= tt && f < tt + 12);
              const y = t ? interpolate(f, [t[0], t[0] + 12], [y0, y1], clamp) : y1;
              const sinLeer = SUBE.some(([tt, cc]) => cc === i && f >= tt) && abierta !== i && !(ABRE.some(([tt, cc]) => cc === i && f >= tt));
              const u = ultimo(c);
              return (
                <div key={c.n} style={{ position: "absolute", left: 0, right: 0, top: y, height: 92, padding: "10px 12px", boxSizing: "border-box", background: abierta === i ? "#eaf2fd" : "white", borderBottom: `1px solid ${BORDE}`, zIndex: t && t[1] === i ? 2 : 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: TINTA }}>{c.n}</span>
                    <span style={{ fontSize: 11, color: TINTA_2 }}>{c.fecha}</span>
                  </div>
                  <div style={{ fontSize: 11, color: TINTA_2, marginTop: 2 }}>
                    DNI {c.dni} · {c.tel}
                  </div>
                  <div style={{ fontSize: 11, color: TINTA_2 }}>
                    Deuda {c.deuda} · {c.dias}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                    {u?.bot ? <Pastilla t="Bot" c="#1d4ed8" bg="#dbeafe" s={10} /> : null}
                    <span style={{ fontSize: 11.5, color: sinLeer ? TINTA : TINTA_2, fontWeight: sinLeer ? 600 : 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 200 }}>{u?.t}</span>
                    {sinLeer ? <span style={{ marginLeft: "auto", minWidth: 18, height: 18, borderRadius: 9, background: "#22c55e", color: "white", fontSize: 10.5, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>1</span> : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {/* Conversation */}
        <div style={{ position: "absolute", left: 290, top: 0, width: 624, bottom: 0, borderRight: `1px solid ${BORDE}` }}>
          <div style={{ height: 54, borderBottom: `1px solid ${BORDE}`, display: "flex", alignItems: "center", padding: "0 14px", background: "white" }}>
            <div style={{ opacity: cambio }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: TINTA }}>{ch.n}</div>
              <div style={{ fontSize: 11.5, color: tomada ? "#15803d" : TINTA_2, fontWeight: tomada ? 600 : 400 }}>{tomada ? "La atiende Martín Guzmán" : "La atiende el bot"}</div>
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ fontSize: 13, fontWeight: 600, color: "white", background: tomada ? "#15803d" : "#1d8fe1", borderRadius: 6, padding: "9px 14px", transform: `scale(${1 - pulsado(f, WSP_TOMAR) * 0.06})` }}>{tomada ? "Charla tomada" : "Tomar charla"}</div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 54, bottom: 0, background: "#efeae2", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 18px 16px", overflow: "hidden", opacity: cambio }}>
            {ch.msjs
              .filter((m) => m.en <= f)
              .map((m, i) => {
                const a = aparece(f, m.en);
                return (
                  <div key={i} style={{ alignSelf: m.bot ? "flex-end" : "flex-start", maxWidth: 430, marginTop: 10, flexShrink: 0, opacity: m.en < 0 ? 1 : a, transform: `translateY(${m.en < 0 ? 0 : (1 - a) * 10}px)`, background: m.bot ? "#d9fdd3" : "white", borderRadius: 8, padding: "9px 12px", boxShadow: "0 1px 1px rgba(0,0,0,0.08)" }}>
                    <div style={{ fontSize: 13.5, color: "#111b21", lineHeight: 1.4 }}>{m.t}</div>
                    <div style={{ fontSize: 10.5, color: "#667781", textAlign: "right", marginTop: 3 }}>{m.meta ?? "20/09"}</div>
                  </div>
                );
              })}
            {ch.escribe.some(([a, b]) => f >= a && f < b) ? <Escribiendo f={f} bot /> : null}
          </div>
        </div>
        {/* Customer data */}
        <div style={{ position: "absolute", left: 914, top: 0, right: 0, bottom: 0, padding: "16px 16px", opacity: cambio }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: TINTA }}>Datos del cliente</div>
          {[
            ["Nombre", ch.n],
            ["DNI", ch.dni],
            ["WhatsApp", ch.tel],
            ["Teléfonos", ch.tel.replace(/\d{3}$/, "617")],
            ["Emails", `${ch.n[0].toLowerCase()}•••••@correo.com`],
            ["Entidad", "Entidad"],
            ["Deuda", ch.deuda],
            ["Atraso", ch.dias],
            ["Contenedor", "Email"],
          ].map(([k, v]) => (
            <div key={k} style={{ marginTop: 10 }}>
              <div style={{ fontSize: 11, color: TINTA_2 }}>{k}</div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: TINTA, marginTop: 1 }}>{v}</div>
            </div>
          ))}
        </div>
      </Tarjeta>
      <Puntero f={f} desde={232} clics={[WSP_TOMAR]} pts={[[232, 700, 500], [WSP_TOMAR, 860, 96]]} />
    </div>
  );
};

// ---------- 10. Channel comparison (tablet) ----------
const COMPARA: [string, number, number, number, number, number][] = [
  ["Email", 4765, 667, 524, 238, 35.7],
  ["SMS", 144, 26, 19, 9, 1.3],
  ["WhatsApp", 260, 112, 94, 47, 7.1],
];
export const Comparacion: React.FC<{ f: number }> = ({ f }) => {
  const k = sube(f, 6, 30);
  const luz = sube(f, 46, 14);
  const lectura = aparece(f, 58);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 32, top: 22 }}>
        <Volver />
        <div style={{ fontSize: 23, fontWeight: 700, color: TINTA, marginTop: 4 }}>Comparación de canales</div>
        <div style={{ fontSize: 12.5, color: TINTA_2, marginTop: 3 }}>Qué rindió cada canal sobre los clientes a los que les escribiste</div>
      </div>
      <div style={{ position: "absolute", right: 30, top: 22 }}>
        <FiltroPeriodo s={0.86} />
      </div>
      <Tarjeta style={{ left: 32, top: 124, width: 1060, padding: "16px 18px 12px", boxSizing: "border-box" }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: TINTA }}>Email, SMS y WhatsApp</div>
        <div style={{ marginTop: 12, height: 44, background: "#0b3c6c", borderRadius: 8, display: "flex", alignItems: "center", color: "white", fontSize: 12.5, fontWeight: 600, padding: "0 16px" }}>
          {["CANAL", "ENVIADOS", "RESPONDIERON", "SE IDENTIFICARON", "PROMESAS", "MONTO PROMETIDO"].map((t, i) => (
            <div key={t} style={{ width: [170, 150, 210, 210, 160, 120][i] }}>
              {t}
            </div>
          ))}
        </div>
        {COMPARA.map(([c, env, resp, ident, prom, monto], i) => {
          const wsp = c === "WhatsApp";
          return (
            <div key={c} style={{ position: "relative", height: 48, borderBottom: i < 2 ? `1px solid ${BORDE}` : "none", display: "flex", alignItems: "center", padding: "0 16px", fontSize: 14, color: TINTA, fontWeight: 600, background: wsp ? `rgba(220,252,231,${luz})` : "transparent", borderRadius: 6 }}>
              {wsp ? <div style={{ position: "absolute", left: 0, top: 8, bottom: 8, width: 4, borderRadius: 2, background: "#22c55e", opacity: luz }} /> : null}
              <div style={{ width: 170 }}>{c}</div>
              <div style={{ width: 150 }}>{num(env * k)}</div>
              {[resp, ident, prom].map((v, j) => (
                <div key={j} style={{ width: [210, 210, 160][j] }}>
                  {num(v * k)} <span style={{ fontSize: 11, fontWeight: wsp && j === 0 ? 700 : 400, color: wsp && j === 0 ? "#15803d" : TINTA_2 }}>{Math.round((v / env) * 100)}%</span>
                </div>
              ))}
              <div style={{ width: 120 }}>$ {(monto * k).toFixed(1).replace(".", ",")} MM</div>
            </div>
          );
        })}
      </Tarjeta>
      <div style={{ position: "absolute", left: 32, top: 378, width: 1060, opacity: lectura, transform: `translateY(${(1 - lectura) * 14}px)` }}>
        <Lectura texto="El canal que más rindió es WhatsApp: respuestas del 43% de los clientes a los que les escribiste." fecha="20/09/2026, 16:09" style={{ position: "relative", width: "100%" }} />
      </div>
    </div>
  );
};

// ---------- 11. Case segmentation (notebook) ----------
const SEG: [string, string, number, number, string, number][] = [
  ["Compromiso logrado", "#16a34a", 535, 6.0, "Transferido a un representante", 357],
  ["Contacto sin cierre", "#34d399", 473, 5.3, "Mal momento", 473],
  ["Se dejó mensaje", "#8b5cf6", 4870, 54.6, "Se dejó mensaje", 4870],
  ["Negativa del deudor", "#f97316", 169, 1.9, "El cliente cortó", 169],
  ["Contacto con tercero", "#3b82f6", 134, 1.5, "Atendió alguien que conoce al titular", 134],
  ["No contesta", "#eab308", 1133, 12.7, "Ocupado", 566],
  ["Búsqueda de datos", "#ef4444", 1606, 18.0, "Número inexistente", 988],
  ["Errores técnicos", "#6b7280", 0, 0, "Falla técnica del operador", 0],
];
const BARRA: [number, string][] = [
  [2, "#1f6f8b"],
  [6, "#a8d4e6"],
  [5, "#7fb5cf"],
  [0, "#0b3550"],
  [1, "#164e6b"],
  [3, "#2f86a6"],
  [4, "#5ea7c4"],
  [7, "#c7e3ee"],
];
export const Segmentacion: React.FC<{ f: number }> = ({ f }) => {
  const k = sube(f, 8, 40);
  const lectura = aparece(f, 70);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 24, top: 14 }}>
        <Volver />
        <div style={{ fontSize: 23, fontWeight: 700, color: TINTA, marginTop: 4 }}>Segmentación de casos</div>
        <div style={{ fontSize: 12.5, color: TINTA_2, marginTop: 3 }}>Distribución de los casos gestionados por Contact Flow</div>
      </div>
      <div style={{ position: "absolute", right: 24, top: 12 }}>
        <FiltroPeriodo s={0.8} />
      </div>
      {[
        [I.barras, "Casos gestionados", num(8920 * k), `${num(12040 * k)} llamados`],
        [I.telefono, "Ratio de contacto", pct(14.7 * k), `${num(1311 * k)} contactados`],
        [I.usuarios, "A búsqueda de datos", num(1606 * k), "teléfono inválido"],
        ["M12 4 V20 M16 7 C16 5 8 5 8 8 C8 11 16 11 16 15 C16 18 8 18 8 16", "Deuda alcanzada", `$ ${num(1338 * k)} MM`, ""],
      ].map(([ic, t, v, s], i) => (
        <Tarjeta key={t} style={{ left: 24 + i * 272, top: 104, width: 260, height: 74, display: "flex", alignItems: "center", gap: 14, padding: "0 16px", boxSizing: "border-box" }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icono d={ic} s={18} c={TINTA} />
          </div>
          <div>
            <div style={{ fontSize: 11.5, color: TINTA }}>{t}</div>
            <div style={{ fontSize: 21, fontWeight: 700, color: TINTA }}>{v}</div>
            {s ? <div style={{ fontSize: 10.5, color: TINTA_2 }}>{s}</div> : null}
          </div>
        </Tarjeta>
      ))}
      <Tarjeta style={{ left: 24, top: 192, width: 1076, height: 128, padding: "14px 18px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: TINTA }}>Distribución de resultados</div>
          <div style={{ display: "flex", background: "#e6e9ef", borderRadius: 8, padding: 3, fontSize: 11.5 }}>
            <span style={{ background: "white", borderRadius: 6, padding: "4px 10px", fontWeight: 600 }}>Porcentaje</span>
            <span style={{ padding: "4px 10px", color: TINTA_2 }}>Cantidad</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 3, marginTop: 12, height: 14 }}>
          {BARRA.map(([i, c]) => (
            <div key={i} style={{ flexGrow: Math.max(SEG[i][3], 3.4) * k + 0.001, background: c, borderRadius: 2 }} />
          ))}
        </div>
        <div style={{ display: "flex", gap: 3, marginTop: 8 }}>
          {BARRA.map(([i]) => (
            <div key={i} style={{ flexGrow: Math.max(SEG[i][3], 3.4), flexBasis: 0, fontSize: 10.5, color: TINTA, opacity: k, lineHeight: 1.25 }}>
              <div style={{ fontWeight: 700, fontSize: 12 }}>
                <span style={{ display: "inline-block", width: 7, height: 7, borderRadius: 2, background: SEG[i][1], marginRight: 4 }} />
                {pct(SEG[i][3])}
              </div>
              {SEG[i][0]}
            </div>
          ))}
        </div>
      </Tarjeta>
      <div style={{ position: "absolute", left: 24, right: 24, top: 336, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: TINTA }}>Detalle por categoría</div>
        <Boton t="Ver detalle completo" c="#1d4ed8" borde="#c7d7f5" s={12} />
      </div>
      {SEG.map(([n, c, v, p, sub, sv], i) => {
        const a = aparece(f, 14 + i * 3);
        return (
          <Tarjeta key={n} style={{ left: 24 + (i % 4) * 272, top: 370 + Math.floor(i / 4) * 124, width: 260, height: 108, padding: "12px 16px", boxSizing: "border-box", opacity: a, transform: `translateY(${(1 - a) * 12}px)`, border: `1px solid ${BORDE}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13.5, fontWeight: 600, color: TINTA }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
              {n}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: 6 }}>
              <span style={{ fontSize: 23, fontWeight: 700, color: TINTA }}>{num(v * k)}</span>
              <span style={{ fontSize: 13, color: TINTA }}>{pct(p)}</span>
            </div>
            <div style={{ height: 4, borderRadius: 2, background: "#e5e7eb", marginTop: 5 }}>
              <div style={{ width: `${Math.max(2, p) * k}%`, height: "100%", borderRadius: 2, background: i === 2 ? "#1f6f8b" : "#7fb5cf" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 9, fontSize: 11.5, color: TINTA }}>
              <span>{sub}</span>
              <span style={{ fontWeight: 600 }}>{num(sv * k)}</span>
            </div>
          </Tarjeta>
        );
      })}
      <div style={{ position: "absolute", left: 24, top: 626, width: 1076, opacity: lectura, transform: `translateY(${(1 - lectura) * 14}px)` }}>
        <Lectura texto="La categoría más frecuente es “Se dejó mensaje” con 4.870 casos (54,6%). Le sigue “Búsqueda de datos” con 18,0%." fecha="20/09/2026, 15:52" style={{ position: "relative", width: "100%" }} />
      </div>
    </div>
  );
};

// ---------- 13. Units per channel (tablet) ----------
const UNIDADES: [string, string, number, number, number][] = [
  [I.telefono, "Llamados", 4500, 1500, 75],
  [I.sms, "SMS", 856, 144, 86],
  [I.sobre, "Emails", 15235, 4765, 76],
  [I.wsp, "WhatsApp", 3240, 260, 93],
];
export const Unidades: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <div style={{ position: "absolute", left: 40, top: 34, fontSize: 24, fontWeight: 700, color: TINTA }}>Unidades</div>
    <div style={{ position: "absolute", left: 40, right: 40, top: 78, borderTop: `1px solid ${BORDE}` }} />
    <div style={{ position: "absolute", left: 40, top: 100, width: 620, fontSize: 13.5, color: TINTA_2, lineHeight: 1.55, fontWeight: 500 }}>
      Las unidades disponibles de cada canal. Cada llamado, SMS, email o WhatsApp que sale usa una. Cuando un canal se queda sin unidades, sus campañas se frenan hasta la próxima carga.
    </div>
    {UNIDADES.map(([ic, n, disp, usadas, barra], i) => {
      const a = aparece(f, 6 + i * 5);
      const k = sube(f, 10 + i * 5, 34);
      return (
        <Tarjeta key={n} style={{ left: 40 + i * 264, top: 196, width: 252, height: 212, padding: "16px 16px", boxSizing: "border-box", border: `1px solid ${BORDE}`, opacity: a, transform: `translateY(${(1 - a) * 16}px)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, color: TINTA }}>
            <Icono d={ic} s={17} c="#1d5fd6" w={2.2} /> {n}
          </div>
          <div style={{ fontSize: 31, fontWeight: 700, color: TINTA, marginTop: 10 }}>{num(disp * k)}</div>
          <div style={{ fontSize: 13.5, color: TINTA_2 }}>disponibles</div>
          <div style={{ height: 6, borderRadius: 3, background: "#e5e7eb", marginTop: 10 }}>
            <div style={{ width: `${barra * k}%`, height: "100%", borderRadius: 3, background: "#1d5fd6" }} />
          </div>
          {[
            ["Usadas este mes", num(usadas * k)],
            ["Le dura", "~1 mes"],
            ["Próximo vencimiento", `${num(disp)} el 19/2`],
          ].map(([a1, b]) => (
            <div key={a1} style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginTop: 7, color: TINTA_2 }}>
              {a1} <span style={{ color: TINTA, fontWeight: 600 }}>{b}</span>
            </div>
          ))}
        </Tarjeta>
      );
    })}
  </div>
);
