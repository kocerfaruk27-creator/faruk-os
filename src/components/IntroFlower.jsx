import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import TersLale from "./TersLale";

// Yavaş telefonda çizim ağır çekime düşmesin, gerçek zamana uysun
gsap.ticker.lagSmoothing(500, 120);

const today = new Date();
const isNewYearSeason = today.getMonth() === 11 || today.getMonth() === 0;
const greetingYear = today.getMonth() === 11 ? today.getFullYear() + 1 : today.getFullYear();

const PETALS = [
  { left: "46%", top: "44%", drift: -90, delay: 0 },
  { left: "56%", top: "42%", drift: 70, delay: 0.7 },
  { left: "50%", top: "46%", drift: -30, delay: 1.5 },
];

const IntroFlower = ({ onEnter }) => {
  const rootRef = useRef(null);
  const timelineRef = useRef(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const lines = q(".tl-line");
      gsap.set(lines, { strokeDasharray: "1000 2000", strokeDashoffset: 1001, visibility: "hidden" });
      gsap.set(q(".tl-fill"), { opacity: 0 });
      gsap.set(q(".tl-bell"), { transformOrigin: "50% 0%" });

      const stem = q(".tl-stem")[0];
      const pen = q(".tl-pen")[0];
      const stemLength = stem.getTotalLength();
      const tip = { t: 0 };

      const draw = (targets, duration, stagger) => [
        targets,
        { strokeDashoffset: 0, duration, stagger, ease: "power1.inOut" },
      ];
      const show = (tl, targets, stagger, at) =>
        tl.set(targets, { visibility: "visible", stagger }, at);

      const tl = gsap.timeline({ delay: 0.35 });
      timelineRef.current = tl;

      show(tl, stem, 0, 0);
      tl.set(pen, { opacity: 1 }, 0);
      tl.to(...draw(stem, 1.7, 0), 0);
      tl.to(
        tip,
        {
          t: 1,
          duration: 1.7,
          ease: "power1.inOut",
          onUpdate: () => {
            const p = stem.getPointAtLength(tip.t * stemLength);
            pen.setAttribute("cx", p.x);
            pen.setAttribute("cy", p.y);
          },
        },
        0
      );
      tl.to(pen, { opacity: 0, duration: 0.5 }, 1.6);

      const leaves = q(".tl-stem-leaves .tl-line");
      show(tl, leaves, 0.075, 0.5);
      tl.to(...draw(leaves, 1.0, 0.075), 0.5);

      const crown = q(".tl-crown .tl-line");
      show(tl, crown, 0.05, 1.7);
      tl.to(...draw(crown, 0.9, 0.05), 1.7);

      const stalks = q(".tl-stalks .tl-line");
      show(tl, stalks, 0.08, 2.2);
      tl.to(...draw(stalks, 0.6, 0.08), 2.2);

      const bells = q(".tl-bell-lines .tl-line");
      show(tl, bells, 0.045, 2.6);
      tl.to(...draw(bells, 0.95, 0.045), 2.6);

      // Renk çizgilerin içine yavaşça dolar
      tl.to(q(".tl-fill"), { opacity: 1, duration: 1.8, stagger: 0.1, ease: "sine.inOut" }, 3.5);
      tl.to(q(".tl-lines"), { opacity: 0.45, duration: 1.8 }, 3.7);
      tl.to(q(".intro-glow"), { opacity: 1, duration: 2.4, ease: "sine.out" }, 3.3);
      tl.from(
        q(".intro-copy > *"),
        { y: 22, opacity: 0, duration: 1.1, stagger: 0.13, ease: "power3.out" },
        3.6
      );

      // Çizim sakin bir hareket olduğu için "hareketi azalt" ayarında da oynar;
      // o ayarda yalnızca sürekli salınım ve düşen yapraklar kapanır.
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        q(".tl-bell").forEach((bell, i) => {
          gsap.fromTo(
            bell,
            { rotation: -1.8 },
            {
              rotation: 1.8,
              duration: 2.6 + i * 0.23,
              delay: 3.6,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }
          );
        });
        q(".intro-petal").forEach((petal, i) => {
          const p = PETALS[i];
          gsap
            .timeline({ delay: 5.2 + p.delay, repeat: -1, repeatDelay: 3.5 })
            .fromTo(petal, { opacity: 0 }, { opacity: 0.9, duration: 0.5 }, 0)
            .fromTo(petal, { y: 0 }, { y: () => window.innerHeight * 0.5, duration: 6, ease: "sine.in" }, 0)
            .fromTo(
              petal,
              { x: 0, rotation: 0 },
              { x: p.drift, rotation: p.drift * 3, duration: 6, ease: "sine.inOut" },
              0
            )
            .to(petal, { opacity: 0, duration: 1 }, 5);
        });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  const enter = (silent) => {
    if (leaving) return;
    setLeaving(true);
    onEnter(silent);
  };

  return (
    <motion.div
      ref={rootRef}
      className="intro"
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => timelineRef.current?.timeScale(3)}
    >
      <div className="intro-glow" aria-hidden="true" />
      <div className="intro-flower">
        <TersLale />
        {PETALS.map((p) => (
          <svg
            key={p.left}
            className="intro-petal"
            style={{ left: p.left, top: p.top }}
            viewBox="0 0 20 30"
            aria-hidden="true"
          >
            <path d="M10 0C2 8 1 20 10 30C19 20 18 8 10 0" fill="#d9572a" />
          </svg>
        ))}
      </div>

      <div className="intro-copy">
        <h1>
          Muhammed
          <br />
          Faruk Köçer
        </h1>
        <p>
          {isNewYearSeason
            ? `${greetingYear} sana ve sevdiklerine sağlık, huzur ve emeğinin karşılığını getirsin. Yeni yılın kutlu olsun, hoş geldin.`
            : "Otomasyon teknikeriyim, İzmir'de yaşıyorum. Çalışma masama hoş geldin."}
        </p>
        <div className="intro-actions">
          <button type="button" onClick={() => enter(false)} className="btn-cream">
            Sisteme geç
          </button>
          <button type="button" onClick={() => enter(true)} className="intro-quiet">
            Sessiz gir
          </button>
        </div>
      </div>

      <button type="button" className="intro-skip" onClick={() => enter(false)}>
        Atla
      </button>
    </motion.div>
  );
};

export default IntroFlower;
