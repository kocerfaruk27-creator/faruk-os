import React, { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";

const LABELS = [
  { bg: "#b8391f", ink: "#f7e3bd" },
  { bg: "#d8a43a", ink: "#2b1a0c" },
  { bg: "#1f4d4a", ink: "#f1e2bf" },
  { bg: "#e7d6ae", ink: "#5a1e12" },
  { bg: "#27355c", ink: "#f0d9a0" },
  { bg: "#6b2440", ink: "#f3d9b4" },
];

const labelFor = (id) => {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return LABELS[h % LABELS.length];
};

const clip = (t, n) => (t.length > n ? `${t.slice(0, n - 1)}…` : t);

// Dönen plak. Işık yansıması ayrı katmanda sabit durur, gerçek plaktaki gibi.
export const Vinyl = ({ track, playing, className = "", spinRef }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const discRef = useRef(null);
  const animRef = useRef(null);
  const label = labelFor(track.id);

  useEffect(() => {
    if (spinRef) return;
    const anim = discRef.current.animate(
      [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
      { duration: 1800, iterations: Infinity } // 33⅓ devir
    );
    anim.pause();
    animRef.current = anim;
    return () => anim.cancel();
  }, [spinRef]);

  // Motor ağır ağır hızlanır, durunca platter kendi ataletiyle yavaşlar
  useEffect(() => {
    const anim = animRef.current;
    if (!anim) return;
    const speed = { v: playing ? 0.05 : anim.playState === "running" ? 1 : 0 };
    if (!playing && speed.v === 0) return;
    if (playing) anim.play();
    const tween = gsap.to(speed, {
      v: playing ? 1 : 0.02,
      duration: playing ? 1.3 : 1.7,
      ease: playing ? "power2.out" : "power1.out",
      onUpdate: () => {
        anim.playbackRate = speed.v;
      },
      onComplete: () => {
        if (!playing) anim.pause();
      },
    });
    return () => tween.kill();
  }, [playing]);

  return (
    <div className={`vinyl ${className}`}>
      <div
        className="vinyl-disc"
        ref={(el) => {
          discRef.current = el;
          if (spinRef) spinRef.current = el;
        }}
      >
        <img src="/doku/plak.webp" alt="" draggable="false" />
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <path id={`t${uid}`} d="M100 100m-53 0a53 53 0 0 1 106 0" />
            <path id={`b${uid}`} d="M100 100m-60 0a60 60 0 0 0 120 0" />
          </defs>
          <circle cx="100" cy="100" r="72" fill={label.bg} />
          <circle cx="100" cy="100" r="68" fill="none" stroke={label.ink} strokeWidth=".8" opacity=".6" />
          <circle cx="100" cy="100" r="29" fill="none" stroke="#000" strokeWidth="1" opacity=".22" />
          <g fill={label.ink} textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700">
            <text fontSize="13">
              <textPath href={`#t${uid}`} startOffset="50%">
                {clip(track.title, 21)}
              </textPath>
            </text>
            <text fontSize="9.5" fontWeight="500">
              <textPath href={`#b${uid}`} startOffset="50%">
                {clip(track.artist, 26)}
              </textPath>
            </text>
            <text x="54" y="103" fontSize="8">33⅓</text>
            <text x="147" y="103" fontSize="8">Stereo</text>
          </g>
          <circle cx="100" cy="100" r="4.2" fill="#0c0a08" />
        </svg>
      </div>
      <img className="vinyl-light" src="/doku/isik.webp" alt="" draggable="false" />
    </div>
  );
};

const ARM_REST = 6;
const ARM_START = 28.4;
const ARM_END = 47;

const Turntable = ({ track, playing, onToggle, getProgress }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(getProgress?.() || 0);
    if (!playing) return;
    const t = setInterval(() => setProgress(getProgress?.() || 0), 1000);
    return () => clearInterval(t);
  }, [playing, track.id, getProgress]);

  const angle = playing ? ARM_START + (ARM_END - ARM_START) * progress : ARM_REST;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? "Plağı durdur" : "Plağı çal"}
      className="turntable"
    >
      <span className="tt-platter" />
      <Vinyl track={track} playing={playing} className="tt-vinyl" />

      <svg className="tt-top" viewBox="0 0 460 360" aria-hidden="true">
        <defs>
          <linearGradient id="tt-metal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7d7970" />
            <stop offset=".35" stopColor="#f3efe4" />
            <stop offset=".6" stopColor="#b3aea2" />
            <stop offset="1" stopColor="#5f5b53" />
          </linearGradient>
          <radialGradient id="tt-knob" cx=".35" cy=".3" r=".8">
            <stop offset="0" stopColor="#f4f0e6" />
            <stop offset=".55" stopColor="#a9a498" />
            <stop offset="1" stopColor="#4c4942" />
          </radialGradient>
        </defs>

        {/* mil */}
        <circle cx="185" cy="180" r="4" fill="url(#tt-knob)" />

        {/* kol yuvası */}
        <circle cx="395" cy="89" r="35" fill="#000" opacity=".35" />
        <circle cx="392" cy="84" r="34" fill="#1b1815" />
        <circle cx="392" cy="84" r="33" fill="none" stroke="#6d675c" strokeWidth="1.2" />
        <circle cx="392" cy="84" r="24" fill="url(#tt-knob)" />
        <circle cx="392" cy="84" r="21" fill="#2a2622" />

        {/* dinlenme mandalı */}
        <rect x="374" y="222" width="15" height="7" rx="2" fill="#1b1815" stroke="#6d675c" strokeWidth=".8" />

        {/* devir düğmesi ve gösterge ışığı */}
        <circle cx="426" cy="324" r="13" fill="#000" opacity=".35" />
        <circle cx="424" cy="321" r="12.5" fill="url(#tt-knob)" />
        <path d="M424 321L431 312" stroke="#221e19" strokeWidth="2" strokeLinecap="round" />
        <circle cx="424" cy="292" r="3.2" fill={playing ? "#ff9d3c" : "#4a2b16"} />

        <g className="tt-arm" style={{ transform: `rotate(${angle}deg)` }}>
          <g transform="translate(398 92)" opacity=".38" stroke="#000" fill="none" strokeLinecap="round">
            <path d="M0-40V0C0 62 15 92 10 134S-7 186-2 212" strokeWidth="7" />
            <path d="M-2 210L-7 236" strokeWidth="14" />
          </g>
          <g transform="translate(392 84)" fill="none" strokeLinecap="round">
            <rect x="-12" y="-52" width="24" height="29" rx="4" fill="url(#tt-metal)" />
            <path d="M-12-44H12M-12-39H12M-12-34H12" stroke="#4d4941" strokeWidth=".9" />
            <path d="M0-24V0C0 62 15 92 10 134S-7 186-2 212" stroke="#55514a" strokeWidth="6.4" />
            <path d="M0-24V0C0 62 15 92 10 134S-7 186-2 212" stroke="#d6d1c5" strokeWidth="4" />
            <path d="M-1-24V0C-1 62 14 92 9 134S-8 186-3 212" stroke="#fffdf6" strokeWidth="1.1" />
            <circle r="10" fill="url(#tt-knob)" />
            <circle r="3" fill="#3a352e" />
            <g transform="translate(-2 210) rotate(10)">
              <path d="M-6 0H6L8 26H-7Z" fill="#191613" stroke="#6d675c" strokeWidth=".9" />
              <path d="M8 8L17 4" stroke="#d6d1c5" strokeWidth="1.8" />
              <rect x="-4" y="16" width="9" height="8" rx="1" fill="#b8391f" />
            </g>
          </g>
        </g>
      </svg>
    </button>
  );
};

const VuMeter = ({ playing, seed }) => {
  const needleRef = useRef(null);
  useEffect(() => {
    const el = needleRef.current;
    if (!el) return;
    if (!playing) {
      const t = gsap.to(el, { rotation: -44, svgOrigin: "50 62", duration: 0.7, ease: "power2.out" });
      return () => t.kill();
    }
    let alive = true;
    let tween;
    const kick = () => {
      if (!alive) return;
      tween = gsap.to(el, {
        rotation: -20 + Math.random() * 42 + seed,
        svgOrigin: "50 62",
        duration: 0.16 + Math.random() * 0.24,
        ease: "sine.inOut",
        onComplete: kick,
      });
    };
    kick();
    return () => {
      alive = false;
      tween?.kill();
    };
  }, [playing, seed]);

  return (
    <svg viewBox="0 0 100 58" className={`vu ${playing ? "is-on" : ""}`} aria-hidden="true">
      <path d="M14 34Q50 8 86 34" fill="none" stroke="#3a2510" strokeWidth="1.2" />
      <path d="M66 22Q77 26.500 86 34" fill="none" stroke="#b8391f" strokeWidth="3" />
      {[-42, -28, -14, 0, 14, 28, 42].map((a) => (
        <path key={a} d="M50 20V15" stroke="#3a2510" strokeWidth="1" transform={`rotate(${a} 50 62)`} />
      ))}
      <text x="50" y="44" textAnchor="middle" fontSize="9" fontWeight="700" fill="#3a2510">VU</text>
      <g ref={needleRef} transform="rotate(-44 50 62)">
        <path d="M50 62V17" stroke="#1c120a" strokeWidth="1.3" />
      </g>
    </svg>
  );
};

// Ceviz kasalı müzik seti: pikap + amfi paneli
export const RecordConsole = ({ track, playing, onToggle, onPrev, onNext, getProgress, countText, children }) => (
  <div className="console">
    <Turntable track={track} playing={playing} onToggle={onToggle} getProgress={getProgress} />
    <div className="amp">
      <div className="amp-dial">
        <h2>{track.title}</h2>
        <p>{track.artist}</p>
        <small>{playing ? countText : `Duraklatıldı, ${countText}`}</small>
      </div>
      <div className="amp-vu">
        <VuMeter playing={playing} seed={0} />
        <VuMeter playing={playing} seed={4} />
      </div>
      <div className="amp-keys">
        <button type="button" onClick={onPrev} aria-label="Önceki şarkı">
          <svg viewBox="0 0 24 24"><path d="M6 5h2.500v14H6zM19 5v14L9.500 12z" /></svg>
        </button>
        <button type="button" onClick={onToggle} className="amp-play">
          {playing ? "Durdur" : "Çal"}
        </button>
        <button type="button" onClick={onNext} aria-label="Sonraki şarkı">
          <svg viewBox="0 0 24 24"><path d="M15.500 5H18v14h-2.500zM5 5l9.500 7L5 19z" /></svg>
        </button>
      </div>
      {children}
    </div>
  </div>
);

export default Turntable;
