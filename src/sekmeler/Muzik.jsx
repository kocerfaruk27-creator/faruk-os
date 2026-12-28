import React, { useState } from "react";
import { MUZIK } from "../data/muzik";
import { RecordConsole } from "../components/Turntable";

const kucuk = (s) => s.toLocaleLowerCase("tr-TR");

const Muzik = ({ tracks, current, playing, onSelect, ...player }) => {
  const [tur, setTur] = useState("Tümü");
  const [ara, setAra] = useState("");
  const [acik, setAcik] = useState(null);
  const [hepsi, setHepsi] = useState(false);

  const q = kucuk(ara.trim());
  const liste = MUZIK.filter(
    (m) => (tur === "Tümü" || m.category === tur) && (!q || [m.artist, m.genre, ...m.songs].some((s) => kucuk(s).includes(q)))
  );

  return (
    <div className="sekme sk-muzik">
      <RecordConsole track={current} playing={playing} countText={`arşivde ${tracks.length} parça`} {...player} />

      <h3 className="sk-ara">Plak kutusu</h3>
      <ul className="mz-parcalar">
        {(hepsi ? tracks : tracks.slice(0, 8)).map((t) => (
          <li key={t.id}>
            <button type="button" aria-current={t.id === current.id || undefined} onClick={() => onSelect(t)}>
              <b>{t.title}</b><span>{t.id === current.id && playing ? "çalıyor" : t.artist}</span>
            </button>
          </li>
        ))}
      </ul>
      {tracks.length > 8 && (
        <button type="button" className="sk-link" onClick={() => setHepsi(!hepsi)}>{hepsi ? "Listeyi kısalt" : `${tracks.length} parçanın hepsini göster`}</button>
      )}

      <h3 className="sk-ara">Raftakiler</h3>
      <div className="mz-arac">
        <div className="sk-secim" role="group" aria-label="Sanatçıları süz">
          {["Tümü", "Yerli", "Yabancı"].map((t) => <button key={t} type="button" aria-pressed={tur === t} onClick={() => setTur(t)}>{t}</button>)}
        </div>
        <input type="search" value={ara} onChange={(e) => setAra(e.target.value)} placeholder="Sanatçı veya şarkı ara" aria-label="Sanatçı veya şarkı ara" />
      </div>
      {liste.length === 0 && <p>Rafta böyle bir plak yok.</p>}
      <div className="mz-raf">
        {liste.map((m) => {
          const secili = acik === m.artist;
          const calinan = tracks.filter((t) => kucuk(t.artist) === kucuk(m.artist));
          return (
            <React.Fragment key={m.artist}>
              <button type="button" className={`mz-kapak ${secili ? "is-acik" : ""}`} aria-expanded={secili} onClick={() => setAcik(secili ? null : m.artist)}>
                <span className="mz-kilif">
                  <i />
                  <img src={m.image} alt="" loading="lazy" decoding="async" />
                </span>
                <b>{m.artist}</b>
              </button>
              {secili && (
                <div className="mz-detay">
                  <h4>{m.artist}</h4>
                  <p className="mz-tur">{m.genre}</p>
                  <p>{m.vibe}</p>
                  <p className="mz-one">Sevdiklerim: {m.songs.join(", ")}</p>
                  {calinan.length > 0 && (
                    <div className="sk-iletisim">
                      {calinan.map((t) => <button key={t.id} type="button" className="sk-dugme" onClick={() => onSelect(t)}>{t.title} çal</button>)}
                    </div>
                  )}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default Muzik;
