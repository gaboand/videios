import { interpolate } from "remotion";
import { aparece, BORDE, clamp, Dedo, FUENTE, HEAD, I, Icono, Logo, num, pct, pulsado, sube, TINTA, TINTA_2 } from "./CFCBase";

// Phone screens of the full Contact Flow video (390 x 844): the email the
// customer gets, the chat with Lucía (the bot), the month dashboard and the
// change log. Each receives f = frames since its scene started. The top
// 96 px leave room for the status bar and the notch.

const MW = 390;
const BARRA = 96;
const Cabecera: React.FC<{ children?: React.ReactNode; menu?: boolean }> = ({ children, menu }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: MW, height: BARRA, background: HEAD, zIndex: 5 }}>
    <div style={{ position: "absolute", left: 18, right: 18, top: 50, display: "flex", alignItems: "center", gap: 12 }}>
      {menu ? <Icono d={I.menu} s={24} c="white" w={2.2} /> : null}
      <Logo w={86} />
      <div style={{ flex: 1 }} />
      {children}
    </div>
  </div>
);

// ---------- 7. The email ----------
export const EMAIL_TOQUE = 76;
export const Email: React.FC<{ f: number }> = ({ f }) => {
  const a = aparece(f, 4);
  const p = pulsado(f, EMAIL_TOQUE);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f3f4f6", fontFamily: FUENTE }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: MW, height: 150, background: "white", borderBottom: `1px solid ${BORDE}` }}>
        <div style={{ position: "absolute", left: 18, top: 56, fontSize: 15, color: "#1d4ed8", fontWeight: 500 }}>‹ Recibidos</div>
        <div style={{ position: "absolute", left: 18, top: 88, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#1e3a8a", color: "white", fontSize: 15, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>BE</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: TINTA }}>Banco Entidad</div>
            <div style={{ fontSize: 12, color: TINTA_2 }}>para mí · 09:12</div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 18, top: 166, fontSize: 19, fontWeight: 700, color: TINTA }}>Tu cuota está vencida</div>
      <div style={{ position: "absolute", left: 12, right: 12, top: 206, background: "white", borderRadius: 12, border: `1px solid ${BORDE}`, overflow: "hidden", opacity: a, transform: `translateY(${(1 - a) * 20}px)` }}>
        <div style={{ height: 76, display: "flex", alignItems: "center", gap: 10, paddingLeft: 22, borderBottom: "3px solid #1e3a8a" }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: "#1e3a8a", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icono d="M4 10 L12 5 L20 10 M6 10 V17 M10 10 V17 M14 10 V17 M18 10 V17 M4 19 H20" s={22} c="white" w={1.8} />
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#1e3a8a", letterSpacing: -0.3 }}>Banco Entidad</div>
        </div>
        <div style={{ padding: "20px 22px 22px", fontSize: 15, color: "#222", lineHeight: 1.6 }}>
          <div>Hola Christian Martinez, cómo estás?</div>
          <div style={{ marginTop: 14 }}>Te escribo desde Banco Entidad para informarte que ya venció la cuota de tu préstamo.</div>
          <div>Por favor presiona sobre el link para que puedas hablar con un agente</div>
          <div style={{ display: "inline-block", marginTop: 18, background: "#1e3a8a", color: "white", fontSize: 15, fontWeight: 700, borderRadius: 7, padding: "14px 24px", transform: `scale(${1 - p * 0.06})`, filter: `brightness(${1 + p * 0.25})` }}>Hablar con un agente</div>
          <div style={{ marginTop: 26 }}>Saludos,</div>
          <div style={{ fontWeight: 700 }}>Banco Entidad</div>
        </div>
        <div style={{ background: "#f9fafb", borderTop: `1px solid ${BORDE}`, padding: "12px 22px", fontSize: 11, color: TINTA_2, lineHeight: 1.5 }}>
          Este mensaje es para uso exclusivo de su destinatario. Si lo recibiste por error, ignoralo y eliminalo.
          <div style={{ textDecoration: "underline", marginTop: 2 }}>No quiero recibir más mensajes</div>
        </div>
      </div>
      <Dedo f={f} desde={44} toques={[EMAIL_TOQUE]} pts={[[44, 300, 760], [EMAIL_TOQUE, 132, 487]]} />
    </div>
  );
};

// ---------- 8. Chat with Lucía ----------
type Linea = { t: string; bot: boolean; en: number; escribe: number };
const CHAT: Linea[] = [
  { t: "Hola Christian Martinez, soy Lucía, asistente de Banco Entidad. ¿En qué te puedo ayudar?", bot: true, en: 26, escribe: 8 },
  { t: "Hola, recibí un email", bot: false, en: 58, escribe: 40 },
  { t: "Nos comunicamos desde Banco Entidad y te escribimos por una deuda que figura a tu nombre. ¿Querés que te cuente el detalle?", bot: true, en: 94, escribe: 66 },
  { t: "Sí, decime", bot: false, en: 122, escribe: 106 },
  { t: "Para tu seguridad, antes de darte esos datos necesito los últimos 3 números de tu DNI.", bot: true, en: 154, escribe: 130 },
  { t: "545", bot: false, en: 178, escribe: 166 },
  { t: "Gracias, Christian. Tenés un saldo pendiente de $508.000 con Banco Entidad, vencido el 7 de septiembre de 2026. ¿Cuándo lo podés regularizar?", bot: true, en: 214, escribe: 188 },
];
const Puntos: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ alignSelf: "flex-start", flexShrink: 0, marginTop: 14, background: "white", borderRadius: "18px 18px 18px 5px", padding: "14px 18px", display: "flex", alignItems: "center", gap: 6, boxShadow: "0 1px 2px rgba(0,0,0,0.06)" }}>
    {[0, 1, 2].map((k) => (
      <div key={k} style={{ width: 8, height: 8, borderRadius: "50%", background: "#6b7280", opacity: 0.3 + 0.7 * Math.max(0, Math.sin((f - k * 4) / 4)) }} />
    ))}
    <span style={{ fontSize: 12.5, color: TINTA_2, marginLeft: 4 }}>escribiendo…</span>
  </div>
);
export const Chat: React.FC<{ f: number }> = ({ f }) => {
  const enviando = CHAT.find((m) => !m.bot && f >= m.escribe && f < m.en);
  const texto = enviando ? enviando.t.slice(0, Math.ceil(interpolate(f, [enviando.escribe, enviando.en - 4], [0, enviando.t.length], clamp))) : "";
  const escribe = CHAT.find((m) => m.bot && f >= m.escribe && f < m.en);
  const envio = CHAT.find((m) => !m.bot && f >= m.en && f < m.en + 12);
  return (
    <div style={{ position: "absolute", inset: 0, background: "white", fontFamily: FUENTE }}>
      <Cabecera />
      <div style={{ position: "absolute", left: 16, top: 110, fontSize: 25, fontWeight: 700, color: "#111827" }}>Hola, Christian</div>
      <div style={{ position: "absolute", left: 16, top: 144, fontSize: 14.5, fontWeight: 600, color: "#6b7280" }}>Escribinos y te respondemos al instante.</div>
      <div style={{ position: "absolute", left: 14, right: 14, top: 178, bottom: 22, borderRadius: 16, border: `1px solid ${BORDE}`, overflow: "hidden", boxShadow: "0 4px 14px rgba(0,0,0,0.05)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 112, background: "#EEF1F5", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "6px 18px 16px", overflow: "hidden" }}>
          {CHAT.filter((m) => f >= m.en).map((m, i) => {
            const a = aparece(f, m.en);
            return (
              <div key={i} style={{ alignSelf: m.bot ? "flex-start" : "flex-end", flexShrink: 0, maxWidth: 262, marginTop: 14, background: m.bot ? "white" : "#D9FDD3", color: m.bot ? "#1F2937" : "#14261A", borderRadius: m.bot ? "18px 18px 18px 5px" : "18px 18px 5px 18px", padding: "13px 18px", fontSize: 15.5, fontWeight: 600, lineHeight: 1.55, boxShadow: "0 1px 2px rgba(0,0,0,0.06)", opacity: a, transform: `translateY(${(1 - a) * 14}px) scale(${0.96 + a * 0.04})`, transformOrigin: m.bot ? "0 100%" : "100% 100%" }}>
                {m.t}
              </div>
            );
          })}
          {escribe ? <Puntos f={f} /> : null}
          <div style={{ flexGrow: 1 }} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 112, background: "white", borderTop: `1px solid ${BORDE}` }}>
          <div style={{ position: "absolute", left: 24, right: 92, top: 20, height: 56, borderRadius: 14, border: `1px solid ${enviando ? "#93c5fd" : "#d1d5db"}`, background: "#f9fafb", display: "flex", alignItems: "center", padding: "0 18px", fontSize: 15.5, fontWeight: 600, color: texto ? TINTA : "#c0c6d0" }}>
            {texto || "Escribí tu mensaje..."}
            {enviando ? <span style={{ width: 1.5, height: 20, background: TINTA, marginLeft: 1, opacity: Math.floor(f / 6) % 2 }} /> : null}
          </div>
          <div style={{ position: "absolute", right: 24, top: 20, width: 56, height: 56, borderRadius: 12, background: "#16a34a", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 - (envio ? pulsado(f, envio.en - 2) : 0) * 0.12})` }}>
            <Icono d={I.enviar} s={24} c="white" w={0} relleno />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 86, textAlign: "center", fontSize: 12.5, fontWeight: 600, color: "#4b5563", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
            <Icono d={I.candado} s={13} c="#4b5563" w={2.4} /> No compartas este link: es personal.
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- 12. Month dashboard (dark) ----------
const BotonOscuro: React.FC<{ t: string; on?: boolean }> = ({ t, on }) => (
  <div style={{ height: 38, borderRadius: 7, border: `1px solid ${on ? "#0d6efd" : "#4b5563"}`, background: on ? "#0d6efd" : "transparent", color: "white", fontSize: 12.5, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>{t}</div>
);
const KPI: React.FC<{ t: string; v: string; s?: string; c: string }> = ({ t, v, s, c }) => (
  <div style={{ height: 88, borderRadius: 12, background: "#151b27", borderTop: `2px solid ${c}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 8px" }}>
    <div style={{ fontSize: 10.5, fontWeight: 700, color: "#cbd5e1", letterSpacing: 0.3, lineHeight: 1.25 }}>{t}</div>
    <div style={{ fontSize: 22, fontWeight: 700, color: "white", marginTop: 6 }}>{v}</div>
    {s ? <div style={{ fontSize: 10.5, color: "#cbd5e1", marginTop: 2 }}>{s}</div> : null}
  </div>
);
export const Dashboard: React.FC<{ f: number }> = ({ f }) => {
  const scroll = interpolate(f, [22, 54], [0, 392], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const k = sube(f, 38, 36);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#0b0f17", fontFamily: FUENTE, overflow: "hidden" }}>
      <Cabecera menu>
        <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#8b8f96", color: HEAD, fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>?</div>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#e5e7eb" }} />
        <div style={{ fontSize: 12, fontWeight: 700, color: "white" }}>MGUZMAN</div>
      </Cabecera>
      <div style={{ position: "absolute", left: 0, right: 0, top: BARRA, transform: `translateY(${-scroll}px)` }}>
        <div style={{ textAlign: "center", fontSize: 19, fontWeight: 700, color: "white", marginTop: 18 }}>Dashboard de Contact Flow</div>
        <div style={{ margin: "14px 12px 0", borderRadius: 12, background: "#121826", border: "1px solid #1f2937", padding: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {["Hoy", "Ayer", "Esta semana", "Semana anterior", "Mes actual", "Mes anterior", "Este año", "Todo"].map((t) => (
              <BotonOscuro key={t} t={t} on={t === "Mes actual"} />
            ))}
          </div>
          {["Desde", "Hasta"].map((t) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
              <div style={{ width: 40, fontSize: 12, color: "#cbd5e1" }}>{t}</div>
              <div style={{ flex: 1, height: 34, borderRadius: 7, background: "#1e2636", color: "white", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", padding: "0 10px" }}>dd/mm/aaaa</div>
            </div>
          ))}
          <div style={{ height: 32, borderRadius: 7, background: "#1e2636", marginTop: 10, color: "white", fontSize: 12.5, fontWeight: 600, display: "flex", alignItems: "center", padding: "0 10px" }}>Todas las campañas</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 10 }}>
            <div style={{ height: 38, borderRadius: 7, background: "#22a447", color: "white", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>Aplicar</div>
            <BotonOscuro t="Resetear" />
          </div>
        </div>
        <div style={{ textAlign: "center", fontSize: 14, fontWeight: 700, color: "white", letterSpacing: 0.6, marginTop: 24 }}>VOLUMEN DE GESTIÓN</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "14px 12px 0" }}>
          <KPI t="LLAMADOS" v={num(12040 * k)} c="#6b8fc7" />
          <KPI t="ATENDIDOS POR UNA PERSONA" v={num(1770 * k)} c="#6bbf9a" />
          <KPI t="CLIENTES ALCANZADOS" v={num(8920 * k)} c="#8b9bb4" />
          <KPI t="CAMPAÑAS ACTIVAS" v={String(Math.round(4 * k))} c="#c7a66b" />
        </div>
        <div style={{ textAlign: "center", fontSize: 14, fontWeight: 700, color: "white", letterSpacing: 0.6, marginTop: 24 }}>EFECTIVIDAD</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "14px 12px 0" }}>
          <KPI t="% CONTACTABILIDAD" v={pct(14.7 * k)} s="Atendió una persona" c="#6bbf9a" />
          <KPI t="% GESTIÓN EFECTIVA" v={pct(11.3 * k)} s="El caso avanzó" c="#6bbf9a" />
          <KPI t="% BUZÓN DE VOZ" v={pct(54.6 * k)} s="Se dejó mensaje" c="#c7a66b" />
          <KPI t="% TELÉFONO INVÁLIDO" v={pct(18 * k)} s="A búsqueda de datos" c="#c77b6b" />
        </div>
      </div>
    </div>
  );
};

// ---------- 14. Change log ----------
const ACCIONES: Record<string, [string, string]> = {
  Ingresó: ["#92400e", "#fef3c7"],
  Salió: ["#374151", "#f3f4f6"],
  Creó: ["#166534", "#dcfce7"],
  Modificó: ["#1e40af", "#dbeafe"],
};
const REGISTROS: [string, string, string][] = [
  ["20/09/2026, 15:14", "Martín Guzmán", "Ingresó"],
  ["20/09/2026, 15:12", "Martín Guzmán", "Ingresó"],
  ["19/09/2026, 15:46", "Martín Guzmán", "Salió"],
  ["19/09/2026, 14:46", "Martín Guzmán", "Creó"],
  ["19/09/2026, 14:44", "Martín Guzmán", "Creó"],
  ["19/09/2026, 14:43", "Matías Pérez", "Ingresó"],
  ["19/09/2026, 14:25", "Martín Guzmán", "Modificó"],
  ["19/09/2026, 14:22", "Matías Pérez", "Salió"],
  ["19/09/2026, 14:07", "Matías Pérez", "Ingresó"],
  ["19/09/2026, 13:58", "Martín Guzmán", "Creó"],
];
const NUEVO: [string, string, string] = ["20/09/2026, 16:12", "Martín Guzmán", "Modificó"];
export const CONTROL_TOQUE = 60;
export const Control: React.FC<{ f: number }> = ({ f }) => {
  const entra = sube(f, 14, 16);
  const ok = f >= CONTROL_TOQUE + 6;
  const aviso = aparece(f, CONTROL_TOQUE + 10);
  const fila = (r: [string, string, string], key: string, style?: React.CSSProperties) => (
    <div key={key} style={{ height: 52, display: "flex", alignItems: "center", padding: "0 12px", borderBottom: `1px solid ${BORDE}`, fontSize: 13.5, fontWeight: 600, color: TINTA, background: "white", ...style }}>
      <div style={{ width: 160 }}>{r[0]}</div>
      <div style={{ width: 128 }}>{r[1]}</div>
      <span style={{ fontSize: 11.5, fontWeight: 600, color: ACCIONES[r[2]][0], background: ACCIONES[r[2]][1], borderRadius: 10, padding: "3px 9px" }}>{r[2]}</span>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, background: "#eef1f5", fontFamily: FUENTE, overflow: "hidden" }}>
      <Cabecera />
      <div style={{ position: "absolute", left: 16, top: 112, fontSize: 25, fontWeight: 700, color: "#1e3a5f" }}>Control de Cambios</div>
      <div style={{ position: "absolute", left: 16, top: 146, fontSize: 13.5, fontWeight: 600, color: TINTA_2 }}>Quién hizo qué, cuándo y desde dónde</div>
      <div style={{ position: "absolute", left: 16, right: 16, top: 176, display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: TINTA_2 }}>{153 + (f >= 14 ? 1 : 0)} registros</span>
        <div style={{ fontSize: 14, fontWeight: 700, color: ok ? "#166534" : TINTA, background: ok ? "#dcfce7" : "white", border: `1px solid ${ok ? "#86efac" : "#d1d5db"}`, borderRadius: 10, padding: "10px 18px", transform: `scale(${1 - pulsado(f, CONTROL_TOQUE) * 0.06})` }}>{ok ? "✓ Integridad verificada" : "Verificar integridad"}</div>
      </div>
      <div style={{ position: "absolute", left: 14, right: 14, top: 236, bottom: 0, borderRadius: "12px 12px 0 0", overflow: "hidden", background: "white" }}>
        <div style={{ height: 50, background: "#0b3c6c", display: "flex", alignItems: "center", padding: "0 12px", color: "white", fontSize: 13, fontWeight: 700 }}>
          <div style={{ width: 160 }}>FECHA</div>
          <div style={{ width: 128 }}>USUARIO</div>
          <div>ACCIÓN</div>
        </div>
        <div style={{ height: 52 * entra, overflow: "hidden" }}>{fila(NUEVO, "nuevo", { background: `rgba(219,234,254,${interpolate(f, [30, 60], [1, 0], clamp)})` })}</div>
        {REGISTROS.map((r, i) => fila(r, String(i)))}
      </div>
      <div style={{ position: "absolute", left: 22, right: 22, bottom: 40, opacity: aviso, transform: `translateY(${(1 - aviso) * 20}px)`, background: "#14532d", color: "white", borderRadius: 12, padding: "14px 16px", fontSize: 13.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 10, boxShadow: "0 10px 24px rgba(0,0,0,0.25)" }}>
        <Icono d={I.check} s={18} c="#4ade80" w={3} /> 154 registros verificados, sin alteraciones
      </div>
      <Dedo f={f} desde={36} hasta={90} toques={[CONTROL_TOQUE]} pts={[[36, 300, 600], [CONTROL_TOQUE, 260, 196]]} />
    </div>
  );
};
