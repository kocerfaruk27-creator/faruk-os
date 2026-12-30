import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Turntable from "../components/Turntable";
import { calistir, program, hedef, resim, bagla, harfler } from "./gl";
import KAYNAK from "./plak.glsl";
import { MUZIK } from "../data/muzik";
import { DIZILER } from "../data/diziler";
import { FILMLER } from "../data/filmler";

// Sahne, sitedeki şarkı, film ve dizi adlarından örülür
const METIN = [
  ...MUZIK.map((m) => m.artist || m.name || m.title || ""),
  ...FILMLER.map((f) => f.title.replace(/ \(.*/, "")),
  ...DIZILER.map((d) => d.title || d.name || ""),
  "Ağrı", "İstanbul", "İzmir",
].filter(Boolean).join(" ");

const RENKLER = [
  ["#e2571f", "#f4d9a4"], ["#d8a43a", "#4a1d10"], ["#1f7a72", "#f1e2bf"],
  ["#e7c98a", "#8c2a18"], ["#3f63b0", "#f0d9a0"], ["#b03060", "#f3d9b4"],
];
const renk = (id) => {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return RENKLER[h % RENKLER.length].map((x) => [1, 3, 5].map((i) => (parseInt(x.slice(i, i + 2), 16) / 255) ** 2));
};
const yumusa = (x) => x * x * (3 - 2 * x);

// Ortası açılan plak. İçinde dönen bir oda, odanın üç penceresinde üç şehir var.
const PlakOda = ({ track, playing, onToggle, getProgress, etkin }) => {
  const cvRef = useRef(null);
  const motor = useRef(null);
  const durum = useRef({ don: 0.55, hiz: 0, ac: 0, cal: 0, igne: 0, surukle: null, deneme: 0 });
  const canli = useRef({});
  const [yok, setYok] = useState(false);
  const [tur, setTur] = useState(0);
  const [hazir, setHazir] = useState(false);

  useEffect(() => {
    canli.current = { playing, getProgress, etkin, renk: renk(track.id) };
    motor.current?.durt();
  });

  // Derleme arka planda, çiçek çizilirken yapılır; siteye girilince sahne hazır olsun
  useEffect(() => {
    if (etkin) setHazir(true);
    const t = setTimeout(() => setHazir(true), 700);
    return () => clearTimeout(t);
  }, [etkin]);

  useEffect(() => {
    if (!hazir || yok) return;
    const cv = cvRef.current;
    const d = durum.current;
    const fare = { x: 0, y: 0 };
    const fx = gsap.quickTo(fare, "x", { duration: 0.9, ease: "power3" });
    const fy = gsap.quickTo(fare, "y", { duration: 0.9, ease: "power3" });
    const oynat = (e) => {
      if (e.pointerType === "touch") return;
      fx((e.clientX / window.innerWidth) * 2 - 1);
      fy((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", oynat, { passive: true });

    motor.current = calistir(cv, {
      etkin: () => canli.current.etkin,
      basladi: () => {
        window.__plakHazir = true;
        window.dispatchEvent(new Event("plak-hazir"));
      },
      hata: (n) => (n === "kayip" && d.deneme++ < 2 ? setTimeout(() => setTur((v) => v + 1), 400) : setYok(true)),
      kurulum: async (gl) => {
        const sahne = program(gl, KAYNAK);
        const yaz = harfler(gl, METIN);
        const [duvar, lale] = await Promise.all([resim(gl, "/oda/duvar.webp"), resim(gl, "/oda/lale.webp")]);
        let h;
        return (g, dt, t, b) => {
          const c = canli.current;
          const dar = b.w / b.h < 0.9;
          const hw = Math.max(4, Math.round((b.dar ? 3.7 : 4.6) * b.dpr));
          const hh = Math.round(hw * 1.6);
          const w = Math.max(200, Math.round((b.w / b.dpr) * (b.dar ? 1.15 : 0.55) * b.kalite));
          const y = Math.round((w * b.h) / b.w);
          if (!h || h.w !== w || h.h !== y) {
            h?.sil();
            h = hedef(g, w, y);
          }
          // Motor: plak ağır ağır hızlanır ve durur
          d.ac = b.azalt ? 1 : Math.min(1, d.ac + dt / 3.6);
          d.cal += ((c.playing ? 1 : 0) - d.cal) * Math.min(1, dt * 1.6);
          if (!d.surukle) {
            d.hiz += (d.cal * 0.34 + 0.035 - d.hiz) * Math.min(1, dt * 1.8);
            if (!b.azalt) d.don += d.hiz * dt;
          }
          const ig = c.playing ? 0.42 + 0.1 * (c.getProgress?.() || 0) : 0.1;
          d.igne += (ig - d.igne) * Math.min(1, dt * 2.4);
          const ac = yumusa(Math.min(1, Math.max(0, (d.ac - 0.16) / 0.5)));

          g.bindFramebuffer(g.FRAMEBUFFER, h.fbo);
          g.viewport(0, 0, h.w, h.h);
          sahne.kullan();
          const u = (n) => sahne.u(n);
          bagla(g, 0, duvar, u("uDuvar"));
          bagla(g, 1, lale, u("uLale"));
          g.uniform1i(u("uSifir"), 0);
          g.uniform2f(u("uR"), h.w, h.h);
          g.uniform2f(u("uKay"), dar ? 0 : Math.min(0.6, (b.w / b.h) * 0.36), dar ? -0.02 : -0.17);
          g.uniform2f(u("uFare"), fare.x, fare.y);
          g.uniform1f(u("uT"), b.azalt ? 1 : t);
          g.uniform1f(u("uAc"), ac);
          g.uniform1f(u("uRot"), d.don);
          g.uniform1f(u("uCal"), d.cal);
          g.uniform1f(u("uUzak"), dar ? 7.5 : 7.1);
          g.uniform1f(u("uAci"), dar ? 0.8 : 0.72);
          g.uniform1fv(u("uK[0]"), [0, 1, 2, 3, 4].map((i) => yumusa(Math.min(1, Math.max(0, (d.ac - 0.6 - i * 0.055) / 0.18)))));
          g.uniform3f(u("uIgne"), 1.52 - 1.42 * Math.sin(d.igne), 0.16 - 0.075 * d.cal, -0.62 + 1.42 * Math.cos(d.igne));
          g.uniform3f(u("uLamba"), dar ? 1.0 : 1.62, 0.44, dar ? -1.85 : -1.5);
          g.uniform3f(u("uSaksi"), dar ? -0.9 : -1.6, 0, dar ? -1.5 : -0.95);
          g.uniform3fv(u("uE1"), c.renk[0]);
          g.uniform3fv(u("uE2"), c.renk[1]);
          g.drawArrays(g.TRIANGLES, 0, 3);
          yaz(h.doku, cv, hw, hh, 0.72, 0.85);
        };
      },
    });
    return () => {
      window.removeEventListener("pointermove", oynat);
      motor.current?.sil();
      motor.current = null;
    };
  }, [hazir, yok, tur]);

  const bas = (e) => {
    durum.current.surukle = { x: e.clientX, son: e.clientX, an: performance.now(), yol: 0 };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const cek = (e) => {
    const d = durum.current;
    const s = d.surukle;
    if (!s) return;
    const dx = e.clientX - s.son;
    const an = performance.now();
    s.yol += Math.abs(dx);
    d.don -= dx * 0.006;
    d.hiz = Math.max(-3, Math.min(3, (-dx * 6) / Math.max(8, an - s.an)));
    s.son = e.clientX;
    s.an = an;
  };
  const birak = () => {
    const s = durum.current.surukle;
    durum.current.suruklendi = !!s && s.yol > 8;
    durum.current.surukle = null;
  };

  if (yok) return <div className="oda-yedek"><Turntable track={track} playing={playing} onToggle={onToggle} getProgress={getProgress} /></div>;
  return (
    <>
      <picture className="oda-kare" aria-hidden="true">
        <source media="(max-width: 760px)" srcSet="/oda/kare-tel.webp" />
        <img src="/oda/kare.webp" alt="" />
      </picture>
      <canvas key={tur} ref={cvRef} className="oda-tuval" aria-hidden="true" />
      <button
        type="button"
        className="oda-plak"
        aria-label={playing ? "Plağı durdur" : "Plağı çal"}
        onPointerDown={bas}
        onPointerMove={cek}
        onPointerUp={birak}
        onPointerCancel={birak}
        onClick={() => {
          if (!durum.current.suruklendi) onToggle();
          durum.current.suruklendi = false;
        }}
      />
    </>
  );
};

export default PlakOda;
