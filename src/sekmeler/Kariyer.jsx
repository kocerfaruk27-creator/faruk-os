import React from "react";
import Iletisim from "./Iletisim";

// Ray üstünde PLC, giriş/çıkış modülleri ve motor sürücüsü
const Pano = () => (
  <svg className="kr-pano" viewBox="0 0 640 190" fill="none" aria-hidden="true">
    <path d="M0 78H640M0 112H640" stroke="#8d8478" strokeWidth="3" />
    <rect y="82" width="640" height="26" fill="#6f675c" />
    {Array.from({ length: 20 }, (_, i) => <rect key={i} x={10 + i * 33} y="91" width="17" height="8" rx="4" fill="#24150d" />)}
    <rect x="22" y="22" width="74" height="146" rx="5" fill="#cfc8ba" />
    <text x="59" y="58" textAnchor="middle" fontSize="17" fontWeight="700" fill="#3b332a">24 V</text>
    <circle className="led is-sabit" cx="59" cy="82" r="5" />
    <rect x="102" y="22" width="150" height="146" rx="5" fill="#dcd6ca" />
    <rect x="102" y="22" width="150" height="34" rx="5" fill="#3f7f86" />
    <text x="114" y="45" fontSize="17" fontWeight="700" fill="#fff">CPU 1200</text>
    <path d="M114 74H240M114 150H240" stroke="#a49c8d" strokeWidth="9" strokeDasharray="7 5" />
    <circle className="led is-sabit" cx="122" cy="102" r="5" />
    <text x="134" y="107" fontSize="14" fontWeight="600" fill="#3b332a">RUN</text>
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} className="led" style={{ animationDelay: `${-i * 0.7}s` }} cx={122 + i * 17} cy="126" r="4.500" />)}
    {[["DI", 258], ["DQ", 330], ["AI", 402]].map(([ad, x], k) => (
      <g key={ad}>
        <rect x={x} y="22" width="66" height="146" rx="5" fill="#dcd6ca" />
        <text x={x + 33} y="48" textAnchor="middle" fontSize="17" fontWeight="700" fill="#3b332a">{ad}</text>
        {[0, 1, 2, 3].map((r) => [0, 1].map((c) => (
          <circle key={`${r}${c}`} className="led" style={{ animationDelay: `${-(r * 1.3 + c * 0.8 + k * 1.9)}s` }} cx={x + 22 + c * 22} cy={70 + r * 18} r="4.500" />
        )))}
        <path d={`M${x + 8} 152H${x + 58}`} stroke="#a49c8d" strokeWidth="9" strokeDasharray="7 5" />
      </g>
    ))}
    <rect x="488" y="10" width="126" height="170" rx="7" fill="#4a4d50" />
    <rect x="502" y="26" width="98" height="44" rx="4" fill="#1b1108" />
    <text x="551" y="56" textAnchor="middle" fontSize="25" fontWeight="700" fill="#ff9b52">50,0</text>
    <text x="551" y="92" textAnchor="middle" fontSize="15" fontWeight="600" fill="#dcd6ca">Hz</text>
    <path d="M504 112H598M504 126H598M504 140H598M504 154H598" stroke="#2c2f31" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

const GECMIS = [
  { zaman: "2026, devam ediyor", ad: "Otomasyon Teknikeri", yer: "Vegevital Tarım A.Ş., İzmir", metin: "İklimlendirme ve sulama otomasyonu, SCADA kontrol sistemleri, CO₂ üniteleri ve saha sensörlerinin takibi." },
  { zaman: "Ağustos 2026, staj", ad: "Endüstriyel Otomasyon Stajyeri", yer: "Yılmaz Redüktör", metin: "AC motor sürücüleri, güç elektroniği testleri, Modbus RTU haberleşme ve PLC/HMI pano entegrasyonu." },
  { zaman: "Önlisans", ad: "Kontrol ve Otomasyon Teknolojisi", yer: "İstanbul Üniversitesi-Cerrahpaşa", metin: "" },
];

const YETKINLIK = [
  ["Kontrol", ["Siemens TIA Portal", "S7-1200 ve S7-300", "SCADA ve HMI", "İklim kontrolü"]],
  ["Sürücü ve güç", ["AC motor sürücüleri (VFD)", "Güç elektroniği", "Pano kablolama"]],
  ["Haberleşme ve saha", ["Modbus RTU", "Saha sensör ağları"]],
  ["Yazılım ve çizim", ["Python", "Gömülü sistemler", "AutoCAD"]],
];

const Kariyer = (iletisim) => (
  <div className="sekme sk-kariyer">
    <Pano />
    <div className="kr-duzen">
    <div className="kr-ozet">
    <h3 className="sk-baslik">Otomasyon Teknikeri</h3>
    <p className="sk-giris">
      PLC, SCADA ve motor sürücüleriyle çalışıyorum. Sahadaki sensörden operatörün baktığı ekrana kadar sistemin bütünüyle ilgileniyorum.
    </p>
    <Iletisim {...iletisim} linkedin />
    </div>
    <div>

    <h4 className="sk-ara">Deneyim ve eğitim</h4>
    <ol className="kr-gecmis">
      {GECMIS.map((g) => (
        <li key={g.ad}>
          <span>{g.zaman}</span>
          <div>
            <h5>{g.ad}</h5>
            <p className="kr-yer">{g.yer}</p>
            {g.metin && <p>{g.metin}</p>}
          </div>
        </li>
      ))}
    </ol>

    <h4 className="sk-ara">Teknik bilgi</h4>
    <dl className="kr-yetkinlik">
      {YETKINLIK.map(([ad, liste]) => (
        <div key={ad}>
          <dt>{ad}</dt>
          {liste.map((y) => <dd key={y}>{y}</dd>)}
        </div>
      ))}
    </dl>
    <p className="sk-giris">
      Şu an tarım teknolojileri tarafındayım ama kullandığım PLC, sürücü ve haberleşme bilgisi üretim hattında, makinede ya da proseste de aynı.
    </p>
    </div>
    </div>
  </div>
);

export default Kariyer;
