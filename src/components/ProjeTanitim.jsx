import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PROJECTS } from "../data/projects";

const YAPRAK = [[-46, 1], [-92, 0.93], [-136, 0.84], [-176, 0.72], [-210, 0.58]];
const tr = (n) => n.toFixed(1).replace(".", ",");

// Telefonda ilk ekran: EC/pH projesinin 7 saniyelik tanıtımı. Bekletmez, isteyen hemen kaydırır.
const ProjeTanitim = ({ active, onDone, onOpen, sectionRef, hidden }) => {
  const root = useRef(null);
  const tlRef = useRef(null);
  const doneRef = useRef(onDone);
  const [bitti, setBitti] = useState(false);

  useEffect(() => {
    doneRef.current = onDone;
  });

  useEffect(() => {
    if (!active) return;
    const ctx = gsap.context((self) => {
      const q = self.selector;
      const v = { ec: 0.6, ph: 7.5 };
      const yaz = () => {
        q(".pt-ec")[0].textContent = tr(v.ec);
        q(".pt-ph")[0].textContent = tr(v.ph);
      };
      const satir = q(".pt-satir");
      gsap.set(satir, { opacity: 0, y: 14 });
      gsap.set(q(".pt-damla"), { opacity: 0 });
      gsap.set(q(".pt-fruit"), { scale: 0, transformOrigin: "50% 50%" });
      const tl = gsap.timeline({
        defaults: { ease: "sine.inOut" },
        onUpdate: yaz,
        onComplete: () => {
          setBitti(true);
          doneRef.current?.();
        },
      });
      const soyle = (i, t, son) => {
        tl.to(satir[i], { opacity: 1, y: 0, duration: 0.35 }, t);
        if (!son) tl.to(satir[i], { opacity: 0, y: -10, duration: 0.25 }, t + 1.55);
      };
      const damla = (sel, t, n) =>
        tl.fromTo(q(sel), { y: 0, opacity: 1 }, { y: 178, duration: 0.42, ease: "power1.in", repeat: n - 1, repeatDelay: 0.05, immediateRender: false }, t)
          .set(q(sel), { opacity: 0 }, t + n * 0.47);
      soyle(0, 0.2);
      soyle(1, 2);
      damla(".pt-a", 2.1, 3);
      damla(".pt-b", 2.3, 3);
      tl.to(v, { ec: 2.4, duration: 1.7 }, 2.2);
      soyle(2, 3.8);
      damla(".pt-asit", 3.9, 3);
      tl.to(v, { ph: 5.8, duration: 1.5 }, 4);
      tl.to(q(".pt-su"), { attr: { fill: "#3f8f8c" }, duration: 2.6 }, 2.4);
      tl.fromTo(q(".pt-bitki"), { rotation: 13, scaleY: 0.8, svgOrigin: "195 232" }, { rotation: 0, scaleY: 1, svgOrigin: "195 232", duration: 1.9 }, 4.8);
      tl.fromTo(q(".pt-y1"), { attr: { fill: "#c9bd5a" } }, { attr: { fill: "#6d9b4c" }, duration: 1.5, stagger: 0.08 }, 4.8);
      tl.fromTo(q(".pt-y2"), { attr: { fill: "#a89a45" } }, { attr: { fill: "#4f7d3c" }, duration: 1.5, stagger: 0.08 }, 4.9);
      tl.to(q(".pt-fruit"), { scale: 1, duration: 0.4, stagger: 0.12, ease: "back.out(2)" }, 6.2);
      soyle(3, 5.6, true);
      tlRef.current = tl;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) tl.progress(1);
    }, root);
    return () => ctx.revert();
  }, [active]);

  return (
    <section
      ref={root}
      className={`tanitim ${hidden ? "invisible" : ""}`}
    >
      <h2>{PROJECTS[0].title}</h2>
      <div className="pt-satirlar">
        <p className="pt-satir">Besin az, pH yüksek. Bitki aç.</p>
        <p className="pt-satir">Sistem gübreyi dozajlıyor.</p>
        <p className="pt-satir">Asit, pH'ı yerine çekiyor.</p>
        <p className="pt-satir">Değerler yerinde, bitki büyüyor.</p>
      </div>
      <svg viewBox="0 0 390 350" fill="none" aria-hidden="true">
        {/* dozaj borusu */}
        <path d="M0 26H112M390 26H278" stroke="#cfc7ae" strokeWidth="9" />
        {[[52, "A", "#a8582c"], [100, "B", "#c18a34"], [326, "Asit", "#8c3a34"]].map(([x, ad, renk]) => (
          <g key={ad}>
            <path d={`M${x} 26V66`} stroke="#cfc7ae" strokeWidth="9" />
            <rect x={x - 21} y="4" width="42" height="36" rx="7" fill={renk} />
            <text x={x} y="28" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fbf3dc">{ad}</text>
          </g>
        ))}
        <circle className="pt-damla pt-a" cx="52" cy="74" r="7" fill="#dc7a3c" />
        <circle className="pt-damla pt-b" cx="100" cy="74" r="7" fill="#e0a948" />
        <circle className="pt-damla pt-asit" cx="326" cy="74" r="7" fill="#c9534a" />
        {/* besin tankı ve bitki */}
        <rect className="pt-su" x="20" y="256" width="350" height="86" rx="10" fill="#2a4a52" />
        <path d="M14 232V332Q14 346 28 346H362Q376 346 376 332V232" stroke="#cfc7ae" strokeWidth="3" />
        <path d="M195 250C188 280 176 292 168 322M195 250C196 284 192 300 196 330M195 250C204 278 214 292 224 320" stroke="#d9cfa9" strokeWidth="3" strokeLinecap="round" />
        <path d="M140 232H250L238 262H152Z" fill="#8a4a2a" />
        <g className="pt-bitki">
          <path d="M195 232C202 160 188 90 195 4" stroke="#6f8a45" strokeWidth="6" strokeLinecap="round" />
          {YAPRAK.map(([y, s]) => (
            <g key={y} transform={`translate(195 ${232 + y}) scale(${s})`}>
              <path className="pt-y1" d="M0 0C18-24 42-22 56-6C40 8 16 10 0 0Z" fill="#c9bd5a" />
              <path className="pt-y2" d="M0-8C-18-32-42-30-56-14C-40 0-16 2 0-8Z" fill="#a89a45" />
            </g>
          ))}
          {[[180, 172], [210, 130], [183, 90]].map(([x, y]) => <circle key={y} className="pt-fruit" cx={x} cy={y} r="9" fill="#d2452a" />)}
        </g>
      </svg>
      <div className="pt-deger">
        <p><span>EC</span><b className="pt-ec">0,6</b></p>
        <p><span>pH</span><b className="pt-ph">7,5</b></p>
      </div>
      <div className="pt-alt">
        <button type="button" ref={sectionRef} className="btn-cream" onClick={onOpen}>Projeyi gör</button>
        <button type="button" className={`pt-tekrar ${bitti ? "" : "is-bekle"}`} disabled={!bitti} onClick={() => { setBitti(false); tlRef.current?.restart(); }}>
          Tekrar izle
        </button>
      </div>
    </section>
  );
};

export default ProjeTanitim;
