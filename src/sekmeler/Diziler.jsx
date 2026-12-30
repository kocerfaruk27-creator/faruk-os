import React, { useState } from "react";
import { DIZILER } from "../data/diziler";

const Diziler = () => {
  const [i, setI] = useState(0);
  const d = DIZILER[i];
  const gec = (yon) => setI((i + yon + DIZILER.length) % DIZILER.length);

  return (
    <div className="sekme sk-dizi">
      <div className="tv-duzen">
      <div className="tv">
        <div className="tv-ekran">
          <img key={d.image} src={d.image} alt="" />
          <span className="tv-kanal">{i + 1}</span>
        </div>
        <div className="tv-panel">
          <button type="button" onClick={() => gec(-1)} aria-label="Önceki dizi"><svg viewBox="0 0 24 24"><path d="M15 5L8 12L15 19" /></svg></button>
          <span className="tv-hoparlor" />
          <button type="button" onClick={() => gec(1)} aria-label="Sonraki dizi"><svg viewBox="0 0 24 24"><path d="M9 5L16 12L9 19" /></svg></button>
        </div>
      </div>
      <div className="tv-yazi" aria-live="polite">
        <h3 className="sk-baslik">{d.title}</h3>
        <p className="sk-giris">{d.note}</p>
        {d.quote && <blockquote>“{d.quote}”</blockquote>}
      </div>
      </div>
      <h4 className="sk-ara">Kanallar</h4>
      <ol className="tv-kanallar">
        {DIZILER.map((x, k) => (
          <li key={x.title}>
            <button type="button" aria-current={k === i || undefined} onClick={(e) => { setI(k); e.currentTarget.closest(".sekme").scrollIntoView({ block: "start" }); }}>
              <span>{k + 1}</span>{x.title}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Diziler;
