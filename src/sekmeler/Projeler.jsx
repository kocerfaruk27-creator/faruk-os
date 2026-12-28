import React from "react";
import { PROJECTS } from "../data/projects";
import { Greenhouse, Board } from "../components/World";
import Iletisim from "./Iletisim";

const RESIM = {
  sera: <div className="pr-sera"><Greenhouse ecText="2,4" phText="5,8" /></div>,
  iot: <Board />,
  farukos: <div className="pr-os"><b>Faruk OS</b><i /><i /><i /><i /><i /></div>,
};

const Projeler = ({ onScene, onVideo, ...iletisim }) => (
  <div className="sekme sk-projeler">
    <p className="sk-giris">Üzerinde çalıştığım üç proje. Sahnesini açınca nasıl çalıştığını kaydırarak izleyebilirsin.</p>
    {PROJECTS.map((p, i) => (
      <article key={p.id}>
        <div className={`pr-resim is-${p.id}`} aria-hidden="true">{RESIM[p.id]}</div>
        <div className="pr-yazi">
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
          {p.parts.length > 0 && <p className="pr-parca">{p.parts.join(", ")}</p>}
          <p className="pr-durum">{p.status}</p>
          <div className="pr-dugmeler">
            {p.video && <button type="button" className="sk-dugme" onClick={() => onVideo(p)}>Tanıtım videosunu izle</button>}
            <button type="button" className={`sk-dugme ${p.video ? "is-cizgi" : ""}`} onClick={() => onScene(i)}>Sahnesini izle</button>
          </div>
        </div>
      </article>
    ))}
    <h4 className="sk-ara">Bir proje konuşmak istersen</h4>
    <Iletisim {...iletisim} />
  </div>
);

export default Projeler;
