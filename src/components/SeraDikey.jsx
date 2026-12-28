import React from "react";

// Telefon için sera: su yukarıdan aşağı, kaydırma yönünde akar
const Yaprak = ({ y, s, k }) => (
  <g transform={`translate(0 ${y}) scale(${s})`}>
    <path d="M0 0C18-24 42-22 56-6C40 8 16 10 0 0Z" fill={k % 2 ? "#4f7d3c" : "#6d9b4c"} />
    <path d="M0-8C-18-32-42-30-56-14C-40 0-16 2 0-8Z" fill={k % 2 ? "#6d9b4c" : "#4f7d3c"} />
  </g>
);

const Bitki = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) scale(.78)`}>
    <path d="M-26 0H26L20 30H-20Z" fill="#7a4326" />
    <g className="plant">
      <path d="M0 0C6-60-7-120 0-196" stroke="#5f8a45" strokeWidth="5" fill="none" />
      {[-34, -72, -110, -148, -180].map((d, k) => <Yaprak key={d} y={d} s={0.86 - k * 0.09} k={k} />)}
      {[[-13, -52], [12, -90], [-10, -128]].map(([cx, cy]) => <circle key={cy} className="fruit" cx={cx} cy={cy} r="10" fill="#d2452a" />)}
    </g>
  </g>
);

const Tank = ({ x, name, color }) => (
  <g transform={`translate(${x} 10)`}>
    <rect width="96" height="170" rx="13" fill="#e7dfc8" fillOpacity=".1" stroke="#cfc7ae" strokeWidth="2.500" />
    <rect className="tank-fill" x="6" y="20" width="84" height="144" rx="8" fill={color} />
    <text x="48" y="104" textAnchor="middle" fontSize="25" fontWeight="700" fill="#fbf3dc">{name}</text>
    <path d="M48 170V240" stroke="#cfc7ae" strokeWidth="8" />
    <circle cx="48" cy="204" r="12" fill="#233b33" stroke="#cfc7ae" strokeWidth="2.500" />
    <path className="valve-bar" d="M40 204H56" stroke="#cfc7ae" strokeWidth="2.500" />
  </g>
);

export const SU_YOLU = "M195 640V770H24V1090H366V1410H24";

const Kemer = ({ y }) => (
  <g stroke="#cfd9c8">
    <path d={`M12 ${y + 250}V${y + 70}Q195 ${y - 70} 378 ${y + 70}V${y + 250}`} fill="#dfeadb" fillOpacity=".055" strokeWidth="3.500" />
    <path d={`M12 ${y + 70}H378M104 ${y + 70}V${y + 16}M195 ${y + 70}V${y}M286 ${y + 70}V${y + 16}`} strokeWidth="1.500" opacity=".5" />
  </g>
);

const SeraDikey = () => (
  <svg className="sera-dikey" viewBox="0 0 390 1470" fill="none" aria-hidden="true">
    <Tank x={27} name="A" color="#a8582c" />
    <Tank x={147} name="B" color="#c18a34" />
    <Tank x={267} name="Asit" color="#8c3a34" />
    <path d="M75 250H315M75 250V420" stroke="#cfc7ae" strokeWidth="8" strokeLinecap="round" />
    <path className="gubre" pathLength="1000" d="M315 250H75V420" stroke="#e0944a" strokeWidth="4" />

    {/* pano ve karışım tankı */}
    <path d="M190 390V560M330 390V560" stroke="#0a120e" strokeWidth="4" />
    <rect x="130" y="286" width="240" height="124" rx="10" fill="#d9d2bd" />
    <rect x="142" y="298" width="178" height="100" rx="5" fill="#12251f" />
    <text x="154" y="338" fontSize="25" fontWeight="600" fill="#a9d8b8">EC</text>
    <text className="ec-value" x="308" y="339" textAnchor="end" fontSize="32" fontWeight="700" fill="#f4ecd2">0,0</text>
    <text x="154" y="384" fontSize="25" fontWeight="600" fill="#a9d8b8">pH</text>
    <text className="ph-value" x="308" y="385" textAnchor="end" fontSize="32" fontWeight="700" fill="#f4ecd2">7,5</text>
    {[318, 348, 378].map((y) => <circle key={y} className="panel-led" cx="345" cy={y} r="8" fill="#3f8a4c" />)}
    <rect x="30" y="432" width="330" height="208" rx="16" fill="#e7dfc8" fillOpacity=".08" stroke="#cfc7ae" strokeWidth="3" />
    <rect className="mix-fill" x="38" y="466" width="314" height="166" rx="10" fill="#3f8f8c" />
    <path className="mixer" d="M221 590Q238 578 255 590Q272 602 289 590" stroke="#cfc7ae" strokeWidth="7" strokeLinecap="round" />
    <rect x="184" y="545" width="12" height="34" rx="4" fill="#f0e6c8" />
    <rect x="324" y="545" width="12" height="34" rx="4" fill="#f0e6c8" />

    <Kemer y={840} />
    <Kemer y={1160} />
    <path d={SU_YOLU} stroke="#26443b" strokeWidth="16" strokeLinejoin="round" />
    <path className="water" pathLength="1000" d={SU_YOLU} stroke="#6cc0bd" strokeWidth="7" strokeLinejoin="round" />
    <circle cx="195" cy="705" r="36" fill="#b8451f" />
    <circle cx="195" cy="705" r="24" fill="#2a120a" />
    <path className="impeller" d="M195 685V725M175 705H215" stroke="#f0e6c8" strokeWidth="6" strokeLinecap="round" />

    {[1060, 1380].map((y) => [78, 156, 234, 312].map((x) => <Bitki key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export default SeraDikey;
