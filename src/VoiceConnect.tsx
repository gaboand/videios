import { armarRecorrido } from "./Recorrido";
import { VC_ACT, VC_ICONOS, VCActividad, VCCola, VCConfig, VCEnVivo, VCGrabaciones, VCHistorial, VCInicio } from "./VCPantallas";

// Voice Connect video (16:9, about 54 s): the cloud telephony of Axonia
// (never "central telefónica"). Hook with the operator clip, then the home,
// live calls, history, activity on the phone, recordings on the tablet and the
// settings (extensions, numbers, queue), and the brand closing. A separate
// video for now; later it goes into Contact Hub.

const { Componente, frames } = armarRecorrido({
  escenas: [
    { id: "inicio", disp: "notebook", de: 2, a: 4, C: VCInicio, activo: VC_ACT.inicio, tomas: [{ f: 0, z: 1 }, { f: 112, z: 1.06 }] },
    { id: "envivo", disp: "notebook", de: 4, a: 9, C: VCEnVivo, activo: VC_ACT.envivo, tomas: [{ f: 0, z: 1 }, { f: 40, z: 1.4, x: 660, y: 330 }, { f: 160, z: 1.4, x: 660, y: 330 }, { f: 200, z: 1.38, x: 660, y: 620 }, { f: 279, z: 1.38, x: 660, y: 620 }] },
    { id: "historial", disp: "notebook", de: 9, a: 12, C: VCHistorial, activo: VC_ACT.historial, espejo: true, tomas: [{ f: 0, z: 1 }, { f: 110, z: 1 }, { f: 140, z: 1.3, x: 640, y: 420 }] },
    { id: "actividad", disp: "celular", de: 12, a: 16, C: VCActividad, tomas: [{ f: 0, z: 1.05 }, { f: 223, z: 1.12 }] },
    { id: "grabaciones", disp: "tablet", de: 16, a: 19, C: VCGrabaciones, activo: VC_ACT.grabaciones, espejo: true, tomas: [{ f: 0, z: 1 }, { f: 60, z: 1 }, { f: 100, z: 1.28, x: 590, y: 560 }] },
    { id: "config", disp: "frente", de: 19, a: 23, C: VCConfig, activo: VC_ACT.config, tomas: [{ f: 0, z: 1 }, { f: 30, z: 1.3, x: 590, y: 380 }, { f: 223, z: 1.3, x: 590, y: 380 }] },
    { id: "cola", disp: "frente", de: 23, a: 26, C: VCCola, activo: VC_ACT.config, tomas: [{ f: 0, z: 1.3, x: 590, y: 380 }, { f: 167, z: 1.3, x: 590, y: 380 }] },
  ],
  titulos: [
    [2, 4, "VOICE CONNECT", "La telefonía de tu equipo, en la nube"],
    [4, 9, "EN VIVO", "Cada llamada y cada interno, en tiempo real"],
    [9, 12, "HISTORIAL", "Todas las llamadas, con filtros"],
    [12, 16, "ACTIVIDAD", "El rendimiento de cada persona, desde el celular"],
    [16, 19, "GRABACIONES", "Escuchá cualquier conversación cuando la necesites"],
    [19, 23, "CONFIGURACIÓN", "Internos, números y colas, sin técnicos"],
    [23, 26, "COLA DE ATENCIÓN", "Ninguna llamada queda sin respuesta"],
  ],
  laterales: [],
  producto: "VOICE CONNECT",
  iconos: VC_ICONOS,
  sinWsp: true,
  gancho: {
    video: "videos/operadora.mp4",
    titulo: "Tu equipo atiende cada llamada, desde donde esté.",
    velocidad: 0.95,
    bajada: (
      <>
        Sin equipos ni cables: <span style={{ color: "#FF8C42", fontWeight: 700 }}>todo en la nube</span>.
      </>
    ),
  },
  pills: ["Llamadas en vivo", "Historial y grabaciones", "Actividad por persona", "Colas e internos"],
  finBar: 26,
  musica: 0.3,
});

export const VoiceConnect = Componente;
export const VOICE_CONNECT_FRAMES = frames;
