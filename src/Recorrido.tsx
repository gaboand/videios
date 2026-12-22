import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, Cromo, FUENTE, Tactil } from "./CFCBase";
import { NotebookLimpia, TAB_BORDE, TAB_CAJA, TabletCSS } from "./CFCEquipos";
import { CIERRE_FRAMES, CierreAxonia } from "./CierreAxonia";
import { Dispositivo } from "./Dispositivos";
import { FondoAbstracto } from "./FondoAbstracto";
import { GanchoFoto } from "./GanchoFoto";
import { compas, FPS, MarcaAgua, Props, Subtitulo, Titulo } from "./Integral";
import { enFoto } from "./Mockups";
import { Lateral } from "./Publicitario";

// Recipe for the product tours drawn in code (16:9), the same one as
// ContactFlowCompleto: an ad hook with a framed clip, scenes cut on the bars
// of the music on a notebook (photo with the lid in code), a turned tablet, a
// straight tablet or a phone, section titles, key words beside the device,
// the product name in the top left corner, optional voice-over with
// subtitles and the Axonia brand closing.

// frente: the straight tablet (no perspective).
export type Disp = "notebook" | "tablet" | "frente" | "celular";
export type Toma = { f: number; z: number; x?: number; y?: number };
// de / a: bars of the music. C: the screen content (f = frames since the scene
// started). activo: highlighted side bar icon. espejo: device turned the other
// way. login: whole-screen scene drawn over the desktop chrome.
export type Escena = { id: string; disp: Disp; de: number; a: number; C: React.FC<{ f: number }>; activo?: number; tomas?: Toma[]; espejo?: boolean; login?: boolean };

export type ConfigRecorrido = {
  escenas: Escena[];
  // [from bar, to bar, label, line].
  titulos: [number, number, string, string][];
  // [from bar, to bar, left items, right items].
  laterales: [number, number, string[], string[]][];
  producto: string;
  // Side bar icons of the desktop app and whether it has the WhatsApp button.
  iconos?: string[];
  sinWsp?: boolean;
  gancho: { video: string; titulo: string; bajada: React.ReactNode; velocidad?: number };
  pills: string[];
  // Bar where the closing starts, and extra frames to hold it (for a long
  // voice-over).
  finBar: number;
  extraCierre?: number;
  // Voice-over: file in public/, [from, to] in the recording (s) and start in
  // the video (s) per phrase, and its subtitle chunks.
  voz?: { archivo: string; frases: [number, number, number][]; trozos: string[][] };
  musica: number;
};

const CRUCE = 8; // half of the device change cross-fade
const MEZCLA = 5; // half of the scene cross-fade inside a device
const B = (n: number) => Math.round(compas(n));

const CAJA: Record<Disp, { W: number; H: number }> = {
  notebook: { W: 1084, H: 670 },
  tablet: TAB_CAJA,
  frente: { W: 1234, H: 874 },
  celular: { W: 424, H: 878 },
};
const PANTALLA: Record<Disp, { w: number; h: number }> = {
  notebook: { w: 1280, h: 800 },
  tablet: { w: 1180, h: 820 },
  frente: { w: 1180, h: 820 },
  celular: { w: 390, h: 844 },
};
// Focus point of the screen in the device box.
const enCaja = (d: Disp, x: number, y: number, espejo: boolean) => {
  if (d === "celular") {
    return { x: 17 + x, y: 17 + y };
  }
  if (d === "frente" || d === "tablet") {
    return { x: TAB_BORDE + x + (d === "tablet" ? (espejo ? 40 : -40) : 0), y: TAB_BORDE + y };
  }
  if (!espejo) {
    return enFoto("notebook", x, y);
  }
  const p = enFoto("notebook", PANTALLA.notebook.w - x, y);
  return { x: CAJA.notebook.W - p.x, y: p.y };
};

// Camera at frame f of a scene: zoom and focus point (screen px), eased.
const camara = (e: Escena, f: number) => {
  const p = PANTALLA[e.disp];
  const tomas = (e.tomas ?? [{ f: 0, z: 1 }]).map((t) => ({ f: t.f, z: t.z, x: t.x ?? p.w / 2, y: t.y ?? p.h / 2 }));
  let c = tomas[0];
  for (let k = 1; k < tomas.length; k++) {
    const a = tomas[k - 1];
    const b = tomas[k];
    if (f <= a.f) {
      break;
    }
    const t = interpolate(f, [a.f, b.f], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    c = { f, z: Math.exp(Math.log(a.z) + (Math.log(b.z) - Math.log(a.z)) * t), x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
  }
  return c;
};

export const armarRecorrido = (cfg: ConfigRecorrido) => {
  const CIERRE = B(cfg.finBar);
  const frames = CIERRE + CIERRE_FRAMES + (cfg.extraCierre ?? 0);

  // What the device screen shows at global frame g.
  const Pantalla: React.FC<{ g: number; escenas: Escena[] }> = ({ g, escenas }) => {
    const d = escenas[0].disp;
    const p = PANTALLA[d];
    const visibles = escenas.filter((e) => g >= B(e.de) - MEZCLA && g < B(e.a) + MEZCLA);
    const capa = (e: Escena) => {
      const o = interpolate(g, [B(e.de) - MEZCLA, B(e.de) + MEZCLA, B(e.a) - MEZCLA, B(e.a) + MEZCLA], [0, 1, 1, 0], clamp);
      const prim = e === escenas[0] && g < B(e.de) + MEZCLA;
      const ult = e === escenas[escenas.length - 1] && g > B(e.a) - MEZCLA;
      return { opacity: prim || ult ? 1 : o };
    };
    const actual = visibles[visibles.length - 1] ?? escenas[0];
    if (d === "celular") {
      return (
        <div style={{ position: "relative", width: p.w, height: p.h, background: "#4f4f4f", overflow: "hidden", fontFamily: FUENTE }}>
          {visibles.map((e) => (
            <div key={e.id} style={{ position: "absolute", inset: 0, ...capa(e) }}>
              <e.C f={g - B(e.de)} />
            </div>
          ))}
        </div>
      );
    }
    const login = visibles.find((e) => e.login);
    return (
      <div style={{ position: "relative", width: p.w, height: p.h, overflow: "hidden" }}>
        <Cromo W={p.w} H={p.h} iconos={cfg.iconos} sinWsp={cfg.sinWsp} activo={(actual.activo ?? visibles.find((e) => e.activo !== undefined)?.activo) ?? 0}>
          {visibles
            .filter((e) => !e.login)
            .map((e) => (
              <div key={e.id} style={{ position: "absolute", inset: 0, ...capa(e) }}>
                <e.C f={g - B(e.de)} />
              </div>
            ))}
        </Cromo>
        {login ? (
          <div style={{ position: "absolute", inset: 0, zIndex: 30, ...capa(login) }}>
            <login.C f={g - B(login.de)} />
          </div>
        ) : null}
      </div>
    );
  };

  // A group of consecutive scenes on the same device.
  const Grupo: React.FC<{ escenas: Escena[]; desde: number }> = ({ escenas, desde }) => {
    const espejo = Boolean(escenas[0].espejo);
    const frame = useCurrentFrame();
    const g = frame + desde;
    const { width, height } = useVideoConfig();
    const d = escenas[0].disp;
    const ini = B(escenas[0].de);
    const fin = B(escenas[escenas.length - 1].a);
    const entra = interpolate(g, [ini - CRUCE, ini + CRUCE], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const sale = interpolate(g, [fin - CRUCE, fin + CRUCE], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
    const actual = [...escenas].reverse().find((e) => g >= B(e.de)) ?? escenas[0];
    const c = camara(actual, g - B(actual.de));
    const caja = CAJA[d];
    const k = (height * 0.64) / caja.H;
    const foco = enCaja(d, c.x, c.y, espejo);
    const esc = k * c.z;
    const dx = -(foco.x - caja.W / 2) * esc + (1 - entra) * 70 - sale * 70;
    const dy0 = -(foco.y - caja.H / 2) * esc;
    const arriba = height * 0.62 + dy0 - (caja.H * esc) / 2;
    const dy = dy0 + Math.max(0, height * 0.23 - arriba);
    const pantalla = (
      <Tactil.Provider value={d !== "notebook"}>
        <Pantalla g={g} escenas={escenas} />
      </Tactil.Provider>
    );
    return (
      <AbsoluteFill style={{ opacity: entra * (1 - sale) }}>
        <div style={{ position: "absolute", left: width / 2, top: height * 0.62, width: caja.W, height: caja.H, transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(${esc})`, perspective: 2400 }}>
          {d === "notebook" ? (
            <NotebookLimpia espejo={espejo}>{pantalla}</NotebookLimpia>
          ) : d === "frente" ? (
            <Dispositivo tipo="tablet" w={1180} h={820}>
              {pantalla}
            </Dispositivo>
          ) : d === "tablet" ? (
            <TabletCSS lado={espejo ? -1 : 1}>{pantalla}</TabletCSS>
          ) : (
            <div style={{ transform: `rotateY(${espejo ? 9 : -9}deg) rotateX(3deg)` }}>
              <Dispositivo tipo="celular" w={390} h={844}>
                {pantalla}
              </Dispositivo>
            </div>
          )}
        </div>
      </AbsoluteFill>
    );
  };

  const grupos: Escena[][] = cfg.escenas.reduce<Escena[][]>((acc, e) => {
    const u = acc[acc.length - 1];
    if (u && u[0].disp === e.disp) {
      u.push(e);
    } else {
      acc.push([e]);
    }
    return acc;
  }, []);

  const subs = (cfg.voz?.frases ?? []).flatMap(([a, b, en], i) => {
    const trozos = cfg.voz!.trozos[i];
    const largo = trozos.reduce((n, t) => n + t.length, 0);
    let t0 = en;
    return trozos.map((t) => {
      const d = ((b - a) * t.length) / largo;
      const sub = { t, de: Math.round(t0 * FPS), a: Math.round((t0 + d) * FPS) };
      t0 += d;
      return sub;
    });
  });

  const Producto: React.FC<{ dur: number }> = ({ dur }) => {
    const f = useCurrentFrame();
    const o = interpolate(f, [0, 14, dur - 10, dur], [0, 1, 1, 0], clamp);
    return (
      <div style={{ position: "absolute", left: 44, top: 40, height: 51, display: "flex", alignItems: "center", gap: 12, opacity: o, fontFamily: "Inter, sans-serif", filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.45))" }}>
        <div style={{ width: 4, height: 30, borderRadius: 2, background: "#FF8C42" }} />
        <div style={{ color: "white", fontSize: 24, fontWeight: 800, letterSpacing: 4 }}>{cfg.producto}</div>
      </div>
    );
  };

  const GanchoFundido: React.FC<{ hasta: number }> = ({ hasta }) => {
    const f = useCurrentFrame();
    return (
      <AbsoluteFill style={{ opacity: interpolate(f, [hasta - 2 * CRUCE, hasta], [1, 0], clamp) }}>
        <GanchoFoto variante="c" conVideo video={cfg.gancho.video} titulo={cfg.gancho.titulo} desdeBajada={46} bajada={cfg.gancho.bajada} velocidad={cfg.gancho.velocidad} />
      </AbsoluteFill>
    );
  };

  const CierreFundido: React.FC<Props> = (props) => {
    const f = useCurrentFrame();
    return (
      <AbsoluteFill style={{ opacity: interpolate(f, [0, 2 * CRUCE], [0, 1], clamp) }}>
        <Sequence from={CRUCE}>
          <CierreAxonia {...props} pills={cfg.pills} rapido />
        </Sequence>
      </AbsoluteFill>
    );
  };

  const inicio = B(cfg.escenas[0].de);
  const Componente: React.FC<Props> = (props) => (
    <AbsoluteFill style={{ background: "#111" }}>
      <FondoAbstracto paleta={props.paleta} estilo={props.fondo} />
      {grupos.map((gr) => {
        const desde = B(gr[0].de) - CRUCE;
        const hasta = B(gr[gr.length - 1].a) + CRUCE;
        return (
          <Sequence key={gr[0].id} from={desde} durationInFrames={hasta - desde}>
            <Grupo escenas={gr} desde={desde} />
          </Sequence>
        );
      })}
      <Sequence durationInFrames={inicio + CRUCE}>
        <GanchoFundido hasta={inicio + CRUCE} />
      </Sequence>
      <Sequence from={CIERRE - CRUCE} durationInFrames={frames - CIERRE + CRUCE}>
        <CierreFundido {...props} />
      </Sequence>
      <MarcaAgua hasta={CIERRE} />
      <Sequence from={inicio} durationInFrames={CIERRE - inicio}>
        <Producto dur={CIERRE - inicio} />
      </Sequence>
      {cfg.laterales.map(([de, a, izq, der]) => (
        <Sequence key={de} from={B(de)} durationInFrames={B(a) - B(de)}>
          <Lateral izq={izq} der={der} dur={B(a) - B(de)} />
        </Sequence>
      ))}
      {cfg.titulos.map(([de, a, etiqueta, frase]) => (
        <Sequence key={etiqueta + de} from={B(de)} durationInFrames={B(a) - B(de)}>
          <Titulo etiqueta={etiqueta} frase={frase} dur={B(a) - B(de)} />
        </Sequence>
      ))}
      {subs.map((sub) => (
        <Sequence key={sub.t + sub.de} from={sub.de} durationInFrames={sub.a - sub.de}>
          <Subtitulo texto={sub.t} dur={sub.a - sub.de} />
        </Sequence>
      ))}
      {cfg.voz
        ? cfg.voz.frases.map(([a, b, en], i) => (
            <Sequence key={`voz-${i}`} from={Math.round(en * FPS)} durationInFrames={Math.round((b - a) * FPS) + 6}>
              <Audio src={staticFile(cfg.voz!.archivo)} trimBefore={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS) + 6} />
            </Sequence>
          ))
        : null}
      <Audio src={staticFile("musica/leave-the-key.mp3")} volume={(f) => interpolate(f, [frames - 45, frames], [cfg.musica, 0], clamp)} />
    </AbsoluteFill>
  );
  return { Componente, frames };
};
