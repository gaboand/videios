import { createContext, useContext } from "react";
import { Easing, Img, interpolate, spring, staticFile } from "remotion";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/600.css";
import "@fontsource/roboto/700.css";

// Shared pieces of the full Contact Flow video (ContactFlowCompleto): colors,
// the desktop app chrome (header and side bar), icons, the mouse pointer, the
// finger and small helpers. Screens are drawn at the device's screen size:
// notebook 1280 x 800, tablet 1180 x 820, phone 390 x 844.

export const FUENTE = "Roboto, sans-serif";
export const HEAD = "#4f4f4f";
export const LATERAL = "#0f1a2e";
export const FONDO = "#eef1f5";
export const NAVY = "#0e3a66";
export const NAVY_ICONO = "#17406b";
export const TINTA = "#1f2937";
export const TINTA_2 = "#6b7280";
export const BORDE = "#e3e7ee";
export const AZUL = "#1d5fd6";
export const NARANJA = "#FF8C42";
export const HEADER = 52;
export const SIDE = 56;
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const num = (n: number) => Math.round(n).toLocaleString("es-AR");
export const pct = (n: number, d = 1) => `${n.toFixed(d).replace(".", ",")}%`;
export const sube = (f: number, desde: number, dur = 30) => interpolate(f, [desde, desde + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
export const pulsado = (f: number, t: number) => interpolate(f, [t, t + 4, t + 12], [0, 1, 0], clamp);
export const aparece = (f: number, t: number, fps = 30) => spring({ frame: f - t, fps, config: { damping: 16, stiffness: 120 } });

// Axonia logo, white letters (dark backgrounds) or the original (light ones).
export const Logo: React.FC<{ w: number; oscuro?: boolean }> = ({ w, oscuro }) =>
  oscuro ? (
    <Img src={staticFile("axonia-logo-original.png")} style={{ width: w, height: (w * 231) / 676, display: "block" }} />
  ) : (
    <div style={{ position: "relative", width: w, height: (w * 693) / 2028 }}>
      {["axonia-letras.png", "axonia-icono.png"].map((f) => (
        <Img key={f} src={staticFile(f)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      ))}
    </div>
  );

export const Icono: React.FC<{ d: string; s?: number; c?: string; w?: number; relleno?: boolean }> = ({ d, s = 18, c = "white", w = 1.9, relleno }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{ display: "block", flexShrink: 0 }}>
    <path d={d} fill={relleno ? c : "none"} stroke={relleno ? "none" : c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const I = {
  casa: "M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z",
  megafono: "M4 10 V14 H7 L14 18 V6 L7 10 Z M17 9 A4 4 0 0 1 17 15",
  wsp: "M12 3 A9 9 0 1 1 5.6 18.4 L3 21 L4 16.6 A9 9 0 0 1 12 3 Z M9 8.5 C9 12 12 15 15.5 15 L16.5 13.5 L14.5 12.5 L13.5 13.5 C12 13 11 12 10.5 10.5 L11.5 9.5 L10.5 7.5 Z",
  flujo: "M4 5 H10 V9 H4 Z M14 15 H20 V19 H14 Z M14 5 H20 V9 H14 Z M10 7 H14 M7 9 V17 H14",
  chat: "M4 5 H20 V16 H9 L5 20 V16 H4 Z",
  velocimetro: "M4 16 A8 8 0 1 1 20 16 M12 16 L16 10",
  torta: "M12 3 A9 9 0 1 0 21 12 H12 Z M15 3.5 A9 9 0 0 1 20.5 9 H15 Z",
  bandeja: "M4 13 L7 5 H17 L20 13 V19 H4 Z M4 13 H9 L10 15 H14 L15 13 H20",
  chats: "M3 5 H15 V13 H8 L5 16 V13 H3 Z M17 9 H21 V17 H20 V20 L17 17 H11 V15",
  barras: "M5 20 V10 M10 20 V5 M15 20 V12 M20 20 V8",
  reloj: "M12 3 A9 9 0 1 1 12 21 A9 9 0 1 1 12 3 M12 7 V12 L15 14",
  usuarios: "M9 7 A3 3 0 1 1 9 13 A3 3 0 1 1 9 7 M3 20 C4 16 14 16 15 20 M16 8 A2.5 2.5 0 1 1 16 13 M15 20 C16 17 20 17 21 20",
  escudo: "M9 6 A3 3 0 1 1 9 12 A3 3 0 1 1 9 6 M3 20 C4 15 13 15 14 18 M18 12 L21 13 V16 C21 18 19 19.5 18 20 C17 19.5 15 18 15 16 V13 Z",
  historial: "M12 8 V12 L15 15 M4 12 A8 8 0 1 0 6.5 6.3 M4 4 V8 H8",
  telefono: "M5 4 L9 4 L11 9 L8.5 10.5 C9.5 13 11 14.5 13.5 15.5 L15 13 L20 15 L20 19 C12 19 5 12 5 4 Z",
  sobre: "M3 6 H21 V18 H3 Z M3 6 L12 13 L21 6",
  sms: "M4 5 H20 V16 H9 L5 20 V16 H4 Z M8 10 H16",
  robot: "M6 9 H18 V19 H6 Z M12 9 V5 M10 13 H10.01 M14 13 H14.01 M9 16 H15 M3 13 V15 M21 13 V15",
  engranaje: "M12 8 A4 4 0 1 1 12 16 A4 4 0 1 1 12 8 M12 2 V5 M12 19 V22 M2 12 H5 M19 12 H22 M5 5 L7 7 M17 17 L19 19 M5 19 L7 17 M17 7 L19 5",
  campana: "M12 9 A3 3 0 1 1 12 15 A3 3 0 1 1 12 9 M7 7 A7 7 0 0 0 7 17 M17 7 A7 7 0 0 1 17 17",
  lupa: "M10 4 A6 6 0 1 1 10 16 A6 6 0 1 1 10 4 M15 15 L20 20",
  calendario: "M4 6 H20 V20 H4 Z M4 10 H20 M8 3 V7 M16 3 V7",
  foco: "M9 17 H15 M10 20 H14 M12 3 A6 6 0 0 1 16 13.5 C15 14.5 15 15 15 16 H9 C9 15 9 14.5 8 13.5 A6 6 0 0 1 12 3 Z",
  check: "M5 12 L10 17 L19 7",
  enviar: "M3 11 L21 3 L14 21 L11 13 Z",
  candado: "M6 11 H18 V20 H6 Z M8 11 V8 A4 4 0 0 1 16 8 V11",
  menu: "M4 7 H20 M4 12 H20 M4 17 H20",
};

// Order of the side bar icons, as in the real app.
export const LATERAL_ICONOS = [I.casa, I.megafono, I.wsp, I.flujo, I.chat, I.velocimetro, I.torta, I.bandeja, I.chats, I.wsp, I.barras, I.reloj, I.usuarios, I.escudo, I.historial];
export const ACT = { inicio: 0, campanas: 1, whatsapp: 2, flujos: 3, plantillas: 4, dashboard: 5, segmentacion: 6, comparacion: 10, unidades: 11, control: 14 };

// Desktop chrome: dark header with the logo and the user, navy side bar
// with the active icon in orange and the floating WhatsApp button.
// iconos: side bar icons (default: Contact Flow's); "" draws a separator line.
// sinWsp: hides the floating WhatsApp button (Voice Connect has none).
export const Cromo: React.FC<{ W: number; H: number; activo: number; iconos?: string[]; sinWsp?: boolean; children: React.ReactNode }> = ({ W, H, activo, iconos = LATERAL_ICONOS, sinWsp, children }) => (
  <div style={{ position: "relative", width: W, height: H, background: HEAD, fontFamily: FUENTE, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: SIDE, top: HEADER, right: 0, bottom: 0, background: FONDO, overflow: "hidden" }}>{children}</div>
    <div style={{ position: "absolute", left: 0, top: 0, width: W, height: HEADER, background: HEAD, display: "flex", alignItems: "center", zIndex: 5 }}>
      <div style={{ marginLeft: 18 }}>
        <Logo w={82} />
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: 24 }}>
        <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#8b8f96", color: HEAD, fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>?</div>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#e5e7eb", border: "2px solid #f3f4f6", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icono d="M12 6 A3.5 3.5 0 1 1 12 13 A3.5 3.5 0 1 1 12 6 M5 21 C6 15 18 15 19 21" s={22} c="#9ca3af" />
        </div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "white" }}>Martín Guzmán - MGUZMAN</div>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, top: HEADER, width: SIDE, bottom: 0, background: LATERAL, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 20, gap: H > 810 ? 26 : 25, zIndex: 5 }}>
      {iconos.map((d, i) =>
        d ? <Icono key={i} d={d} s={19} c={i === activo ? NARANJA : "#e5e7eb"} /> : <div key={i} style={{ width: 30, height: 1, background: "#334155" }} />,
      )}
    </div>
    <div style={{ display: sinWsp ? "none" : "flex", position: "absolute", right: 24, bottom: 22, width: 56, height: 56, borderRadius: "50%", background: "#25d366", boxShadow: "0 6px 16px rgba(0,0,0,0.2)", alignItems: "center", justifyContent: "center", zIndex: 6 }}>
      <Icono d={I.wsp} s={30} c="white" w={1.7} />
    </div>
  </div>
);

// Path of the pointer: [frame, x, y]; it glides to each point in up to 18
// frames, ending on the point at that frame.
export type Punto = [number, number, number];
export const posicion = (f: number, pts: Punto[]) => {
  let p = { x: pts[0][1], y: pts[0][2] };
  for (let i = 1; i < pts.length; i++) {
    const [t, x, y] = pts[i];
    const desde = Math.max(pts[i - 1][0], t - 18);
    if (f >= t) {
      p = { x, y };
      continue;
    }
    if (f > desde) {
      const k = interpolate(f, [desde, t], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
      p = { x: p.x + (x - p.x) * k, y: p.y + (y - p.y) * k };
    }
    break;
  }
  return p;
};

// True on touch devices (tablet, phone): the pointer is drawn as a finger.
export const Tactil = createContext(false);

// Mouse pointer (notebook) with an orange ripple on each click.
export const Puntero: React.FC<{ f: number; pts: Punto[]; clics: number[]; desde?: number; hasta?: number }> = ({ f, pts, clics, desde = -99, hasta = 9999 }) => {
  const tactil = useContext(Tactil);
  const p = posicion(f, pts);
  if (tactil) {
    return <Dedo f={f} pts={pts} toques={clics} desde={desde} hasta={hasta} />;
  }
  const vis = interpolate(f, [desde, desde + 8, hasta - 8, hasta], [0, 1, 1, 0], clamp);
  const clic = clics.find((t) => f >= t && f < t + 16);
  const onda = clic === undefined ? 0 : (f - clic) / 16;
  const presion = clic === undefined ? 0 : interpolate(f - clic, [0, 3, 8], [0, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20, opacity: vis }}>
      {clic !== undefined ? (
        <div style={{ position: "absolute", left: p.x, top: p.y, width: 14 + onda * 50, height: 14 + onda * 50, transform: "translate(-50%, -50%)", borderRadius: "50%", border: `3px solid rgba(255,140,66,${1 - onda})`, background: `rgba(255,140,66,${(1 - onda) * 0.2})` }} />
      ) : null}
      <svg width={26} height={34} viewBox="0 0 26 34" style={{ position: "absolute", left: p.x - 3, top: p.y - 2, transform: `scale(${1 - presion * 0.12})`, transformOrigin: "3px 2px", filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.35))" }}>
        <path d="M3 2 L3 27 L9.5 21 L14 31 L18.5 29 L14 19.5 L23 19.5 Z" fill="#111" stroke="white" strokeWidth={2} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

// Finger (tablet and phone): soft circle with the orange ripple on taps.
export const Dedo: React.FC<{ f: number; pts: Punto[]; toques: number[]; desde?: number; hasta?: number }> = ({ f, pts, toques, desde = -99, hasta = 9999 }) => {
  const p = posicion(f, pts);
  const vis = interpolate(f, [desde, desde + 8, hasta - 8, hasta], [0, 1, 1, 0], clamp);
  const tap = toques.find((t) => f >= t && f < t + 16);
  const onda = tap === undefined ? 0 : (f - tap) / 16;
  const presion = tap === undefined ? 0 : interpolate(f - tap, [0, 3, 8], [0, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20, opacity: vis }}>
      {tap !== undefined ? (
        <div style={{ position: "absolute", left: p.x, top: p.y, width: 18 + onda * 54, height: 18 + onda * 54, transform: "translate(-50%, -50%)", borderRadius: "50%", border: `3px solid rgba(255,140,66,${1 - onda})`, background: `rgba(255,140,66,${(1 - onda) * 0.2})` }} />
      ) : null}
      <div style={{ position: "absolute", left: p.x, top: p.y, width: 38, height: 38, transform: `translate(-50%, -50%) scale(${1 - presion * 0.2})`, borderRadius: "50%", background: "rgba(255,255,255,0.6)", border: "2px solid rgba(40,48,64,0.35)", boxShadow: "0 4px 10px rgba(0,0,0,0.2)" }} />
    </div>
  );
};

// Small UI bits used by several screens.
export const Pastilla: React.FC<{ t: string; c: string; bg: string; s?: number }> = ({ t, c, bg, s = 11 }) => (
  <span style={{ fontSize: s, fontWeight: 700, color: c, background: bg, borderRadius: 6, padding: "3px 8px", whiteSpace: "nowrap" }}>{t}</span>
);
export const Boton: React.FC<{ t: string; c?: string; bg?: string; borde?: string; s?: number; style?: React.CSSProperties }> = ({ t, c = TINTA, bg = "white", borde = BORDE, s = 12, style }) => (
  <div style={{ fontSize: s, fontWeight: 600, color: c, background: bg, border: `1px solid ${borde}`, borderRadius: 7, padding: "7px 12px", whiteSpace: "nowrap", ...style }}>{t}</div>
);
export const Tarjeta: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({ style, children }) => (
  <div style={{ position: "absolute", background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(20,30,50,0.06)", ...style }}>{children}</div>
);
export const Volver: React.FC<{ t?: string }> = ({ t = "Volver al inicio" }) => <div style={{ fontSize: 12, color: TINTA_2, fontWeight: 500 }}>← {t}</div>;

// Period filter bar of the report screens (Hoy ... Todo, dates and campaign).
export const FiltroPeriodo: React.FC<{ activo?: string; s?: number }> = ({ activo = "Todo", s = 1 }) => (
  <div style={{ display: "flex", alignItems: "flex-start", gap: 12 * s, transform: `scale(${s})`, transformOrigin: "100% 0" }}>
    <div>
      <div style={{ display: "flex", background: "#e6e9ef", borderRadius: 8, padding: 3 }}>
        {["Hoy", "Ayer", "Esta semana", "Semana anterior", "Mes actual", "Mes anterior", "Este año", "Todo"].map((t) => (
          <div key={t} style={{ fontSize: 11.5, fontWeight: 500, color: TINTA, padding: "5px 8px", borderRadius: 6, background: t === activo ? "white" : "transparent", boxShadow: t === activo ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}>
            {t}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, fontSize: 11.5, color: TINTA }}>
        Desde <Boton t="dd/mm/aaaa" s={11} style={{ padding: "5px 8px" }} /> Hasta <Boton t="dd/mm/aaaa" s={11} style={{ padding: "5px 8px" }} />
        <Boton t="Aplicar" s={11} style={{ padding: "5px 8px" }} />
        <Boton t="Resetear" s={11} style={{ padding: "5px 8px" }} />
      </div>
    </div>
    <div>
      <div style={{ fontSize: 11.5, color: TINTA, marginBottom: 4 }}>Campaña</div>
      <Boton t="Todas las campañas      ⌄" s={12} style={{ width: 200, padding: "8px 12px" }} />
    </div>
  </div>
);

// "Lectura" box with the light bulb, used by the report screens.
export const Lectura: React.FC<{ texto: string; fecha: string; style?: React.CSSProperties }> = ({ texto, fecha, style }) => (
  <Tarjeta style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", boxSizing: "border-box", ...style }}>
    <div style={{ width: 32, height: 32, borderRadius: 8, background: "#e8f0fd", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Icono d={I.foco} s={18} c={AZUL} />
    </div>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: TINTA }}>Lectura</div>
      <div style={{ fontSize: 12, color: TINTA, marginTop: 3, lineHeight: 1.35 }}>{texto}</div>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 8, border: `1px solid ${BORDE}`, borderRadius: 8, padding: "6px 10px" }}>
      <Icono d={I.calendario} s={16} c={TINTA} />
      <div style={{ fontSize: 10.5, color: TINTA, lineHeight: 1.3 }}>
        Datos actualizados
        <br />
        {fecha}
      </div>
    </div>
  </Tarjeta>
);
