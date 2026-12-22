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
  laterales: [
    [2.3, 3.8, [], ["Sin equipos ni cables", "Lista en días"]],
    [4.4, 8.7, ["Llamadas en curso", "Estado de cada interno"], ["Cola de espera", "Tiempo de cada llamada"]],
    [9.4, 11.8, ["Entrantes y salientes", "Filtros por resultado", "Búsqueda por teléfono"], []],
    [12.4, 15.8, ["Llamadas por día"], ["Rendimiento por persona", "Tiempo hablado"]],
    [16.4, 18.8, ["Escuchar y descargar", "Guardadas 6 meses"], []],
    [19.4, 22.8, [], ["Internos", "Números", "Horarios y menú"]],
    [23.4, 25.8, [], ["Atiende el primero libre", "Música de espera", "Espera máxima"]],
  ],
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
  extraCierre: 30,
  // Voice-over (ElevenLabs, voice Camila, normal speed): [from, to] in the
  // recording (s), start in the video (s); each phrase on its section.
  voz: {
    archivo: "voz/locucion-voiceconnect.mp3",
    frases: [
      [0.00, 3.84, 0.30],
      [4.24, 7.17, 4.39],
      [7.54, 11.24, 7.82],
      [11.57, 16.12, 11.85],
      [16.50, 21.00, 17.12],
      [21.37, 23.49, 22.68],
      [23.81, 27.77, 25.12],
      [28.16, 29.72, 30.15],
      [30.00, 34.01, 31.99],
      [34.40, 40.87, 36.25],
      [41.20, 46.29, 43.15],
      [46.64, 49.57, 48.49],
      [49.88, 52.77, 51.73],
    ],
    trozos: [
      ["Atender bien a tus clientes empieza", "por no perder ninguna llamada."],
      ["Voice Connect lleva la telefonía", "de tu equipo a la nube."],
      ["Ves en tiempo real cada llamada en curso", "y el estado de cada interno:"],
      ["si una llamada entra en espera, la atiende", "el primero que está libre, sin que nadie la pierda."],
      ["Cada llamada queda registrada, y con un par de filtros", "encontrás las que no se atendieron."],
      ["Desde el celular seguís la actividad del equipo:"],
      ["cuántas llamadas hizo cada persona,", "cuántas atendió y cuánto tiempo habló."],
      ["Las conversaciones se graban:"],
      ["las escuchás o las descargás cuando las necesitás,", "para capacitar o auditar."],
      ["Sumás internos, números y horarios en minutos,", "desde la misma pantalla,", "sin técnicos ni equipos que instalar."],
      ["Y definís quién atiende cada cola de llamadas,", "para que tus clientes nunca esperen de más."],
      ["Voice Connect, la telefonía", "de tu centro de contacto."],
      ["Agendá una demo en axonia.com.ar"],
    ],
  },
  musica: 0.15,
});

export const VoiceConnect = Componente;
export const VOICE_CONNECT_FRAMES = frames;
