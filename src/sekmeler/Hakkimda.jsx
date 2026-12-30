import React from "react";
import { STOPS } from "../components/World";
import Dokuma from "../sahne/Dokuma";

const METIN = {
  agri: "Memleketim. Aslen buralıyım.",
  istanbul: "Üniversite yıllarım. İstanbul Üniversitesi-Cerrahpaşa'da Kontrol ve Otomasyon Teknolojisi okudum.",
  izmir: "İş için geldim, şimdi burada yaşıyorum. Otomasyon teknikeri olarak çalışıyorum.",
};

const Hakkimda = ({ onOpen }) => (
  <div className="sekme sk-hakkimda">
    <h3 className="sk-baslik">Merhaba, ben Faruk.</h3>
    <p className="sk-giris">
      21 yaşındayım, otomasyon teknikeriyim. Gündüzleri PLC ve SCADA ile uğraşıyorum. İş bitince müzik, film, dizi ve spor var, bir de Galatasaray maçları.
    </p>

    <ol className="hk-yol">
      {STOPS.map(({ id, name, alt }) => (
        <li key={id}>
          <Dokuma className="hk-resim" src={`/yol/${id}-m.webp`} alt={alt} metin={`${name} ${METIN[id]}`} width="1500" height="1000" />
          <div>
            <h4>{name}</h4>
            <p>{METIN[id]}</p>
          </div>
        </li>
      ))}
    </ol>

    <div className="hk-iki">
      <div>
        <h4>Galatasaray</h4>
        <p>Çocukluktan beri Galatasaraylıyım. Maç günleri benim için ayrı bir keyif.</p>
      </div>
      <div>
        <h4>Hedefim</h4>
        <p>Sahada öğrendiklerimi yazılımla birleştirip kendi otomasyon sistemlerimi kurmak.</p>
      </div>
    </div>

    <p className="sk-giris">Bu siteyi öğrendiklerimi denemek ve sevdiğim şeyleri tek yerde toplamak için yaptım.</p>
    <div className="sk-iletisim">
      <button type="button" className="sk-dugme" onClick={() => onOpen("kariyer")}>Kariyerime bak</button>
      <button type="button" className="sk-dugme is-cizgi" onClick={() => onOpen("mesaj")}>Bana not bırak</button>
    </div>
  </div>
);

export default Hakkimda;
