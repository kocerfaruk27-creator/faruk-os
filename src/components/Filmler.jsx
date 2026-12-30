import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FILMLER } from "../data/filmler";
import Dokuma from "../sahne/Dokuma";

const KEY = "farukos-liked-movies";
const FILTERS = {
  Hepsi: () => true,
  Beğendiklerim: (m, liked) => !!liked[m.title],
  Nolan: (m) => m.tag.includes("Nolan"),
  "Bilim kurgu": (m) => m.tag.includes("Bilim Kurgu"),
  "Gizem ve gerilim": (m) => /Gizem|Gerilim|Korku/.test(m.tag),
};

const Kalp = ({ dolu }) => (
  <svg viewBox="0 0 24 24" fill={dolu ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M12 20S3.500 14.800 3.500 8.900A4.600 4.600 0 0 1 12 6.500a4.600 4.600 0 0 1 8.500 2.400C20.500 14.800 12 20 12 20Z" />
  </svg>
);

const bol = (title) => {
  const i = title.lastIndexOf(" (");
  return [title.slice(0, i), title.slice(i + 2, -1)];
};

const FilmDetay = ({ list, index, setIndex, liked, toggle, onClose }) => {
  const ref = useRef(null);
  const film = list[index];
  const [ad, yil] = bol(film.title);
  const git = (yon) => setIndex((index + yon + list.length) % list.length);
  const touch = useRef(null);

  useEffect(() => {
    const onceki = document.activeElement;
    ref.current?.focus();
    return () => onceki?.focus?.({ preventScroll: true });
  }, []);

  useEffect(() => {
    // Uygulamanın kendi kısayolları (Esc, oklar, boşluk) film açıkken karışmasın
    const onKey = (e) => {
      if (!["Escape", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      if (e.key === "Escape") onClose();
      else git(e.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });

  return createPortal(
    <div className="film-detay" role="dialog" aria-modal="true" aria-label={film.title} data-lenis-prevent onClick={(e) => { e.stopPropagation(); if (e.target === e.currentTarget) onClose(); }}>
      <div
        className="film-salon" ref={ref} tabIndex={-1}
        onTouchStart={(e) => { touch.current = [e.touches[0].clientX, e.touches[0].clientY]; }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current[0];
          const dy = e.changedTouches[0].clientY - touch.current[1];
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) git(dx < 0 ? 1 : -1);
        }}
      >
        <button type="button" className="film-geri" onClick={onClose}>Tüm filmler</button>
        <div className="film-perde" key={film.image}>
          <Dokuma src={film.image} metin={`${ad} ${film.yorum}`} />
        </div>
        <svg className="film-koltuk" viewBox="0 0 400 34" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${i * 32 - 6} 34V14Q${i * 32 - 6} 5 ${i * 32 + 3} 5H${i * 32 + 13}Q${i * 32 + 22} 5 ${i * 32 + 22} 14V34Z`} />)}
        </svg>
        <div className="film-yazi">
          <h3>{ad}</h3>
          <p className="film-kunye">{yil}, {film.tag.replace(" • ", ", ")}</p>
          <p className="film-yorum">{film.yorum}</p>
          {film.replik && <blockquote>“{film.replik}”</blockquote>}
        </div>
        <div className="film-alt">
          <button type="button" onClick={() => git(-1)}>Önceki</button>
          <button type="button" className={liked[film.title] ? "is-liked" : ""} aria-pressed={!!liked[film.title]} onClick={() => toggle(film.title)}>
            <Kalp dolu={liked[film.title]} /> {liked[film.title] ? "Beğendin" : "Beğen"}
          </button>
          <button type="button" onClick={() => git(1)}>Sonraki</button>
        </div>
      </div>
    </div>,
    document.body
  );
};

const Filmler = () => {
  const [liked, setLiked] = useState(() => {
    try {
      return JSON.parse(window.localStorage.getItem(KEY)) || {};
    } catch {
      return {};
    }
  });
  const [filter, setFilter] = useState("Hepsi");
  const [open, setOpen] = useState(null); // { list, index }

  const toggle = (title) => {
    const next = { ...liked, [title]: !liked[title] };
    setLiked(next);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  };

  const list = FILMLER.filter((m) => FILTERS[filter](m, liked));

  return (
    <div className="filmler">
      <div className="film-ust">
        <p>Bir filme dokun, neden sevdiğimi yazdım.</p>
        <p className="film-link">
          <a href="https://boxd.it/nouvT" target="_blank" rel="noreferrer">Letterboxd profilim</a>
          <a href="https://www.tiktok.com/@farukmovies" target="_blank" rel="noreferrer">TikTok film videolarım</a>
        </p>
      </div>
      <div className="film-filtre" role="group" aria-label="Filmleri süz">
        {Object.keys(FILTERS).map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      {list.length === 0 && <p className="film-bos">Henüz beğendiğin film yok. Bir filmi açıp Beğen'e dokunabilirsin.</p>}
      <div className="film-izgara">
        {list.map((m, i) => {
          const [ad, yil] = bol(m.title);
          return (
            <button key={m.title} type="button" className="film-kart" onClick={() => setOpen({ list, index: i })}>
              <img src={m.image} alt="" loading="lazy" decoding="async" />
              {liked[m.title] && <span className="film-kalp"><Kalp dolu /></span>}
              <b>{ad}</b>
              <small>{yil}</small>
            </button>
          );
        })}
      </div>
      {open && (
        <FilmDetay {...open} setIndex={(index) => setOpen({ ...open, index })} liked={liked} toggle={toggle} onClose={() => setOpen(null)} />
      )}
    </div>
  );
};

export default Filmler;
