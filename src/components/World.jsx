import React, { memo, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "../data/projects";
import { Vinyl } from "./Turntable";
import TersLale from "./TersLale";
import SeraDikey from "./SeraDikey";
import usePhone from "./usePhone";

gsap.registerPlugin(ScrollTrigger);

const [SERA, IOT, OS] = PROJECTS;

const SceneCopy = ({ project, onOpen, note }) => (
  <div className="scene-copy">
    <h2>{project.title}</h2>
    <p>{project.desc}</p>
    {project.parts.length > 0 && <p className="scene-parts">{project.parts.join(", ")}</p>}
    <div className="scene-foot">
      <span>{project.status}</span>
      <button type="button" onClick={() => onOpen("projelerim")}>
        Projeyi aç
      </button>
    </div>
    {note && <small>{note}</small>}
  </div>
);

/* ---------- Sera ---------- */
const PLANTS = Array.from({ length: 13 }, (_, i) => 1235 + i * 98);

const Plant = ({ x, i }) => (
  <g transform={`translate(${x} 520)`}>
    <path d="M-26 0H26L20 30H-20Z" fill="#7a4326" />
    <g className="plant">
      <path d={`M0 0C${i % 2 ? 6 : -6}-60 ${i % 2 ? -7 : 7}-120 0-${190 + (i % 3) * 16}`} stroke="#5f8a45" strokeWidth="5" fill="none" />
      {[-34, -72, -110, -148, -180].map((y, k) => (
        <g key={y} transform={`translate(0 ${y}) scale(${1 - k * 0.1})`}>
          <path d="M0 0C18-24 42-22 56-6C40 8 16 10 0 0Z" fill={k % 2 ? "#4f7d3c" : "#6d9b4c"} />
          <path d="M0-8C-18-32-42-30-56-14C-40 0-16 2 0-8Z" fill={k % 2 ? "#6d9b4c" : "#4f7d3c"} />
        </g>
      ))}
      {[[-13, -52], [12, -90], [-10, -128]].map(([cx, cy]) => (
        <circle key={cy} className="fruit" cx={cx} cy={cy} r="10" fill="#d2452a" />
      ))}
    </g>
  </g>
);

const Tank = ({ x, name, color }) => (
  <g transform={`translate(${x} 250)`}>
    <rect width="112" height="210" rx="14" fill="#e7dfc8" fillOpacity=".1" stroke="#cfc7ae" strokeWidth="2.5" />
    <rect className="tank-fill" x="7" y="26" width="98" height="177" rx="8" fill={color} />
    <text x="56" y="125" textAnchor="middle" fontSize="28" fontWeight="700" fill="#fbf3dc">{name}</text>
    <path d="M56 210V300" stroke="#cfc7ae" strokeWidth="9" />
    <circle className="valve" cx="56" cy="245" r="13" fill="#233b33" stroke="#cfc7ae" strokeWidth="2.5" />
    <path d="M47 245H65" stroke="#cfc7ae" strokeWidth="2.5" />
  </g>
);

const PIPE = "M136 550H690M910 550H1010M1078 550H2520";

export const Greenhouse = ({ ecText = "0,0", phText = "7,5" }) => (
  <svg viewBox="0 0 2600 640" fill="none" aria-hidden="true">
    <rect y="550" width="2600" height="90" fill="#0a1812" />

    {/* sera iskeleti */}
    {[1170, 1610, 2050].map((x) => (
      <g key={x}>
        <path d={`M${x} 550V210Q${x + 220} 20 ${x + 440} 210V550Z`} fill="#dfeadb" fillOpacity=".055" />
        <path d={`M${x} 550V210Q${x + 220} 20 ${x + 440} 210V550`} stroke="#cfd9c8" strokeWidth="4" />
        <path d={`M${x} 210H${x + 440}M${x + 110} 210V139M${x + 220} 210V115M${x + 330} 210V139`} stroke="#cfd9c8" strokeWidth="1.8" opacity=".55" />
        <path d={`M${x + 220} 210V252`} stroke="#cfd9c8" strokeWidth="2" />
        <rect x={x + 204} y="252" width="32" height="42" rx="6" fill="#e7dfc8" />
        <circle className="sensor-led" cx={x + 220} cy="266" r="5" fill="#e8792f" />
        <path d={`M${x + 211} 279H${x + 229}M${x + 211} 285H${x + 229}`} stroke="#7d765f" strokeWidth="2" />
      </g>
    ))}

    <Tank x={80} name="A" color="#a8582c" />
    <Tank x={236} name="B" color="#c18a34" />
    <Tank x={392} name="Asit" color="#8c3a34" />

    {/* karışım tankı */}
    <rect x="690" y="330" width="220" height="220" rx="16" fill="#e7dfc8" fillOpacity=".08" stroke="#cfc7ae" strokeWidth="3" />
    <rect className="mix-fill" x="698" y="372" width="204" height="170" rx="10" fill="#3f8f8c" />
    <path d="M800 296V486" stroke="#cfc7ae" strokeWidth="5" />
    <path className="mixer" d="M766 488Q783 476 800 488Q817 500 834 488" stroke="#cfc7ae" strokeWidth="7" strokeLinecap="round" />
    <path d="M738 236V440M868 236V440" stroke="#16100a" strokeWidth="4" />
    <rect x="732" y="420" width="12" height="34" rx="4" fill="#f0e6c8" />
    <rect x="862" y="420" width="12" height="34" rx="4" fill="#f0e6c8" />

    {/* pano */}
    <rect x="690" y="70" width="230" height="168" rx="10" fill="#d9d2bd" />
    <rect x="706" y="86" width="136" height="96" rx="5" fill="#12251f" />
    <text x="718" y="118" fontSize="22" fontWeight="600" fill="#a9d8b8">EC</text>
    <text className="ec-value" x="830" y="118" textAnchor="end" fontSize="24" fontWeight="700" fill="#f4ecd2">{ecText}</text>
    <text x="718" y="162" fontSize="22" fontWeight="600" fill="#a9d8b8">pH</text>
    <text className="ph-value" x="830" y="162" textAnchor="end" fontSize="24" fontWeight="700" fill="#f4ecd2">{phText}</text>
    {[104, 134, 164].map((y) => (
      <circle key={y} className="panel-led" cx="880" cy={y} r="9" fill="#3f8a4c" />
    ))}
    <path d="M706 206H904M706 220H904" stroke="#a69d84" strokeWidth="3" />

    {/* pompa ve boru */}
    <path d={PIPE} stroke="#26443b" strokeWidth="18" />
    <path className="water" pathLength="1000" d="M136 550H2520" stroke="#6cc0bd" strokeWidth="8" />
    <circle cx="1044" cy="550" r="42" fill="#b8451f" />
    <circle cx="1044" cy="550" r="28" fill="#2a120a" />
    <path className="impeller" d="M1044 526V574M1020 550H1068" stroke="#f0e6c8" strokeWidth="7" strokeLinecap="round" />

    {PLANTS.map((x, i) => (
      <Plant key={x} x={x} i={i} />
    ))}
  </svg>
);

/* ---------- ESP32 ---------- */
const NODES = [
  { x: 130, y: 120, name: "Sıcaklık", d: "M320 290H230V120H190" },
  { x: 110, y: 370, name: "Nem", d: "M320 370H170" },
  { x: 150, y: 620, name: "Toprak", d: "M320 450H250V620H210" },
  { x: 770, y: 120, name: "Işık", d: "M580 290H670V120H710" },
  { x: 790, y: 370, name: "CO₂", d: "M580 370H730" },
];
const PINS = Array.from({ length: 12 }, (_, i) => 258 + i * 21);

export const Board = () => (
  <svg viewBox="0 0 900 740" fill="none" aria-hidden="true">
    <g className="iot-camera">
      {NODES.map((n) => (
        <g key={n.name}>
          <path d={n.d} stroke="#2c5563" strokeWidth="5" />
          <path className="trace" pathLength="1000" d={n.d} stroke="#e0a13c" strokeWidth="5" />
          <circle className="packet" r="8" fill="#fff0c9" />
          <g className="node" style={{ transformOrigin: `${n.x}px ${n.y}px` }}>
            <circle cx={n.x} cy={n.y} r="60" fill="#e9dcb8" />
            <circle cx={n.x} cy={n.y} r="52" stroke="#b79c5e" strokeWidth="1.5" />
            <text x={n.x} y={n.y + 7} textAnchor="middle" fontSize="21" fontWeight="700" fill="#2a2013">{n.name}</text>
          </g>
        </g>
      ))}

      {/* izleme ekranı */}
      <path d="M580 450H640V540" stroke="#2c5563" strokeWidth="5" />
      <path className="trace" pathLength="1000" d="M580 450H640V540" stroke="#e0a13c" strokeWidth="5" />
      <g className="node" style={{ transformOrigin: "700px 620px" }}>
        <rect x="560" y="540" width="290" height="170" rx="12" fill="#0a161c" stroke="#e9dcb8" strokeWidth="4" />
        <path d="M584 590H826M584 630H826M584 670H826" stroke="#24414c" strokeWidth="1.5" />
        <path className="chart" pathLength="1000" d="M584 664C610 660 622 610 648 616S690 668 716 640S756 580 782 590S812 616 826 602" stroke="#7fc9a8" strokeWidth="5" />
      </g>

      {/* kart */}
      <rect x="320" y="222" width="260" height="300" rx="14" fill="#111d22" stroke="#40606b" strokeWidth="2" />
      {PINS.map((y) => (
        <g key={y} fill="#d2a144">
          <rect x="328" y={y} width="14" height="9" rx="2" />
          <rect x="558" y={y} width="14" height="9" rx="2" />
        </g>
      ))}
      <path d="M372 262V240H392V262H412V240H432V262H452V240H472V262H492V240H526V262" stroke="#d2a144" strokeWidth="4" />
      <rect x="366" y="272" width="168" height="132" rx="6" fill="#b9bcb8" />
      <rect x="366" y="272" width="168" height="132" rx="6" stroke="#f2f3ee" strokeWidth="1.5" />
      <text x="450" y="350" textAnchor="middle" fontSize="36" fontWeight="700" fill="#3a3f3f">ESP32</text>
      <rect x="376" y="426" width="34" height="34" rx="3" fill="#050a0c" />
      <rect x="428" y="430" width="22" height="12" rx="2" fill="#a38a57" />
      <rect x="428" y="450" width="22" height="12" rx="2" fill="#a38a57" />
      <circle className="board-led" cx="500" cy="442" r="7" fill="#e8552f" />
      <rect x="418" y="494" width="64" height="40" rx="5" fill="#c9ccc6" />
    </g>
  </svg>
);

/* ---------- Yolculuk ---------- */
const Agri = () => (
  <svg viewBox="0 0 1600 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d="M0 620V430L170 370L330 410L560 250L690 120L745 88L800 104L880 190L1010 300L1090 250L1150 226L1220 268L1400 390L1600 350V620Z" fill="#33485a" />
    <path d="M560 250L690 120L745 88L800 104L880 190L846 206L812 184L786 222L748 178L716 226L676 196L640 244L604 236Z" fill="#eee6d6" />
    <path d="M1090 250L1150 226L1220 268L1180 272L1152 252L1124 270Z" fill="#eee6d6" />
    <path d="M0 620V500C220 440 420 500 640 470S1100 430 1600 510V620Z" fill="#1c2b35" />
    <path d="M0 620V570C400 530 900 590 1600 556V620Z" fill="#111b22" />
  </svg>
);
const Istanbul = () => (
  <svg viewBox="0 0 1600 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d="M0 620V480C300 440 500 470 800 460S1300 430 1600 470V620Z" fill="#5b4a5c" />
    <g fill="#2d2433">
      <path d="M560 500V420H600V390C600 330 650 300 700 292V276H704V292C754 300 804 330 804 390V420H844V500Z" />
      <path d="M536 500V250L542 214L548 250V500ZM856 500V250L862 214L868 250V500ZM500 500V310L505 280L510 310V500ZM892 500V310L897 280L902 310V500Z" />
      <path d="M960 500V440H1010V410H1050V452H1100V424H1150V500ZM330 500V446H380V420H430V462H480V500ZM0 500V450H60V430H120V470H190V440H250V500Z" />
    </g>
    <g stroke="#2d2433" fill="none">
      <path d="M1180 500V280M1210 500V280M1500 500V280M1530 500V280" strokeWidth="9" />
      <path d="M1195 286Q1355 520 1515 286M1040 500L1195 286M1515 286L1600 410" strokeWidth="4" />
      <path d="M1040 484H1600" strokeWidth="9" />
    </g>
    <path d="M0 620V500H1600V620Z" fill="#1d1724" />
    <path d="M90 540H380M520 566H900M1000 536H1300M1240 584H1540M60 596H300" stroke="#8a6a70" strokeWidth="3" opacity=".6" />
  </svg>
);
const Izmir = () => (
  <svg viewBox="0 0 1600 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <circle cx="1040" cy="400" r="104" fill="#ffd98e" />
    <path d="M0 620V420C200 360 380 400 560 430S1000 410 1200 380S1480 400 1600 380V620Z" fill="#8e3f2a" />
    <path d="M0 470H1600V620H0Z" fill="#a8502b" />
    <path d="M940 492H1140M900 516H1180M960 542H1120M990 566H1090" stroke="#ffd98e" strokeWidth="5" strokeLinecap="round" />
    <path d="M0 620V560H1600V620Z" fill="#2a120d" />
    <g fill="#2a120d">
      <path d="M740 562V530H752V470H758V400H766V340H772V322Q774 300 800 288Q826 300 828 322V340H834V400H842V470H848V530H860V562Z" />
      <path d="M798 290V262H802V290Z" />
      <path d="M700 562V520Q716 500 732 520V562ZM868 562V520Q884 500 900 520V562Z" />
    </g>
    <circle cx="800" cy="366" r="15" fill="#ffd98e" />
    {[[250, 1], [420, 0.8], [1330, 0.9], [1480, 1.1]].map(([x, s]) => (
      <g key={x} transform={`translate(${x} 562) scale(${s})`}>
        <path d="M-5 0C-3-70 4-130 2-190H9C12-130 6-70 7 0Z" fill="#2a120d" />
        <path d="M5-190C-20-232-60-226-82-190C-52-206-26-200 5-190C-20-184-52-170-58-134C-36-164-14-172 5-190C10-172 34-160 62-134C58-168 34-184 5-190C34-200 60-204 88-188C68-226 28-232 5-190C2-214 18-238 40-244C12-250-6-222 5-190Z" fill="#2a120d" />
      </g>
    ))}
  </svg>
);

export const STOPS = [
  { id: "agri", name: "Ağrı", text: "Aslen Ağrılıyım, memleketim burası.", Art: Agri, sky: "linear-gradient(#0f1d2e,#4f6e86 70%,#c3b49a)" },
  { id: "istanbul", name: "İstanbul", text: "İstanbul Üniversitesi-Cerrahpaşa, Kontrol ve Otomasyon Teknolojisi.", Art: Istanbul, sky: "linear-gradient(#251f38,#8a5f73 65%,#e0a37e)" },
  { id: "izmir", name: "İzmir", text: "Bugün buradayım, otomasyon teknikeri olarak çalışıyorum.", Art: Izmir, sky: "linear-gradient(#5d2430,#d2643a 60%,#f4b35f)" },
];

/* ---------- Film şeridi ---------- */
const FILMS_A = ["drive", "dune", "matrix", "lighthouse", "the-fall", "memento", "prestige", "oldboy"];
const FILMS_B = ["jack", "gibi", "got", "shogun", "true-detective", "banshee", "penguin", "no-country"];

const Strip = ({ items, className }) => (
  <div className={`strip ${className}`}>
    {items.map((n) => (
      <img key={n} src={`/serit/${n}.webp`} alt="" width="480" height="300" loading="lazy" decoding="async" />
    ))}
  </div>
);

const World = ({ onOpen, tracks, currentTrack, onSelectTrack }) => {
  const rootRef = useRef(null);
  const discRef = useRef(null);
  const phone = usePhone();

  useEffect(() => {
    const root = rootRef.current;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      // Telefonda çizimler parmağı gecikmeden takip etsin
      const follow = window.matchMedia("(pointer: coarse)").matches ? true : 0.6;
      const scrub = (trigger, extra = {}) =>
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger, start: "top top", end: "bottom bottom", scrub: follow, invalidateOnRefresh: true, ...extra },
        });

      // 0. Manzaranın içine doğru yürüyüş
      scrub(q(".s-gate")[0], { start: "top bottom" })
        .fromTo(document.querySelector(".faruk-wallpaper"), { scale: 1.015 }, { scale: 1.55, duration: 1 }, 0)
        .fromTo(q(".gate-line"), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.1, duration: 0.25 }, 0.3)
        .to(q(".gate-shade"), { opacity: 1, duration: 0.3 }, 0.7);

      // 1. Sera
      const pan = q(".sera-pan")[0];
      const ec = q(".ec-value")[0];
      const ph = q(".ph-value")[0];
      const val = { ec: 0, ph: 7.5 };
      const tr = (n) => n.toFixed(1).replace(".", ",");
      gsap.set(q(".water"), { strokeDasharray: "1000 1000", strokeDashoffset: 1000 });
      gsap.set(q(".tank-fill, .mix-fill, .plant"), { transformOrigin: "50% 100%" });
      gsap.set(q(".fruit, .impeller, .mixer, .valve-bar"), { transformOrigin: "50% 50%" });
      // Başlangıç halleri: sahne gelmeden bitmiş görünmesinler
      gsap.set(q(".plant"), { scaleY: 0.12, scaleX: 0.4 });
      gsap.set(q(".fruit, .node"), { scale: 0 });
      gsap.set(q(".panel-led"), { fill: "#4a4636" });
      gsap.set(q(".sensor-led"), { fill: "#4a3a28" });
      gsap.set(q(".gate-line"), { opacity: 0 });
      gsap.set(q(".stop:not(:first-child)"), { opacity: 0 });
      const yazDeger = () => {
        ec.textContent = tr(val.ec);
        ph.textContent = tr(val.ph);
      };
      if (phone) {
        // y: çizimdeki yükseklik. Her olay, o yükseklik ekranın üçte ikisine gelince olur
        const at = (y) => y / 1470;
        const arasi = (a, b) => ({ duration: at(b) - at(a) });
        const su = [[640, 1000], [770, 920], [800, 815], [1040, 618], [1130, 407], [1370, 210], [1470, 0]];
        gsap.set(q(".gubre"), { strokeDasharray: "1000 1000", strokeDashoffset: 1000 });
        const tl = scrub(q(".sera-dikey")[0], { start: "top 66%", end: "bottom 80%" })
          .to(q(".valve-bar"), { rotation: 90, stagger: 0.01, ...arasi(90, 140) }, at(90))
          .fromTo(q(".tank-fill"), { scaleY: 1 }, { scaleY: 0.45, ...arasi(110, 620) }, at(110))
          .to(q(".gubre"), { strokeDashoffset: 0, ...arasi(170, 430) }, at(170))
          .fromTo(q(".mix-fill"), { scaleY: 0.15 }, { scaleY: 1, ...arasi(430, 640) }, at(430))
          .to(val, { ec: 2.4, ph: 5.8, onUpdate: yazDeger, ...arasi(330, 640) }, at(330))
          .to(q(".panel-led"), { fill: "#4fae5f", stagger: 0.03, duration: 0.01 }, at(350))
          .to(q(".mixer"), { scaleX: -1, repeat: 5, yoyo: true, duration: 0.03 }, at(430))
          .to(q(".impeller"), { rotation: 1400, ...arasi(600, 1470) }, at(600));
        su.slice(1).forEach(([y, off], i) => tl.to(q(".water"), { strokeDashoffset: off, ...arasi(su[i][0], y) }, at(su[i][0])));
        [0, 1].forEach((sira) => {
          const bitkiler = q(".plant").slice(sira * 4, sira * 4 + 4);
          const y = sira ? 1300 : 1010;
          tl.to(bitkiler, { scaleY: 1, scaleX: 1, stagger: 0.012, duration: 0.07 }, at(y));
          bitkiler.forEach((b, i) => tl.to(b.querySelectorAll(".fruit"), { scale: 1, stagger: 0.006, duration: 0.02 }, at(y) + 0.045 + i * 0.008));
        });
      } else scrub(q(".s-sera")[0])
        .fromTo(pan, { x: 0 }, { x: () => Math.min(0, window.innerWidth - pan.offsetWidth), duration: 0.8 }, 0.1)
        .fromTo(q(".tank-fill"), { scaleY: 1 }, { scaleY: 0.45, stagger: 0.03, duration: 0.4 }, 0)
        .fromTo(q(".mix-fill"), { scaleY: 0.15 }, { scaleY: 1, duration: 0.35 }, 0.05)
        .to(q(".water"), { strokeDashoffset: 0, duration: 0.85 }, 0)
        .to(val, {
          ec: 2.4, ph: 5.8, duration: 0.35,
          onUpdate: yazDeger,
        }, 0.05)
        .fromTo(q(".panel-led"), { fill: "#4a4636" }, { fill: "#4fae5f", stagger: 0.08, duration: 0.02 }, 0.12)
        .to(q(".impeller"), { rotation: 1800, duration: 1 }, 0)
        .to(q(".mixer"), { scaleX: -1, repeat: 11, yoyo: true, duration: 0.05 }, 0)
        .fromTo(q(".sensor-led"), { fill: "#4a3a28" }, { fill: "#ff9b45", stagger: 0.13, duration: 0.03 }, 0.42)
        .fromTo(q(".plant"), { scaleY: 0.12, scaleX: 0.4 }, { scaleY: 1, scaleX: 1, stagger: 0.03, duration: 0.24 }, 0.36)
        .fromTo(q(".fruit"), { scale: 0 }, { scale: 1, stagger: 0.009, duration: 0.08 }, 0.55);

      // 2. ESP32: çipten başlayıp ağa açılan kamera
      gsap.set(q(".trace, .chart"), { strokeDasharray: "1000 1100", strokeDashoffset: 1000 });
      const iot = scrub(q(".s-iot")[0])
        .fromTo(q(".iot-camera"), { scale: 2.5, svgOrigin: "450 340" }, { scale: 1, svgOrigin: "450 340", duration: 0.45, ease: "power1.inOut" }, 0)
        .to(q(".trace"), { strokeDashoffset: 0, stagger: 0.03, duration: 0.22 }, 0.25)
        .fromTo(q(".node"), { scale: 0 }, { scale: 1, stagger: 0.03, duration: 0.1, ease: "back.out(1.6)" }, 0.4)
        .to(q(".chart"), { strokeDashoffset: 0, duration: 0.35 }, 0.62);
      q(".packet").forEach((packet, i) => {
        const path = q(".trace")[i];
        const len = path.getTotalLength();
        const pos = { t: 1 };
        const place = () => {
          const p = path.getPointAtLength(pos.t * len);
          packet.setAttribute("cx", p.x);
          packet.setAttribute("cy", p.y);
        };
        place();
        gsap.set(packet, { opacity: 0 });
        iot.to(packet, { opacity: 1, duration: 0.01 }, 0.6);
        iot.to(pos, { t: 0, duration: 0.11, repeat: 2, ease: "none", onUpdate: place }, 0.6 + i * 0.012);
      });

      // 3. Faruk OS: arayüz katmanlarına ayrılıyor
      const layers = q(".os-layer");
      scrub(q(".s-os")[0])
        .fromTo(q(".os-stack"), { rotateX: 0, rotateZ: 0, scale: 1 }, { rotateX: 54, rotateZ: -34, scale: window.innerWidth < 760 ? 1 : 0.8, duration: 0.6, ease: "power1.inOut" }, 0.1)
        .fromTo(layers, { z: 0 }, { z: (i) => i * Math.min(130, window.innerWidth * 0.16), duration: 0.6, ease: "power1.inOut" }, 0.2);

      // 4. Yolculuk
      const road = scrub(q(".s-road")[0]);
      const stops = q(".stop");
      stops.forEach((stop, i) => {
        const at = i * 0.36;
        const art = stop.querySelector(".stop-art");
        const copy = stop.querySelector(".stop-copy");
        if (i > 0) {
          road.fromTo(stop, { opacity: 0 }, { opacity: 1, duration: 0.12 }, at - 0.1);
          road.fromTo(art, { yPercent: 45 }, { yPercent: 0, duration: 0.18, ease: "power2.out" }, at - 0.1);
          road.fromTo(copy, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.12 }, at);
        }
        if (i < stops.length - 1) road.to(copy, { y: -60, opacity: 0, duration: 0.09 }, at + 0.2);
        road.fromTo(art.firstChild, { scale: 1 }, { scale: 1.1, transformOrigin: "50% 100%", duration: 0.36 }, at);
      });

      // 5. Dev plak kaydırmayla dönüyor
      gsap.to(discRef.current, {
        rotation: 540, ease: "none",
        scrollTrigger: { trigger: q(".s-music")[0], start: "top bottom", end: "bottom top", scrub: 0.8 },
      });

      // 6. Film şeridi
      const films = scrub(q(".s-film")[0], { start: "top bottom", end: "bottom top" });
      films.fromTo(q(".strip-a"), { xPercent: 0 }, { xPercent: -45 }, 0);
      films.fromTo(q(".strip-b"), { xPercent: -45 }, { xPercent: 0 }, 0);

      // 7. Kapanış bahçesi
      gsap.from(q(".garden > *"), {
        yPercent: 100, stagger: 0.08, ease: "power2.out",
        scrollTrigger: { trigger: q(".s-end")[0], start: "top 70%", end: "bottom bottom", scrub: 0.8 },
      });
    }, root);

    return () => ctx.revert();
  }, [phone]);

  const picks = tracks.slice(0, 7);

  return (
    <div ref={rootRef} className="world">
      <section className="s-gate">
        <div className="stage">
          <div className="gate-shade" />
          <h2>
            <span className="gate-line">Gündüzleri otomasyon,</span>
            <span className="gate-line">akşamları plak ve film.</span>
          </h2>
        </div>
      </section>

      {phone ? (
        <section key="dikey" className="s-sera is-dikey" id="sahne-projeler">
          <SceneCopy project={SERA} onOpen={onOpen} note="Çizim temsilidir." />
          <SeraDikey />
        </section>
      ) : (
        <section key="yatay" className="s-sera" id="sahne-projeler">
          <div className="stage">
            <SceneCopy project={SERA} onOpen={onOpen} note="Çizim temsilidir." />
            <div className="sera-pan"><Greenhouse /></div>
          </div>
        </section>
      )}

      <section className="s-iot">
        <div className="stage split">
          <SceneCopy project={IOT} onOpen={onOpen} note="Çizim temsilidir." />
          <div className="split-art"><Board /></div>
        </div>
      </section>

      <section className="s-os">
        <div className="stage split">
          <SceneCopy project={OS} onOpen={onOpen} />
          <div className="split-art os-view">
            <div className="os-stack" aria-hidden="true">
              <div className="os-layer os-wall" />
              <div className="os-layer os-tiles">
                {Array.from({ length: 10 }, (_, i) => <i key={i} />)}
              </div>
              <div className="os-layer os-window">
                <b /><u /><u /><u />
              </div>
              <div className="os-layer os-dock"><span>Faruk OS</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="s-road">
        <div className="stage">
          {STOPS.map(({ id, name, text, Art, sky }) => (
            <div key={id} className="stop" style={{ background: sky }}>
              <div className="stop-copy">
                <h2>{name}</h2>
                <p>{text}</p>
              </div>
              <div className="stop-art"><Art /></div>
            </div>
          ))}
        </div>
      </section>

      <section className="s-music">
        <div className="music-disc">
          <Vinyl track={currentTrack} playing={false} spinRef={discRef} />
        </div>
        <div className="music-copy">
          <h2>Plak kutusu</h2>
          <ul>
            {picks.map((t) => (
              <li key={t.id}>
                <button type="button" onClick={() => onSelectTrack(t)} aria-current={t.id === currentTrack.id}>
                  <span>{t.title}</span>
                  <em>{t.artist}</em>
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="btn-cream" onClick={() => onOpen("muzikler")}>
            Bütün plaklar
          </button>
        </div>
      </section>

      <section className="s-film">
        <h2>Filmler ve diziler</h2>
        <Strip items={FILMS_A} className="strip-a" />
        <Strip items={FILMS_B} className="strip-b" />
        <div className="film-links">
          <button type="button" onClick={() => onOpen("filmler")}>Film arşivi</button>
          <button type="button" onClick={() => onOpen("diziler")}>Diziler</button>
        </div>
      </section>

      <section className="s-end">
        <h2>Buraya kadar geldiysen bir selam bırak.</h2>
        <div className="end-links">
          <button type="button" className="btn-cream" onClick={() => onOpen("mesaj")}>Anonim not yaz</button>
          <a href="mailto:kocerfaruk27@gmail.com">E-posta</a>
          <a href="https://www.linkedin.com/in/farukkocer/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <div className="garden" aria-hidden="true">
          <TersLale /><TersLale /><TersLale /><TersLale /><TersLale />
        </div>
      </section>
    </div>
  );
};

export default memo(World);
