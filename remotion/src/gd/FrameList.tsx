import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo as Video, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { clamp, FONT, popIn } from "./common";

// "Shot-first" list (30 Nov): same layout as MemeFrame — title stays on top the whole video, each step's
// 16:9 shot is shown nearly whole in the middle, and the step's caption (time chip + text) sits under it.
// The last step is the punch (colored, held ~2.8 s). Each step's text must describe what its shot shows.
export type ListShot = { src: string; from: number; rate?: number };
export type FrameListStep = { time: string; text: string[]; shot: ListShot };
export type FrameListProps = {
  title: string[];
  steps: FrameListStep[];
  at: number[]; // frame each step starts (at[0] = 0)
  punchColor?: string;
  music?: string;
  punchMusic?: string;
};

const VIDEO_TOP = 560;
const VIDEO_H = 760;

const ShotLayer: React.FC<{ shot: ListShot }> = ({ shot }) => {
  const src = staticFile(shot.src);
  const trim = Math.round(shot.from * 30);
  return (
    <>
      <Video src={src} muted trimBefore={trim} playbackRate={shot.rate ?? 1}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.35)", scale: 1.2 }} />
      <Video src={src} muted trimBefore={trim} playbackRate={shot.rate ?? 1}
        style={{ position: "absolute", top: VIDEO_TOP, left: 0, width: 1080, height: VIDEO_H, objectFit: "cover", boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }} />
    </>
  );
};

export const FrameList: React.FC<FrameListProps> = (p) => {
  const f = useCurrentFrame();
  const n = p.steps.length;
  const P = p.at[n - 1];
  let cur = 0;
  for (let i = 0; i < n; i++) if (f >= p.at[i]) cur = i;
  const last = cur === n - 1;
  const pop = popIn(f, p.at[cur] + (cur === 0 ? -12 : 1));
  const s = p.steps[cur];
  return (
    <AbsoluteFill style={{ backgroundColor: "black", fontFamily: FONT }}>
      {p.steps.map((st, i) => (
        <Sequence key={i} from={p.at[i]} durationInFrames={(i < n - 1 ? p.at[i + 1] : 100000) - p.at[i]}>
          <ShotLayer shot={st.shot} />
        </Sequence>
      ))}

      <div style={{ position: "absolute", top: 170, left: 50, right: 50, height: VIDEO_TOP - 170 - 30, display: "flex", flexDirection: "column", justifyContent: "flex-end",
        textAlign: "center", color: "white", fontSize: 64, lineHeight: 1.15, textShadow: "0 4px 14px rgba(0,0,0,0.9)" }}>
        {p.title.map((l) => <div key={l}>{l}</div>)}
      </div>

      <div style={{ position: "absolute", top: VIDEO_TOP + VIDEO_H + 36, left: 50, right: 50, display: "flex", flexDirection: "column", alignItems: "center", gap: 14,
        opacity: interpolate(pop, [0, 0.3], [0, 1], clamp), scale: interpolate(pop, [0, 1], [0.8, 1], clamp) }}>
        <div style={{ fontSize: 46, color: last ? "#111" : "white", backgroundColor: last ? (p.punchColor ?? "#FFC400") : "#E8336D", borderRadius: 12, padding: "2px 18px" }}>{s.time}</div>
        <div style={{ textAlign: "center", fontSize: last ? 72 : 62, lineHeight: 1.12, color: last ? (p.punchColor ?? "#FFC400") : "white", textShadow: "0 4px 14px rgba(0,0,0,0.9)" }}>
          {s.text.map((l) => <div key={l}>{l}</div>)}
        </div>
      </div>
      <div style={{ position: "absolute", top: 1800, width: "100%", textAlign: "center", fontSize: 30, color: "rgba(255,255,255,0.7)" }}>@gamedrop.hq23</div>

      {p.music ? (
        <Audio src={staticFile(`music/${p.music}`)} volume={(fr) => interpolate(fr, [0, P - 3, P], [0.3, 0.3, p.punchMusic ? 0 : 0.3], clamp)} />
      ) : null}
      {p.punchMusic ? (
        <Sequence from={P}><Audio src={staticFile(`music/${p.punchMusic}`)} volume={(fr) => interpolate(fr, [0, 4], [0, 0.38], clamp)} /></Sequence>
      ) : null}
      {p.at.slice(1, n - 1).map((a) => (
        <Sequence key={a} from={a}><Audio src={staticFile("sfx/whip.wav")} volume={0.45} /></Sequence>
      ))}
      <Sequence from={P}><Audio src={staticFile("sfx/vine-boom.wav")} volume={0.8} /></Sequence>
    </AbsoluteFill>
  );
};
