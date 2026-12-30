import React from "react";
import { PROJECTS } from "../data/projects";
import { Board } from "../components/World";
import Iletisim from "./Iletisim";

const RESIM = {
  sera: <img src="/oda/tank.webp" alt="" width="1095" height="620" decoding="async" />,
  iot: <Board />,
  farukos: <img src="/oda/kare.webp" alt="" width="1425" height="900" loading="lazy" decoding="async" />,
};

const Projeler = ({ onScene, onVideo, ...iletisim }) => (
  <div className="sekme sk-projeler">
    <p className="sk-giris">Üzerinde çalıştığım üç proje. Sahnesini açınca nasıl çalıştığını kaydırarak izleyebilirsin.</p>
    <div className="pr-liste">
      {PROJECTS.map((p, i) => (
        <article key={p.id} className={`is-${p.id}`}>
          <div className="pr-resim" aria-hidden="true">{RESIM[p.id]}</div>
          <div className="pr-yazi">
            <div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              {p.parts.length > 0 && <p className="pr-parca">{p.parts.join(", ")}</p>}
              <p className="pr-durum">{p.status}</p>
            </div>
            <div className="pr-dugmeler">
              {p.video && <button type="button" className="sk-dugme" onClick={() => onVideo(p)}>Tanıtım videosunu izle</button>}
              <button type="button" className="sk-dugme is-cizgi" onClick={() => onScene(i)}>Sahnesini izle</button>
              {p.not && <a className="sk-dugme is-cizgi" href={p.not} target="_blank" rel="noopener">Nasıl programladım</a>}
            </div>
          </div>
        </article>
      ))}
    </div>
    <h4 className="sk-ara">Bir proje konuşmak istersen</h4>
    <Iletisim {...iletisim} />
  </div>
);

export default Projeler;
