import React, { useEffect, useRef } from "react";
import { harfler, resim } from "./gl";

// Fotoğrafı bir kereliğine harflerden örer, sonucu düz bir canvas'a bırakıp ekran kartını serbest bırakır
const or = async (cv, src, metin) => {
  const kutu = cv.parentElement;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(kutu.clientWidth * dpr);
  const h = Math.round(kutu.clientHeight * dpr);
  const cam = document.createElement("canvas");
  cam.width = w;
  cam.height = h;
  const gl = cam.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true });
  if (!gl || !w || !h) return false;
  try {
    // Kutuya "cover" gibi otursun diye önce kırpıyoruz
    const im = new Image();
    im.src = src;
    await im.decode();
    const k = Math.max(w / im.naturalWidth, h / im.naturalHeight);
    const kes = document.createElement("canvas");
    kes.width = w;
    kes.height = h;
    kes.getContext("2d").drawImage(im, (w - im.naturalWidth * k) / 2, (h - im.naturalHeight * k) / 2, im.naturalWidth * k, im.naturalHeight * k);
    const yaz = harfler(gl, metin);
    const doku = await resim(gl, kes);
    const hw = Math.max(4, Math.round((kutu.clientWidth < 420 ? 4.4 : 5.4) * dpr));
    yaz(doku, cam, hw, Math.round(hw * 1.6), 0.34, 1.15);
    cv.width = w;
    cv.height = h;
    cv.getContext("2d").drawImage(cam, 0, 0);
    return true;
  } catch {
    return false;
  } finally {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
};

// Önce harflerden örülü görünür, ekrana gelince gerçek fotoğrafa açılır. `metin` örgünün yazısıdır.
const Dokuma = ({ src, alt = "", metin, className = "", ...img }) => {
  const kok = useRef(null);
  const cvRef = useRef(null);
  useEffect(() => {
    const el = kok.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let bitti = false;
    let saat = 0;
    let orulu = null;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        orulu ||= or(cvRef.current, src, metin);
        if (e.intersectionRatio < 0.55) return;
        io.disconnect();
        orulu.then((oldu) => {
          if (bitti || !oldu) return;
          el.classList.add("is-orgu");
          saat = setTimeout(() => el.classList.add("is-acildi"), 650);
        });
      },
      { threshold: [0, 0.55], rootMargin: "20% 0px" }
    );
    io.observe(el);
    return () => {
      bitti = true;
      clearTimeout(saat);
      io.disconnect();
      el.classList.remove("is-orgu", "is-acildi");
    };
  }, [src, metin]);
  return (
    <div ref={kok} className={`dokuma ${className}`}>
      <img src={src} alt={alt} decoding="async" {...img} />
      <canvas ref={cvRef} aria-hidden="true" />
    </div>
  );
};

export default Dokuma;
