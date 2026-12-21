import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ACT, clamp, Cromo, FUENTE, Tactil } from "./CFCBase";
import { NotebookLimpia, TAB_BORDE, TAB_CAJA, TabletCSS } from "./CFCEquipos";
import { enFoto } from "./Mockups";
import { Campanas, Editor, Login, Sala } from "./CFCInicio";
import { Chat, Control, Dashboard, Email } from "./CFCMovil";
import { Comparacion, Plantillas, Resultados, Segmentacion, Unidades, WhatsApp } from "./CFCReportes";
import { CIERRE_FRAMES, CierreAxonia } from "./CierreAxonia";
import { GanchoFoto } from "./GanchoFoto";
import { Dispositivo } from "./Dispositivos";
import { FondoAbstracto } from "./FondoAbstracto";
import { compas, FPS, MarcaAgua, Props, Subtitulo, Titulo } from "./Integral";
import { Lateral } from "./Publicitario";

// Full Contact Flow video (16:9, about 86 s): the platform end to end.
// Opens with the Contact Flow ad hook (person thinking, "¿La mora sube y las
// ventas no acompañan?"), then 14 scenes on a notebook (product photo with
// the lid drawn in code), a tablet (turned or straight, drawn in code) or a
// phone (src/CFCEquipos.tsx): configure (log in, live room, campaigns,
// flow editor, templates), run (results), talk to the customer (email, chat
// with the bot, WhatsApp), measure (channel comparison, segmentation,
// dashboard) and control (units, change log). Closes with the Axonia brand
// closing. Voice-over with subtitles, music at 15%. Scenes are cut on the bars of the music (129 BPM).

// frente: the straight tablet drawn in code (no perspective).
type Disp = "notebook" | "tablet" | "frente" | "celular";
type Toma = { f: number; z: number; x?: number; y?: number };
// espejo: the device turned the other way (left to right).
type Escena = { id: string; disp: Disp; de: number; a: number; C: React.FC<{ f: number }>; activo?: number; tomas?: Toma[]; espejo?: boolean };

const ESCENAS: Escena[] = [
  { id: "login", disp: "notebook", de: 2, a: 4, C: Login },
  { id: "sala", disp: "notebook", de: 4, a: 9, C: Sala, activo: ACT.inicio, tomas: [{ f: 0, z: 1 }, { f: 50, z: 1.45, x: 668, y: 520 }, { f: 196, z: 1.45, x: 668, y: 520 }, { f: 240, z: 1 }] },
  { id: "campanas", disp: "frente", de: 9, a: 13, C: Campanas, activo: ACT.campanas, tomas: [{ f: 0, z: 1 }, { f: 96, z: 1 }, { f: 130, z: 1.32, x: 560, y: 380 }, { f: 190, z: 1.32, x: 560, y: 380 }, { f: 222, z: 1 }] },
  { id: "editor", disp: "notebook", de: 13, a: 16, C: Editor, activo: ACT.flujos, tomas: [{ f: 0, z: 1 }, { f: 26, z: 1.45, x: 560, y: 470 }, { f: 100, z: 1.45, x: 1010, y: 470 }, { f: 128, z: 1 }] },
  { id: "plantillas", disp: "tablet", de: 16, a: 18, C: Plantillas, activo: ACT.plantillas, espejo: true, tomas: [{ f: 0, z: 1 }, { f: 112, z: 1.12, x: 640, y: 480 }] },
  { id: "resultados", disp: "notebook", de: 18, a: 20, C: Resultados, activo: ACT.campanas, tomas: [{ f: 0, z: 1 }, { f: 30, z: 1.4, x: 690, y: 560 }] },
  { id: "email", disp: "celular", de: 20, a: 22, C: Email, espejo: true, tomas: [{ f: 0, z: 1.05 }, { f: 112, z: 1.12, x: 195, y: 470 }] },
  { id: "chat", disp: "celular", de: 22, a: 27, C: Chat, tomas: [{ f: 0, z: 1.12, x: 195, y: 470 }, { f: 40, z: 1.2, x: 195, y: 520 }] },
  { id: "whatsapp", disp: "notebook", de: 27, a: 32, C: WhatsApp, activo: ACT.whatsapp, espejo: true, tomas: [{ f: 0, z: 1 }, { f: 30, z: 1.42, x: 620, y: 470 }, { f: 200, z: 1.42, x: 620, y: 470 }, { f: 236, z: 1 }] },
  { id: "comparacion", disp: "tablet", de: 32, a: 34, C: Comparacion, activo: ACT.comparacion, tomas: [{ f: 0, z: 1 }, { f: 40, z: 1.25, x: 640, y: 330 }] },
  { id: "segmentacion", disp: "frente", de: 34, a: 37, C: Segmentacion, activo: ACT.segmentacion, tomas: [{ f: 0, z: 1 }, { f: 70, z: 1 }, { f: 110, z: 1.32, x: 640, y: 560 }] },
  { id: "dashboard", disp: "celular", de: 37, a: 39, C: Dashboard, tomas: [{ f: 0, z: 1.05 }, { f: 112, z: 1.12 }] },
  { id: "unidades", disp: "tablet", de: 39, a: 41, C: Unidades, activo: ACT.unidades, espejo: true, tomas: [{ f: 0, z: 1 }, { f: 40, z: 1.25, x: 640, y: 360 }] },
  { id: "control", disp: "celular", de: 41, a: 43, C: Control, tomas: [{ f: 0, z: 1.05 }, { f: 112, z: 1.12 }] },
];
// Section titles (as in the ads): [from bar, to bar, label, line].
const TITULOS: [number, number, string, string][] = [
  [2, 4, "ACCESO SEGURO", "Usuarios y permisos por perfil"],
  [4, 9, "SALA EN VIVO", "Llamados, emails y WhatsApp en simultáneo"],
  [9, 13, "CAMPAÑAS", "Elegís el canal, cargás la base y programás los horarios"],
  [13, 16, "EDITOR DE FLUJOS", "La estrategia de contacto en un editor visual"],
  [16, 18, "PLANTILLAS", "Mensajes personalizados para cada canal"],
  [18, 20, "RESULTADOS", "Cada caso, clasificado en tiempo real"],
  [20, 27, "AGENTE DE IA", "El cliente conversa y se identifica en el chat"],
  [27, 32, "WHATSAPP CON IA", "El bot atiende y una persona puede tomar la charla"],
  [32, 34, "COMPARACIÓN DE CANALES", "Qué canal rinde más con tu cartera"],
  [34, 37, "SEGMENTACIÓN", "Toda la gestión, por categoría de resultado"],
  [37, 39, "DASHBOARD", "Los indicadores del mes, también en el celular"],
  [39, 41, "UNIDADES", "El consumo de cada canal, bajo control"],
  [41, 43, "CONTROL DE CAMBIOS", "Auditoría completa de cada acción"],
];

// Key words beside the device (as in the ads): [from bar, to bar, left, right].
const LATERALES: [number, number, string[], string[]][] = [
  [2.3, 3.8, [], ["MFA", "Huella digital", "Doble autenticación"]],
  [4.4, 8.7, ["Agente de voz", "Email", "WhatsApp", "SMS"], ["Estado en vivo", "Resultado de cada llamado"]],
  [10.6, 12.8, [], ["Multiagentes", "Ritmo de discado regulable", "Franjas horarias por día", "Rellamados automáticos"]],
  [13.4, 15.8, ["Llamados, WhatsApp,\nemail y SMS", "Decisiones según\nel resultado", "Link al bot de chat"], []],
  [16.3, 17.8, [], ["Variables del cliente", "Plantillas aprobadas\nde WhatsApp", "Links que llevan al\ncanal más eficiente"]],
  [18.3, 19.8, ["Compromisos de pago", "Reintentos", "Búsqueda de datos"], []],
  [22.4, 26.8, ["Respuesta al instante", "Las 24 horas"], ["Validación de identidad", "Deuda y vencimiento", "Promesa de pago"]],
  [27.4, 31.8, [], ["Atención por bot", "Varias charlas a la vez", "Intervención humana"]],
  [32.3, 33.8, ["Respuestas por canal", "Promesas y\nmonto prometido"], []],
  [34.4, 36.8, [], ["Contactabilidad", "Deuda alcanzada", "Lectura automática"]],
  [37.3, 38.8, ["Volumen de gestión"], ["Efectividad", "Contactabilidad"]],
  [39.3, 40.8, [], ["Consumo del mes", "Vencimiento de unidades"]],
  [41.3, 42.8, ["Registro de cada acción"], ["Verificación\nde integridad"]],
];

// "CONTACT FLOW" in the top left corner, like the logo on the right.
const Producto: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 14, dur - 10, dur], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 44, top: 40, height: 51, display: "flex", alignItems: "center", gap: 12, opacity: o, fontFamily: "Inter, sans-serif", filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.45))" }}>
      <div style={{ width: 4, height: 30, borderRadius: 2, background: "#FF8C42" }} />
      <div style={{ color: "white", fontSize: 24, fontWeight: 800, letterSpacing: 4 }}>CONTACT FLOW</div>
    </div>
  );
};

// Voice-over (ElevenLabs, voice Camila, second take written to fill the
// video at normal speed): [from, to] in the recording (s), start in the video
// (s); each phrase lands on its section, no silence over 1.3 s.
const VOZ: [number, number, number][] = [
  [0.00, 3.86, 0.30],
  [4.34, 7.74, 4.41],
  [8.11, 10.72, 8.06],
  [11.02, 13.18, 10.97],
  [13.53, 15.97, 13.48],
  [16.42, 21.11, 17.12],
  [21.44, 24.10, 22.14],
  [24.40, 26.71, 25.05],
  [26.99, 30.06, 27.64],
  [30.50, 33.31, 30.96],
  [33.61, 36.77, 34.02],
  [37.20, 43.28, 37.53],
  [43.67, 49.94, 44.00],
  [50.39, 53.17, 50.53],
  [53.43, 56.32, 53.57],
  [56.63, 58.99, 56.77],
  [59.45, 62.06, 59.83],
  [62.40, 64.71, 63.57],
  [65.01, 67.50, 66.18],
  [67.93, 70.56, 69.13],
  [70.89, 73.61, 72.87],
  [73.91, 76.98, 76.60],
  [77.29, 82.13, 80.30],
];
const TROZOS: string[][] = [
  ["Más gestión, menos esfuerzo", "y mejores resultados para tu cartera."],
  ["Con Contact Flow llegás primero", "a tus clientes, antes que nadie."],
  ["Tus agentes virtuales hacen miles de llamados por hora,"],
  ["mientras envían emails y WhatsApp en simultáneo:"],
  ["lo que antes llevaba un mes, hoy se resuelve en horas."],
  ["Programás cada campaña eligiendo canales,", "cantidad de agentes, horarios y rellamados."],
  ["Y la implementación se hace en días, no en meses."],
  ["Automatizás tus procesos en un editor visual,"],
  ["combinando llamados, WhatsApp, email y SMS."],
  ["Cada mensaje sale personalizado", "con los datos del cliente,"],
  ["y cada resultado se clasifica", "al instante, sin errores."],
  ["Cuando el cliente responde, el agente de inteligencia artificial", "lo atiende al instante, a cualquier hora, y valida su identidad."],
  ["Le informa la deuda, le ofrece opciones", "y lo acompaña hasta la promesa de pago:", "hasta un 25% más de recupero."],
  ["En WhatsApp, el bot sostiene", "muchas conversaciones a la vez,"],
  ["y cuando hace falta, una persona de tu equipo toma la charla:"],
  ["un equipo 70% más eficiente."],
  ["Medís qué canal te trae", "más respuestas y más promesas,"],
  ["y ves toda la gestión segmentada por resultado,"],
  ["para que tu cartera esté siempre bien gestionada."],
  ["Seguís cada indicador del mes,", "también desde el celular,"],
  ["controlás cuánto consume cada canal", "y cuánto te queda,"],
  ["y evitás errores con la trazabilidad", "completa de cada acción."],
  ["Reemplazá tu forma de gestionar la cobranza.", "Agendá una demo en axonia.com.ar"],
];
// Subtitles: each phrase split in its chunks, timed by length.
const SUBS = VOZ.flatMap(([a, b, en], i) => {
  const largo = TROZOS[i].reduce((n, t) => n + t.length, 0);
  let t0 = en;
  return TROZOS[i].map((t) => {
    const d = ((b - a) * t.length) / largo;
    const sub = { t, de: Math.round(t0 * FPS), a: Math.round((t0 + d) * FPS) };
    t0 += d;
    return sub;
  });
});

const FIN_BAR = 43;
const B = (n: number) => Math.round(compas(n));
const CIERRE = B(FIN_BAR);
export const CF_COMPLETO_FRAMES = CIERRE + CIERRE_FRAMES;
const CRUCE = 8; // half of the device change cross-fade
const MEZCLA = 5; // half of the scene cross-fade inside a device

// Device sizes (box in px) and the screen inside it.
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
// Focus point of the screen in the device box (mirrored devices: the photo
// is flipped and so is the screen inside it).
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

// What the device screen shows at global frame g: the scenes of this group
// cross-fading at their bars, on the desktop chrome when it is a computer.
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
  const login = visibles.find((e) => e.id === "login");
  return (
    <div style={{ position: "relative", width: p.w, height: p.h, overflow: "hidden" }}>
      <Cromo W={p.w} H={p.h} activo={(actual.activo ?? visibles.find((e) => e.activo !== undefined)?.activo) ?? 0}>
        {visibles
          .filter((e) => e.id !== "login")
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

// A group of consecutive scenes on the same device: the device comes in from
// the right, stays, and leaves to the left while the next one comes in.
// espejo: taken from the first scene of the group.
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

// Scenes grouped by consecutive device.
const GRUPOS: Escena[][] = ESCENAS.reduce<Escena[][]>((acc, e) => {
  const u = acc[acc.length - 1];
  if (u && u[0].disp === e.disp) {
    u.push(e);
  } else {
    acc.push([e]);
  }
  return acc;
}, []);

export const ContactFlowCompleto: React.FC<Props> = (props) => {
  const inicio = B(2);
  return (
    <AbsoluteFill style={{ background: "#111" }}>
      <FondoAbstracto paleta={props.paleta} estilo={props.fondo} />
      {GRUPOS.map((gr) => {
        const desde = B(gr[0].de) - CRUCE;
        const hasta = B(gr[gr.length - 1].a) + CRUCE;
        return (
          <Sequence key={gr[0].id} from={desde} durationInFrames={hasta - desde}>
            <Grupo escenas={gr} desde={desde} />
          </Sequence>
        );
      })}
      <Sequence durationInFrames={inicio + CRUCE}>
        <GanchoFundido hasta={inicio + CRUCE} {...props} />
      </Sequence>
      <Sequence from={CIERRE - CRUCE} durationInFrames={CF_COMPLETO_FRAMES - CIERRE + CRUCE}>
        <CierreFundido {...props} />
      </Sequence>
      <MarcaAgua hasta={CIERRE} />
      <Sequence from={B(2)} durationInFrames={CIERRE - B(2)}>
        <Producto dur={CIERRE - B(2)} />
      </Sequence>
      {LATERALES.map(([de, a, izq, der]) => (
        <Sequence key={de} from={B(de)} durationInFrames={B(a) - B(de)}>
          <Lateral izq={izq} der={der} dur={B(a) - B(de)} />
        </Sequence>
      ))}
      {TITULOS.map(([de, a, etiqueta, frase]) => (
        <Sequence key={etiqueta} from={B(de)} durationInFrames={B(a) - B(de)}>
          <Titulo etiqueta={etiqueta} frase={frase} dur={B(a) - B(de)} />
        </Sequence>
      ))}
      {SUBS.map((sub) => (
        <Sequence key={sub.t} from={sub.de} durationInFrames={sub.a - sub.de}>
          <Subtitulo texto={sub.t} dur={sub.a - sub.de} />
        </Sequence>
      ))}
      {VOZ.map(([a, b, en], i) => (
        <Sequence key={`voz-${i}`} from={Math.round(en * FPS)} durationInFrames={Math.round((b - a) * FPS) + 6}>
          <Audio src={staticFile("voz/locucion-contactflow-completo-v2.mp3")} trimBefore={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS) + 6} />
        </Sequence>
      ))}
      <Audio
        src={staticFile("musica/leave-the-key.mp3")}
        volume={(f) => interpolate(f, [CF_COMPLETO_FRAMES - 45, CF_COMPLETO_FRAMES], [0.15, 0], clamp)}
      />
    </AbsoluteFill>
  );
};

// Hook: the ad hook with its own clip (public/videos/analista.mp4, the
// centre of the original clip cropped so the person is closer).
const GanchoFundido: React.FC<Props & { hasta: number }> = ({ hasta }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: interpolate(f, [hasta - 2 * CRUCE, hasta], [1, 0], clamp) }}>
      <GanchoFoto
        variante="c"
        conVideo
        video="videos/analista.mp4"
        titulo="¿La mora sube y las ventas no acompañan?"
        desdeBajada={46}
        bajada={
          <>
            Lo que antes te llevaba un mes, hoy lo resolvés <span style={{ color: "#FF8C42", fontWeight: 700 }}>en horas</span>.
          </>
        }
      />
    </AbsoluteFill>
  );
};

const CierreFundido: React.FC<Props> = (props) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: interpolate(f, [0, 2 * CRUCE], [0, 1], clamp) }}>
      <Sequence from={CRUCE}>
        <CierreAxonia {...props} pills={["Campañas automáticas", "Agente de IA", "Segmentación", "Dashboard de resultados"]} rapido />
      </Sequence>
    </AbsoluteFill>
  );
};
