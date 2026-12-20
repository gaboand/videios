// Devices of the full Contact Flow video drawn in code (crisp edges at any
// zoom), seen in real 3D perspective: a notebook (lid with the screen and the
// keyboard deck hinged at 90 degrees) and a tablet with a visible edge. The
// screen content is passed as children at its own size. lado: 1 turned to the
// left (default), -1 turned the other way (left to right).

const METAL = "linear-gradient(135deg, #a3abb8, #4b525e 45%, #8a93a1)";
const NEGRO = "#0b0c0f";

// Notebook: screen 1280 x 800. Box (for the camera): 1320 x 1060.
export const NB_BORDE = { x: 20, y: 22 };
export const NB_CAJA = { W: 1320, H: 1200 };
const LID_W = 1280 + 2 * 20;
const LID_H = 800 + 22 + 34;
const DECK_W = LID_W * 1.04;
const DECK_D = 760;
export const NotebookCSS: React.FC<{ lado?: number; children: React.ReactNode }> = ({ lado = 1, children }) => (
  <div style={{ position: "relative", width: NB_CAJA.W, height: NB_CAJA.H, perspective: 3200, perspectiveOrigin: "50% 30%" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: LID_W, height: LID_H, transformStyle: "preserve-3d", transformOrigin: "50% 100%", transform: `translateY(20px) rotateX(-20deg) rotateY(${-16 * lado}deg)` }}>
      {/* Deck: keyboard, trackpad and the front lip, hinged at the lid bottom. */}
      <div style={{ position: "absolute", left: (LID_W - DECK_W) / 2, top: LID_H - 6, width: DECK_W, height: DECK_D, transformOrigin: "50% 0", transform: "rotateX(90deg)", transformStyle: "preserve-3d" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "10px 10px 34px 34px", background: "linear-gradient(180deg, #4e545e, #5d646f 60%, #535a64)", boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.08)" }} />
        <div style={{ position: "absolute", left: 120, right: 120, top: 60, height: 360, borderRadius: 10, background: "#2a2e35", padding: 12, boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(15, 1fr)", gridAutoRows: "1fr", gap: 9 }}>
          {Array.from({ length: 15 * 6 }).map((_, i) => (
            <div key={i} style={{ borderRadius: 7, background: "linear-gradient(180deg, #23262c, #16181c)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)" }} />
          ))}
        </div>
        <div style={{ position: "absolute", left: DECK_W / 2 - 280, top: 470, width: 520, height: 250, borderRadius: 18, background: "linear-gradient(180deg, #59606b, #646b76)", boxShadow: "inset 0 0 0 2px rgba(0,0,0,0.18)" }} />
        {/* Front lip, facing the camera. */}
        <div style={{ position: "absolute", left: 0, right: 0, top: DECK_D, height: 22, transformOrigin: "50% 0", transform: "rotateX(-90deg)", borderRadius: "0 0 14px 14px", background: "linear-gradient(180deg, #9aa2ae, #5e6570)" }}>
          <div style={{ position: "absolute", left: "44%", right: "44%", top: 0, height: 9, borderRadius: "0 0 9px 9px", background: "#3d424a" }} />
        </div>
      </div>
      {/* Lid: back plane for the thickness, metal rim, black bezel, screen. */}
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: "50% 100%", transform: "rotateX(14deg)" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "26px 26px 10px 10px", background: "#5a616c", transform: "translateZ(-14px)" }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "26px 26px 10px 10px", background: "#3a3f47", transform: "translateZ(-7px)" }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "26px 26px 10px 10px", padding: 3, boxSizing: "border-box", background: METAL, boxShadow: "0 40px 90px rgba(0,0,0,0.45)" }}>
          <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "23px 23px 8px 8px", background: NEGRO, boxSizing: "border-box", padding: `${NB_BORDE.y - 3}px ${NB_BORDE.x - 3}px 0` }}>
            <div style={{ position: "absolute", left: "50%", top: 7, width: 7, height: 7, marginLeft: -3.5, borderRadius: "50%", background: "#1f2a3d" }} />
            <div style={{ position: "relative", width: 1280, height: 800, borderRadius: 4, overflow: "hidden" }}>
              {children}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 40%)", pointerEvents: "none" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Tablet: screen 1180 x 820, 24 px black bezel, metal rim and an edge plane
// behind it; turned in 3D. Box: 1234 x 874.
export const TAB_BORDE = 27;
export const TAB_CAJA = { W: 1234, H: 874 };
export const TabletCSS: React.FC<{ lado?: number; children: React.ReactNode }> = ({ lado = 1, children }) => (
  <div style={{ position: "relative", width: TAB_CAJA.W, height: TAB_CAJA.H, perspective: 3000 }}>
    <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateY(${-15 * lado}deg) rotateX(7deg) rotateZ(${-1.2 * lado}deg)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 46, background: "#59606b", transform: "translateZ(-14px)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 46, background: "#30353d", transform: "translateZ(-7px)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 46, padding: 3, boxSizing: "border-box", background: METAL, boxShadow: "0 50px 100px rgba(0,0,0,0.5)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 43, background: NEGRO, padding: TAB_BORDE - 3, boxSizing: "border-box", position: "relative" }}>
          <div style={{ position: "absolute", left: "50%", top: 9, width: 8, height: 8, marginLeft: -4, borderRadius: "50%", background: "#1f2a3d" }} />
          <div style={{ position: "relative", width: 1180, height: 820, borderRadius: 14, overflow: "hidden" }}>
            {children}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 38%)", pointerEvents: "none" }} />
          </div>
        </div>
      </div>
    </div>
  </div>
);
