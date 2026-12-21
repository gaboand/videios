import { Img, staticFile } from "remotion";
import { NB_MATRIZ } from "./Mockups";

// Devices of the full Contact Flow video with crisp edges at any zoom: a
// tablet drawn in code in real 3D perspective, and the notebook photo with its
// lid drawn in code. The screen content is passed as children at its own size.
// lado: 1 turned to the left (default), -1 turned the other way.

const METAL = "linear-gradient(135deg, #a3abb8, #4b525e 45%, #8a93a1)";
const NEGRO = "#0b0c0f";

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

// Notebook from the product photo, cleaned up: the keyboard base is the photo
// (public/contactflow/notebook-base.png, at 3x with a clean outline and the
// left of the deck smoothed) and the lid, bezel and screen are drawn in code
// with the photo's perspective (NB_MATRIZ), so their edges stay crisp. Box:
// 1084 x 670 (photo px). espejo: turned the other way; the screen is mirrored
// twice so it still reads normally.
const LID = { l: 18, t: 34, r: 30, b: 34 };
export const NotebookLimpia: React.FC<{ espejo?: boolean; children: React.ReactNode }> = ({ espejo, children }) => (
  <div style={{ position: "relative", width: 1084, height: 670, transform: espejo ? "scaleX(-1)" : undefined }}>
    <div style={{ position: "absolute", left: 40, right: 60, top: 610, height: 70, borderRadius: "50%", background: "radial-gradient(ellipse at center, rgba(0,0,0,0.55), rgba(0,0,0,0) 70%)", filter: "blur(4px)" }} />
    <Img src={staticFile("contactflow/notebook-base.png")} style={{ position: "absolute", left: 0, top: 0, width: 1084, height: 670 }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 800, transformOrigin: "0 0", transform: NB_MATRIZ }}>
      <div style={{ position: "absolute", left: -LID.l, top: -LID.t, width: 1280 + LID.l + LID.r, height: 800 + LID.t + LID.b, borderRadius: "46px 46px 12px 12px", background: METAL, padding: "6px 12px 4px 6px", boxSizing: "border-box" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: "40px 40px 9px 9px", background: NEGRO, position: "relative" }}>
          <div style={{ position: "absolute", left: "50%", top: 12, width: 10, height: 10, marginLeft: -5, borderRadius: "50%", background: "#1f2a3d" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 800, borderRadius: 5, overflow: "hidden", transform: espejo ? "scaleX(-1)" : undefined }}>
        {children}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 40%)", pointerEvents: "none" }} />
      </div>
    </div>
  </div>
);
