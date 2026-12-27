import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Howl } from "howler";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import IntroFlower from "./components/IntroFlower";
import { RecordConsole } from "./components/Turntable";
import World from "./components/World";
import { PROJECTS } from "./data/projects";
import "./components/site.css";
import {
  Briefcase,
  Music,
  Film,
  Tv,
  User,
  MessageSquare,
  DraftingCompass,
  ArrowLeft,
  Wifi,
  Battery,
  ExternalLink,
  Cpu,
  Sprout,
  GraduationCap,
  MapPin,
  Trophy,
  Volume2,
  VolumeX,
  Send,
  ChevronLeft,
  ChevronRight,
  Quote,
  CheckCircle2,
  Snowflake,
  Gamepad2,
  Sun,
  Moon,
  Mail,
  Copy,
  Check,
  Search,
  Radio,
  Compass,
  Terminal,
  Heart,
  Shuffle,
  Command,
  Orbit,
  HelpCircle,
  SkipForward,
} from "lucide-react";

// Yalnızca açıldıklarında indirilir
const FarukTerminal = lazy(() => import("./components/FarukTerminal"));
const PhysicsDesktopOverlay = lazy(() => import("./components/PhysicsDesktopOverlay"));

const FORMSPREE_URL = "https://formspree.io/f/xnpdpzwg";

const PLAYLIST_TRACKS = [
  { id: "last-christmas", title: "Last Christmas", artist: "Wham!", src: "/muzik.mp3" },
  { id: "gene-sen", title: "Gene Sen", artist: "Sattas", src: "/muzikler/gene-sen.mp3" },
  { id: "maalesef", title: "Maalesef", artist: "Mansur Ark", src: "/muzikler/maalesef.mp3" },
  { id: "other-people", title: "Other People", artist: "LP", src: "/muzikler/other-people.mp3" },
  { id: "sen-benimle-degilsin", title: "Sen Benimle Değilsin", artist: "Uğur Aydın", src: "/muzikler/sen-benimle-degilsin.mp3" },
  { id: "extreme-ways", title: "Extreme Ways", artist: "Moby", src: "/muzikler/extreme-ways.mp3" },
  { id: "crush", title: "Crush!", artist: "Crush", src: "/muzikler/crush.mp3" },
  { id: "naptin-kendinle", title: "Naptın Kendinle", artist: "Adamlar", src: "/muzikler/naptin-kendinle.mp3" },
  { id: "yavru-ejdera", title: "Yavru Ejdera", artist: "Son Feci Bisiklet", src: "/muzikler/yavru-ejdera.mp3" },
  { id: "ben-hala-seninim", title: "Ben Hala Seninim", artist: "Kreş", src: "/muzikler/ben-hala-seninim.mp3" },
  { id: "lafini-balla", title: "Lafını Balla", artist: "Dolu Kadehi Ters Tut", src: "/muzikler/lafini-balla.mp3" },
  { id: "jack-sparrow-theme", title: "Jack Sparrow Theme", artist: "Hans Zimmer", src: "/muzikler/jack-sparrow-theme.mp3" },
  { id: "yok", title: "Y.O.K", artist: "Çilekeş", src: "/muzikler/yok.mp3" },
  { id: "takim-elbise-suratli-adamlar", title: "Takım Elbise Suratlı Adamlar", artist: "Kreş", src: "/muzikler/takim-elbise-suratli-adamlar.mp3" },
  { id: "messages-from-the-stars", title: "Messages from the Stars", artist: "The Rah Band", src: "/muzikler/messages-from-the-stars.mp3" },
  { id: "gurbet", title: "Gurbet", artist: "Duman", src: "/muzikler/gurbet.mp3" },
  { id: "yalan", title: "Yalan", artist: "Dolu Kadehi Ters Tut", src: "/muzikler/yalan.mp3" },
  { id: "sunflower", title: "Sunflower", artist: "Post Malone & Swae Lee", src: "/muzikler/sunflower.mp3" },
  { id: "daydream", title: "Daydream", artist: "Wallace Collection", src: "/muzikler/daydream.mp3" },
  { id: "ma-meilleure-ennemie", title: "Ma Meilleure Ennemie", artist: "Stromae & Pomme", src: "/muzikler/ma-meilleure-ennemie.mp3" },
  { id: "nightcall", title: "Nightcall", artist: "Kavinsky", src: "/muzikler/nightcall.mp3" },
  { id: "bu-nasil-ask", title: "Bu Nasıl Aşk", artist: "Uğur Aydın", src: "/muzikler/bu-nasil-ask.mp3" },
  { id: "hurts", title: "Hurts", artist: "Joy Crookes", src: "/muzikler/hurts.mp3" },
  { id: "drugs", title: "Drugs", artist: "Upsahl", src: "/muzikler/drugs.mp3" },
  { id: "my-type", title: "My Type", artist: "Saint Motel", src: "/muzikler/my-type.mp3" },
  { id: "sex-drugs-etc", title: "Sex, Drugs, Etc.", artist: "Beach Weather", src: "/muzikler/sex-drugs-etc.mp3" },
  { id: "amour-plastique", title: "Amour Plastique", artist: "Videoclub", src: "/muzikler/amour-plastique.mp3" },
  { id: "kisisel-bir-intihar", title: "Kişisel Bir İntihar", artist: "Kres", src: "/muzikler/kisisel-bir-intihar.mp3" },
  { id: "sevince", title: "Sevince", artist: "Erkin Koray", src: "/muzikler/sevince.mp3" },
  { id: "where-is-my-mind", title: "Where Is My Mind?", artist: "Pixies", src: "/muzikler/where-is-my-mind.mp3" },
  { id: "koca-bir-sacmalik", title: "Koca Bir Saçmalık", artist: "Jakuzi", src: "/muzikler/koca-bir-sacmalik.mp3" },
  { id: "karam", title: "Karam", artist: "Hakan Peker", src: "/muzikler/karam.mp3" },
  { id: "okyanus", title: "Okyanus", artist: "Adamlar", src: "/muzikler/okyanus.mp3" },
  { id: "uctu-uctu", title: "Uçtu Uçtu", artist: "Adamlar", src: "/muzikler/uctu-uctu.mp3" },
  { id: "orda-ortada", title: "Orda Ortada", artist: "Adamlar", src: "/muzikler/orda-ortada.mp3" },
  { id: "yanmis-icinden", title: "Yanmış İçinden", artist: "Adamlar", src: "/muzikler/yanmis-icinden.mp3" },
  { id: "resimdeki-gozyaslari", title: "Resimdeki Gözyaşları", artist: "Cem Karaca", src: "/muzikler/resimdeki-gozyaslari.mp3" },
  { id: "time", title: "Time", artist: "Pink Floyd", src: "/muzikler/time.mp3" },
  { id: "bu-partide-yalnizsin", title: "Bu Partide Yalnızsın", artist: "Lin Pesto", src: "/muzikler/bu-partide-yalnizsin.mp3" },
  { id: "sadece-sevilmek-istedim", title: "Sadece Sevilmek İstedim", artist: "Lin Pesto", src: "/muzikler/sadece-sevilmek-istedim.mp3" },
  { id: "keske", title: "Keşke", artist: "Yalın", src: "/muzikler/keske.mp3" },
  { id: "matrix-theme", title: "Matrix Theme (Clubbed to Death)", artist: "Rob Dougan", src: "/muzikler/matrix-theme.mp3" },
  { id: "denize-dogru", title: "Denize Doğru", artist: "Mustafa Sandal", src: "/muzikler/denize-dogru.mp3" },
];

// Tek ses motoru: her tıklamada yenisini açmak telefonda takılmaya yol açıyordu
let audioCtx = null;
const getAudio = () => {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
};

const playClickSound = (soundEnabled) => {
  if (!soundEnabled) return;
  try {
    const ctx = getAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch {}
};

// İğnenin plağa değme sesi ve kısa cızırtı
const playNeedleDrop = () => {
  try {
    const ctx = getAudio();
    if (!ctx) return;
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * 1.6);
    const buffer = ctx.createBuffer(1, length, rate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      const t = i / rate;
      const fade = 1 - i / length;
      data[i] = (Math.random() - 0.5) * 0.05 * fade;
      if (Math.random() > 0.9994) data[i] += (Math.random() - 0.5) * 0.9 * fade;
      if (t < 0.09) data[i] += Math.sin(t * 2 * Math.PI * 70) * 0.5 * (1 - t / 0.09);
    }
    const src = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.value = 0.16;
    src.buffer = buffer;
    src.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  } catch {}
};

const FOLDERS = [
  {
    id: "kariyer",
    title: "Kariyer",
    subtitle: "Otomasyon & SCADA",
    icon: Briefcase,
    accent: "from-amber-400/20 to-orange-500/5",
    iconColor: "text-amber-300",
    tabs: ["Genel Bakış", "Deneyim & Eğitim", "Teknik Yetkinlikler"],
  },
  {
    id: "projelerim",
    title: "Projelerim",
    subtitle: "Sera, IoT, Faruk OS",
    icon: DraftingCompass,
    accent: "from-cyan-400/20 to-blue-500/5",
    iconColor: "text-cyan-300",
    tabs: ["Gelişim Aşamasında"],
  },
  {
    id: "muzikler",
    title: "Müziklerim",
    subtitle: "Favori Sanatçılar",
    icon: Music,
    accent: "from-rose-400/20 to-red-500/5",
    iconColor: "text-rose-300",
    tabs: ["Favori Gruplar & Sanatçılar"],
  },
  {
    id: "diziler",
    title: "Dizilerim",
    subtitle: "İz Bırakanlar",
    icon: Tv,
    accent: "from-emerald-400/20 to-teal-500/5",
    iconColor: "text-emerald-300",
    tabs: ["Kült Diziler"],
  },
  {
    id: "filmler",
    title: "Filmlerim",
    subtitle: "Sinema Akışı",
    icon: Film,
    accent: "from-indigo-400/20 to-blue-500/5",
    iconColor: "text-indigo-300",
    tabs: ["Film Akışı"],
  },
  {
    id: "hakkimda",
    title: "Hakkımda",
    subtitle: "Ağrı, İzmir & GS",
    icon: User,
    accent: "from-red-500/20 to-amber-400/5",
    iconColor: "text-amber-300",
    tabs: ["Ben Kimim?"],
  },
  {
    id: "mesaj",
    title: "Mesaj Bırak",
    subtitle: "Anonim Not Defteri",
    icon: MessageSquare,
    accent: "from-sky-400/20 to-cyan-500/5",
    iconColor: "text-sky-300",
    tabs: ["Bana Yaz"],
  },
  {
    id: "kelime",
    title: "Kelime Oyunu",
    subtitle: "6 Hak • 5 Harf",
    icon: Gamepad2,
    accent: "from-violet-400/20 to-fuchsia-500/5",
    iconColor: "text-violet-300",
    tabs: ["Günün Kelimesi"],
  },
  {
    id: "terminal",
    title: "Terminal",
    subtitle: "Faruk Shell v3.1",
    icon: Terminal,
    accent: "from-lime-400/20 to-emerald-500/5",
    iconColor: "text-lime-300",
    tabs: ["Komut Satırı"],
  },
];

const DESKTOP_ITEMS = [
  ...FOLDERS,
  {
    id: "yercekimi",
    title: "Yerçekimi",
    subtitle: "2D Fizik Modu",
    icon: Orbit,
    accent: "from-amber-300/25 to-rose-500/10",
    iconColor: "text-amber-200",
    isGravityAction: true,
    tabs: [],
  },
];

const FOLDER_THEMES = {
  kariyer: {
    bg: "linear-gradient(145deg, #0b1118 0%, #19150d 52%, #0c131c 100%)",
    border: "rgba(251, 191, 36, 0.38)",
    glow: "radial-gradient(circle at 84% 16%, rgba(245, 158, 11, 0.17), transparent 48%), radial-gradient(circle at 16% 84%, rgba(56, 189, 248, 0.11), transparent 45%)",
    headerBg: "rgba(10, 14, 20, 0.78)",
  },
  projelerim: {
    bg: "linear-gradient(145deg, #07131a 0%, #0b202b 52%, #08151e 100%)",
    border: "rgba(34, 211, 238, 0.38)",
    glow: "radial-gradient(circle at 82% 18%, rgba(34, 211, 238, 0.17), transparent 48%), radial-gradient(circle at 18% 82%, rgba(59, 130, 246, 0.12), transparent 45%)",
    headerBg: "rgba(7, 17, 24, 0.78)",
  },
  muzikler: {
    bg: "linear-gradient(145deg, #170910 0%, #260e1a 52%, #130912 100%)",
    border: "rgba(251, 113, 133, 0.38)",
    glow: "radial-gradient(circle at 85% 15%, rgba(244, 63, 94, 0.18), transparent 48%), radial-gradient(circle at 15% 85%, rgba(251, 191, 36, 0.10), transparent 45%)",
    headerBg: "rgba(20, 8, 15, 0.78)",
  },
  diziler: {
    bg: "linear-gradient(145deg, #071512 0%, #0d241d 52%, #081613 100%)",
    border: "rgba(52, 211, 153, 0.38)",
    glow: "radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.17), transparent 48%), radial-gradient(circle at 15% 85%, rgba(20, 184, 166, 0.11), transparent 45%)",
    headerBg: "rgba(7, 19, 16, 0.78)",
  },
  filmler: {
    bg: "linear-gradient(145deg, #090c1b 0%, #141833 52%, #0a0d1c 100%)",
    border: "rgba(129, 140, 248, 0.38)",
    glow: "radial-gradient(circle at 85% 15%, rgba(99, 102, 241, 0.18), transparent 48%), radial-gradient(circle at 15% 85%, rgba(232, 121, 249, 0.10), transparent 45%)",
    headerBg: "rgba(9, 12, 26, 0.78)",
  },
  hakkimda: {
    bg: "linear-gradient(145deg, #190b0d 0%, #23170b 52%, #140c10 100%)",
    border: "rgba(251, 191, 36, 0.38)",
    glow: "radial-gradient(circle at 85% 15%, rgba(239, 68, 68, 0.17), transparent 48%), radial-gradient(circle at 15% 85%, rgba(245, 158, 11, 0.14), transparent 45%)",
    headerBg: "rgba(22, 10, 12, 0.78)",
  },
  mesaj: {
    bg: "linear-gradient(145deg, #08121d 0%, #0f2033 52%, #09131f 100%)",
    border: "rgba(56, 189, 248, 0.38)",
    glow: "radial-gradient(circle at 85% 15%, rgba(14, 165, 233, 0.17), transparent 48%), radial-gradient(circle at 15% 85%, rgba(99, 102, 241, 0.11), transparent 45%)",
    headerBg: "rgba(8, 17, 28, 0.78)",
  },
  kelime: {
    bg: "linear-gradient(145deg, #120a1f 0%, #201236 52%, #11091c 100%)",
    border: "rgba(192, 132, 252, 0.38)",
    glow: "radial-gradient(circle at 85% 15%, rgba(168, 85, 247, 0.18), transparent 48%), radial-gradient(circle at 15% 85%, rgba(236, 72, 153, 0.11), transparent 45%)",
    headerBg: "rgba(17, 9, 29, 0.78)",
  },
  terminal: {
    bg: "linear-gradient(145deg, #050a08 0%, #091611 52%, #040907 100%)",
    border: "rgba(74, 222, 128, 0.38)",
    glow: "radial-gradient(circle at 85% 15%, rgba(34, 197, 94, 0.16), transparent 48%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.10), transparent 45%)",
    headerBg: "rgba(4, 10, 8, 0.85)",
  },
};

const FolderThemeBackdrop = ({ folderId }) => {
  const theme = FOLDER_THEMES[folderId] || FOLDER_THEMES.kariyer;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      <div className="absolute inset-0" style={{ background: theme.glow }} />

      {folderId === "kariyer" && (
        <svg className="h-full w-full opacity-[0.11]" viewBox="0 0 1000 700" fill="none">
          <g stroke="#fbbf24" strokeWidth="2">
            <circle cx="840" cy="140" r="58" strokeDasharray="10 8" />
            <circle cx="840" cy="140" r="32" />
            <circle cx="840" cy="140" r="10" />
            <path d="M840 65v17M840 198v17M765 140h17M898 140h17M787 87l12 12M881 181l12 12M893 87l-12 12M799 181l-12 12" />
            <path d="M60 120h140l40 40h110" />
            <circle cx="350" cy="160" r="6" fill="#fbbf24" />
            <path d="M80 560h180l35-35h130l30 30h140" />
            <circle cx="605" cy="555" r="6" fill="#fbbf24" />
            <path d="M680 520q25-45 50 0t50 0t50 0t50 0" stroke="#38bdf8" strokeWidth="2.5" />
          </g>
        </svg>
      )}

      {folderId === "projelerim" && (
        <svg className="h-full w-full opacity-[0.11]" viewBox="0 0 1000 700" fill="none">
          <defs>
            <pattern id="bp-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" stroke="#22d3ee" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="1000" height="700" fill="url(#bp-grid)" opacity="0.55" />
          <g stroke="#22d3ee" strokeWidth="2">
            <rect x="760" y="95" width="110" height="110" rx="16" />
            <rect x="785" y="120" width="60" height="60" rx="8" />
            <path d="M785 75v20M815 75v20M845 75v20M785 205v20M815 205v20M845 205v20M740 125h20M740 150h20M740 175h20M870 125h20M870 150h20M870 175h20" />
            <circle cx="150" cy="540" r="14" />
            <circle cx="260" cy="490" r="10" />
            <circle cx="240" cy="600" r="10" />
            <path d="M163 534l88-39M162 548l69 46" />
          </g>
        </svg>
      )}

      {folderId === "muzikler" && (
        <svg className="h-full w-full opacity-[0.12]" viewBox="0 0 1000 700" fill="none">
          <g stroke="#fb7185" strokeWidth="2">
            <circle cx="850" cy="150" r="115" />
            <circle cx="850" cy="150" r="92" strokeDasharray="18 10" />
            <circle cx="850" cy="150" r="68" />
            <circle cx="850" cy="150" r="44" strokeDasharray="12 8" />
            <circle cx="850" cy="150" r="18" fill="#fb7185" fillOpacity="0.35" />
            <path d="M130 570v-85l55-15v85" strokeWidth="3" />
            <circle cx="116" cy="572" r="14" fill="#fb7185" />
            <circle cx="171" cy="557" r="14" fill="#fb7185" />
            <path d="M260 590v-50M280 590v-90M300 590v-65M320 590v-110M340 590v-45M360 590v-75" strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {folderId === "diziler" && (
        <svg className="h-full w-full opacity-[0.11]" viewBox="0 0 1000 700" fill="none">
          <g stroke="#34d399" strokeWidth="2.2">
            <rect x="750" y="105" width="150" height="105" rx="18" />
            <rect x="766" y="121" width="96" height="73" rx="10" />
            <circle cx="881" cy="140" r="7" />
            <circle cx="881" cy="166" r="7" />
            <path d="M795 75l30 30M855 75l-30 30" />
            <path d="M110 540c35-35 85-35 120 0M130 562c24-24 56-24 80 0M152 584c12-12 24-12 36 0" strokeLinecap="round" />
            <circle cx="170" cy="602" r="5" fill="#34d399" />
          </g>
        </svg>
      )}

      {folderId === "filmler" && (
        <svg className="h-full w-full opacity-[0.11]" viewBox="0 0 1000 700" fill="none">
          <g stroke="#818cf8" strokeWidth="2">
            <rect x="36" y="0" width="54" height="700" />
            {Array.from({ length: 14 }, (_, i) => (
              <rect key={i} x="48" y={18 + i * 50} width="30" height="22" rx="4" />
            ))}
            <circle cx="845" cy="145" r="88" />
            <circle cx="845" cy="145" r="16" />
            <circle cx="845" cy="100" r="15" />
            <circle cx="845" cy="190" r="15" />
            <circle cx="800" cy="145" r="15" />
            <circle cx="890" cy="145" r="15" />
          </g>
        </svg>
      )}

      {folderId === "hakkimda" && (
        <svg className="h-full w-full opacity-[0.12]" viewBox="0 0 1000 700" fill="none">
          <g stroke="#fbbf24" strokeWidth="2.2">
            <path d="M60 620L230 430l95 105 110-145 185 230" strokeLinejoin="round" />
            <path d="M202 462l28 16 26-14M404 432l31 18 32-16" stroke="#f87171" />
            <path d="M650 560q35-20 70 0t70 0t70 0t70 0" />
            <path d="M650 590q35-20 70 0t70 0t70 0t70 0" />
            <polygon points="840,85 849,108 874,108 854,122 862,145 840,131 818,145 826,122 806,108 831,108" />
          </g>
        </svg>
      )}

      {folderId === "mesaj" && (
        <svg className="h-full w-full opacity-[0.11]" viewBox="0 0 1000 700" fill="none">
          <g stroke="#38bdf8" strokeWidth="2">
            <path d="M890 95L750 155l52 22 88-82-62 94 42 20 20-114z" strokeLinejoin="round" />
            <path d="M620 230c45-20 85-15 125-38" strokeDasharray="7 7" />
            <rect x="90" y="490" width="160" height="110" rx="14" />
            <path d="M90 505l80 55 80-55" />
          </g>
        </svg>
      )}

      {folderId === "kelime" && (
        <svg className="h-full w-full opacity-[0.11]" viewBox="0 0 1000 700" fill="none">
          <g stroke="#c084fc" strokeWidth="2">
            <rect x="770" y="90" width="54" height="54" rx="10" />
            <rect x="834" y="90" width="54" height="54" rx="10" />
            <rect x="770" y="154" width="54" height="54" rx="10" />
            <rect x="834" y="154" width="54" height="54" rx="10" fill="#c084fc" fillOpacity="0.2" />
            <text x="789" y="125" fill="#c084fc" fontSize="24" fontWeight="bold">F</text>
            <text x="851" y="125" fill="#c084fc" fontSize="24" fontWeight="bold">K</text>
            <text x="788" y="189" fill="#c084fc" fontSize="24" fontWeight="bold">O</text>
            <text x="852" y="189" fill="#c084fc" fontSize="24" fontWeight="bold">S</text>
            <rect x="100" y="510" width="48" height="48" rx="8" />
            <rect x="156" y="510" width="48" height="48" rx="8" />
            <rect x="100" y="566" width="48" height="48" rx="8" />
          </g>
        </svg>
      )}
    </div>
  );
};

const MUSIC_DATA = [
  {
    artist: "Adamlar",
    image: "/images/adamlar.jpg",
    category: "Yerli",
    genre: "Türkçe Alternatif Rock",
    vibe: "Sözleri direkt, ritmi sert. Gece vardiyalarının ve uzun yolların vazgeçilmezi.",
    songs: ["Sarılırım Birine", "Koca Yaşlı Şişko Dünya", "Acının İlacı", "Zombi"],
  },
  {
    artist: "Gorillaz",
    image: "/images/gorillaz.jpg",
    category: "Yabancı",
    genre: "Alternatif / Elektronik / Trip-Hop",
    vibe: "Bas yürüyüşleri, karanlık atmosferi ve türler arası geçişleriyle bambaşka bir kafa.",
    songs: ["Feel Good Inc.", "Clint Eastwood", "On Melancholy Hill", "Rhinestone Eyes"],
  },
  {
    artist: "Tame Impala",
    image: "/images/tame-impala.jpg",
    category: "Yabancı",
    genre: "Psychedelic Pop / Rock",
    vibe: "Gece kulaklığı takıp yürürken zamanı yavaşlatan synth ve davul tonları.",
    songs: ["The Less I Know The Better", "Let It Happen", "Borderline", "New Person, Same Old Mistakes"],
  },
  {
    artist: "Mor ve Ötesi",
    image: "/images/mor-ve-otesi.jpg",
    category: "Yerli",
    genre: "Türkçe Rock",
    vibe: "Yıllar geçse de eskimeyen sözler, sağlam gitar riffleri ve sahne enerjisi.",
    songs: ["Cambaz", "Bir Derdim Var", "Oyunbozan", "Sevda Çiçeği"],
  },
  {
    artist: "Cem Karaca",
    image: "/images/cem-karaca.jpg",
    category: "Yerli",
    genre: "Anadolu Rock",
    vibe: "Sesiyle tüyleri diken diken eden, memleketin en güçlü rock efsanelerinden.",
    songs: ["Tamirci Çırağı", "Resimdeki Gözyaşları", "Namus Belası", "Ceviz Ağacı"],
  },
  {
    artist: "Barış Manço",
    image: "/images/baris-manco.jpg",
    category: "Yerli",
    genre: "Anadolu Rock / Psychedelic",
    vibe: "Her şarkısında ayrı bir hikâye, ayrı bir bilgelik ve sıcak bir samimiyet var.",
    songs: ["Gülpembe", "Dönence", "Dağlar Dağlar", "Halhal"],
  },
  {
    artist: "Erkin Koray",
    image: "/images/erkin-koray.jpg",
    category: "Yerli",
    genre: "Anadolu Rock / Saykodelik",
    vibe: "Elektro bağlaması ve tavizsiz tarzıyla bu topraklarda rock müziğin temel taşı.",
    songs: ["Fesuphanallah", "Öyle Bir Geçer Zaman Ki", "Çöpçüler", "Sevince"],
  },
  {
    artist: "Gazapizm",
    image: "/images/gazapizm.jpg",
    category: "Yerli",
    genre: "Türkçe Rap / Hip-Hop",
    vibe: "Sokağın gerçeğini filtresiz anlatan kalem ve kemik gibi altyapılar.",
    songs: ["Heyecanı Yok", "Unutulacak Dünler", "Ölüler Dirilerden Çalacak", "Memleketsiz"],
  },
  {
    artist: "Kayra",
    image: "/images/kayra.jpg",
    category: "Yerli",
    genre: "Hikâyeci Rap / Lo-Fi",
    vibe: "Eski kaset kokusu, yağmurlu akşamlar ve insanın içine işleyen gerçekçi hikâyeler.",
    songs: ["Mesela Yani", "Dobro Vecer", "Tutmayan Kuponlarım Var", "Muhterem Hayalet"],
  },
  {
    artist: "Ari Barokas",
    image: "/images/ari-barokas.jpg",
    category: "Yerli",
    genre: "Alternatif Rock",
    vibe: "Yalın, melankolik ve abartısız; gece geç saatlerde tek başına dinlemelik.",
    songs: ["Yaşıyorum Sil Baştan", "Eflatun", "Gavur", "Yalnızlık"],
  },
  {
    artist: "Son Feci Bisiklet",
    image: "/images/son-feci-bisiklet.jpg",
    category: "Yerli",
    genre: "Indie Rock / Alternatif",
    vibe: "Hem dingin hem huzursuz; kendine has vokaliyle hemen modunu yakalıyor.",
    songs: ["Bu Kız", "Bikinisinde Astronomi", "Uzaydan Geldiğine Göre Yorgun Olmalısın", "Pazar ve Ertesi"],
  },
  {
    artist: "Yaşlı Amca",
    image: "/images/yasli-amca.jpg",
    category: "Yerli",
    genre: "Indie Rock / Alternatif",
    vibe: "Sakin başlayan ama nakaratta içine çeken, samimi Ankara akşamları havası.",
    songs: ["Giderdi Hoşuma", "Ve Ben", "Yıldızlara Bak", "İstanbul Beyefendisi"],
  },
  {
    artist: "Dolu Kadehi Ters Tut",
    image: "/images/dktt.jpg",
    category: "Yerli",
    genre: "Alternatif Rock / Indie Pop",
    vibe: "Bazen enerjik bazen ağır melankolik; o günkü moduma göre mutlaka bir karşılığı var.",
    songs: ["Yapma N'olursun", "Madem", "Gitme", "Neyin Var?"],
  },
  {
    artist: "Turkodi Roma",
    image: "/images/turkodi.jpg",
    category: "Yerli",
    genre: "Alternatif / Indie",
    vibe: "Kafayı boşaltmak istediğim anlarda açtığım, kendine has dingin bir atmosfer.",
    songs: ["Seninle", "Gece Yarısı", "Uzaklarda"],
  },
  {
    artist: "Sattas",
    image: "/images/sattas.jpg",
    category: "Yerli",
    genre: "Reggae / Dub",
    vibe: "Stresi sıfırlayan baslar ve Ege güneşini hatırlatan rahatlatıcı ritimler.",
    songs: ["Ne Kaldı", "War Is Over", "Bir Ben Miyim", "Slowly"],
  },
  {
    artist: "Mansur Ark",
    image: "/images/mansur-ark.jpg",
    category: "Yerli",
    genre: "Türkçe Pop / Dance",
    vibe: "90'lar ve 2000'lerin enerjisini taşıyan, duyunca istemsizce mod yükselten klasikler.",
    songs: ["Maalesef", "Sana Demedim Mi", "Gazla Gitsin", "Yarim"],
  },
  {
    artist: "Göksel",
    image: "/images/goksel.jpg",
    category: "Yerli",
    genre: "Türkçe Pop / Retro",
    vibe: "Retro dokunuşlu düzenlemeler ve nostaljik Yeşilçam tadında güçlü bir ses.",
    songs: ["Depresyondayım", "Acıyor", "Sabır", "Benden Geçti Aşk"],
  },
  {
    artist: "Kalben",
    image: "/images/kalben.jpg",
    category: "Yerli",
    genre: "Indie / Akustik",
    vibe: "İçten, filtresiz ve doğrudan kalbe dokunan akustik tınılar.",
    songs: ["Sadece", "Saçlar", "Haydi Söyle", "Yara"],
  },
  {
    artist: "Kreş",
    image: "/images/kres.jpg",
    category: "Yerli",
    genre: "Alternatif Rock",
    vibe: "2000'ler Türkçe rock döneminin enerjik ve kendine özgü gruplarından.",
    songs: ["Yarım Kalan Şarap", "Zaman Yok", "Benimle Uçmak İster Misin"],
  },
  {
    artist: "Yaşar",
    image: "/images/yasar.jpg",
    category: "Yerli",
    genre: "Türkçe Pop / Akustik",
    vibe: "Akdeniz akşamları hissiyatı veren, sıcak ve zamansız şarkılar.",
    songs: ["Kumralım", "Divane", "Kör Bıçak", "Birtanem"],
  },
  {
    artist: "Yalın",
    image: "/images/yalin.jpg",
    category: "Yerli",
    genre: "Türkçe Pop",
    vibe: "Yıllardır çizgisini bozmayan, yalın ve akılda kalıcı melodiler.",
    songs: ["Zalim", "Küçücüğüm", "Ki Sen", "Cumhuriyet"],
  },
  {
    artist: "Can Bonomo",
    image: "/images/can-bonomo.jpg",
    category: "Yerli",
    genre: "Alternatif / Indie Pop",
    vibe: "Edebi göndermeleri, neşeli ritimleri ve özgün tarzıyla keyifli bir dinleti.",
    songs: ["Meczup", "Bana Bir Saz Verin", "Dem", "Tastamam"],
  },
  {
    artist: "Manifest",
    image: "/images/manifest.jpg",
    category: "Yerli",
    genre: "Pop / R&B",
    vibe: "Modern prodüksiyon, yüksek tempo ve akıcı vokaller.",
    songs: ["Zamansızdık", "Arıyo", "KTS"],
  },
  {
    artist: "Arctic Monkeys",
    image: "/images/arctic-monkeys.jpg",
    category: "Yabancı",
    genre: "Indie Rock / Garage Rock",
    vibe: "Gece araba sürerken veya kahve eşliğinde açılan keskin gitar tonları.",
    songs: ["Do I Wanna Know?", "505", "R U Mine?", "Fluorescent Adolescent"],
  },
  {
    artist: "Radiohead",
    image: "/images/radiohead.jpg",
    category: "Yabancı",
    genre: "Alternatif Rock / Art Rock",
    vibe: "Derin, katmanlı ve her dinleyişte yeni bir detay yakalatan başyapıtlar.",
    songs: ["Creep", "No Surprises", "Karma Police", "Exit Music (For A Film)"],
  },
  {
    artist: "Pink Floyd",
    image: "/images/pink-floyd.jpg",
    category: "Yabancı",
    genre: "Progressive Rock",
    vibe: "Gözleri kapatıp uzun gitar sololarında kaybolmak için tartışmasız zirve.",
    songs: ["Comfortably Numb", "Wish You Were Here", "Time", "Shine On You Crazy Diamond"],
  },
  {
    artist: "Daft Punk",
    image: "/images/daft-punk.jpg",
    category: "Yabancı",
    genre: "Elektronik / French House",
    vibe: "Odaklanırken ya da gece geç saatlerde ritim ararken açılan kusursuz elektronik sesler.",
    songs: ["Instant Crush", "Get Lucky", "Veridis Quo", "Around the World"],
  },
  {
    artist: "Kavinsky",
    image: "/images/kavinsky.jpg",
    category: "Yabancı",
    genre: "Synthwave / Outrun",
    vibe: "Drive filminin gece ışıklarını ve boş otoyol hissini doğrudan kulaklığa taşıyor.",
    songs: ["Nightcall", "Odd Look", "Pacific Coast Highway", "Roadgame"],
  },
  {
    artist: "The Strokes",
    image: "/images/the-strokes.jpg",
    category: "Yabancı",
    genre: "Indie Rock / Post-Punk Revival",
    vibe: "Rahat, çabasız ama enerjisi hep yerinde duran temiz rock şarkıları.",
    songs: ["The Adults Are Talking", "Reptilia", "Last Nite", "Someday"],
  },
];

const SERIES_DATA = [
  {
    title: "LOST",
    image: "/images/jack.jpg",
    tag: "Jack Shephard",
    quote: "Geri dönmek zorundayız, Kate!",
    note: "Gizem kurgusu, karakter derinliği ve kader-özgür irade çatışmasıyla televizyon tarihinin zirvelerinden.",
    gradient: "from-emerald-950/60 to-slate-900/60",
  },
  {
    title: "Game of Thrones",
    image: "/images/got.jpg",
    tag: "Jon Snow • Gece Nöbeti",
    quote: "İçindeki çocuğu öldür, Jon Snow. Kış neredeyse geldi. Çocuğu öldür ki adam doğsun.",
    note: "Güç dengeleri, sert politik gerçekçilik ve epik atmosferiyle benzersiz bir evren.",
    gradient: "from-slate-900/60 to-zinc-900/60",
  },
  {
    title: "Gibi",
    image: "/images/gibi.jpg",
    tag: "Yılmaz • İlkkan • Ersoy",
    quote: "Senin hiçbir şeyden haberin yok, bu kadar bilgisiz olup bu kadar fikrin olması inanılmaz.",
    note: "Gündelik hayatın absürtlüğünü sıfır zorlama ile mizaha dönüştüren modern klasik.",
    gradient: "from-amber-950/60 to-stone-900/60",
  },
  {
    title: "Shōgun",
    image: "/images/shogun.jpg",
    tag: "Lord Toranaga",
    quote: "Rüzgarı kontrol edemezsin ama yelkenini ona göre ayarlayabilirsin.",
    note: "Sabır, diplomasi ve feodal Japonya atmosferini kusursuz sinematografiyle birleştiren başyapıt.",
    gradient: "from-red-950/60 to-neutral-900/60",
  },
  {
    title: "Banshee",
    image: "/images/banshee.jpg",
    tag: "Lucas Hood",
    quote: "Geçmişin peşini bırakmaz, sadece ne kadar uzağa koşabileceğini test eder.",
    note: "Yüksek tansiyonlu aksiyon koreografileri ve tavizsiz karakterleriyle saf adrenalin.",
    gradient: "from-sky-950/60 to-slate-900/60",
  },
  {
    title: "The Penguin",
    image: "/images/penguin.jpg",
    tag: "Oz Cobb",
    quote: "Kimse sana hak ettiğini vermez, gidip kendin söküp alırsın.",
    note: "Gotham'ın yeraltı dünyasında geçen karanlık, sert ve oyunculuk dersi niteliğinde bir yükseliş hikayesi.",
    gradient: "from-purple-950/60 to-neutral-950/60",
  },
  {
    title: "True Detective",
    image: "/images/true-detective.jpg",
    tag: "Rust Cohle",
    quote: "Zaman düz bir çemberdir. Yaptığımız ve yapacağımız her şeyi tekrar tekrar yapacağız.",
    note: "Kasvetli güney gotiği atmosferi ve varoluşsal diyaloglarıyla polisiye türünün zirvesi.",
    gradient: "from-teal-950/60 to-stone-950/60",
  },
  {
    title: "Moon Knight",
    image: "/images/moonknight.jpg",
    tag: "Marc Spector / Steven Grant",
    quote: "Karanlıkla savaşmak için bazen kendi içindeki kaosu kabul etmen gerekir.",
    note: "Psikolojik gerilim ile mitolojik gizemi birleştiren karanlık anlatım.",
    gradient: "from-indigo-950/60 to-slate-950/60",
  },
];

const MOVIES_DATA = [
  {
    title: "The Lighthouse (2019)",
    image: "/images/lighthouse.jpg",
    tag: "Robert Eggers • Psikolojik Korku",
    quote: "Neden ağzından baklayı çıkardın, Tommy?",
    note: "35mm siyah-beyaz formatı, klostrofobik deniz feneri atmosferi ve mitolojik delilik sarmalıyla hipnotik bir sinema deneyimi.",
    gradient: "from-zinc-900/60 to-slate-950/60",
  },
  {
    title: "Drive (2011)",
    image: "/images/drive.jpg",
    tag: "Nicolas Winding Refn • Neo-Noir",
    quote: "Bu şehirde yüz bin tane sokak var. Güzergâhı bilmene gerek yok.",
    note: "Synthwave müzikleri, neon gece ışıkları ve sessizliğin içindeki ani şiddet patlamalarıyla modern bir neo-noir ikonu.",
    gradient: "from-fuchsia-950/60 to-slate-950/60",
  },
  {
    title: "The Fall (2006)",
    image: "/images/the-fall.jpg",
    tag: "Tarsem Singh • Görsel Şölen",
    quote: "Ruhumu kurtarmaya mı çalışıyorsun?",
    note: "Hiç CGI kullanılmadan dünyanın 20'den fazla ülkesinde çekilen, her karesi yağlı boya tablosu gibi duran görsel başyapıt.",
    gradient: "from-amber-950/60 to-red-950/60",
  },
  {
    title: "Bullet Train (2022)",
    image: "/images/bullet-train.jpg",
    tag: "David Leitch • Aksiyon / Kara Mizah",
    quote: "Hayatta tesadüf diye bir şey yoktur, her şey birbirine bağlıdır.",
    note: "Hızlı kurgusu, stilize dövüş sahneleri ve keskin diyaloglarıyla baştan sona temposu düşmeyen yüksek enerjili anlatım.",
    gradient: "from-rose-950/60 to-purple-950/60",
  },
  {
    title: "Project Hail Mary (2026)",
    image: "/images/project-hail-mary.jpg",
    tag: "Phil Lord & Christopher Miller • Bilim Kurgu",
    quote: "Dış hücre zarını nanometre ölçeğinde bir sondayla deldim!",
    note: "Güneş'in sönmesini engellemek için ışık yılları ötesine gönderilen bir astronotun bilim ve zekayla örülü uzay destanı.",
    gradient: "from-sky-950/60 to-indigo-950/60",
  },
  {
    title: "Hamnet (2025)",
    image: "/images/hamnet.jpg",
    tag: "Chloé Zhao • Tarihi Dram",
    quote: "Gerisi sessizlik.",
    note: "William Shakespeare'in oğlunun kaybı ve bu derin yasın ölümsüz Hamlet tragedyasına dönüşümünü şiirsel bir dille işleyen yapım.",
    gradient: "from-emerald-950/60 to-stone-950/60",
  },
  {
    title: "Gladiator (2000)",
    image: "/images/gladiator.jpg",
    tag: "Ridley Scott • Epik Tarih",
    quote: "Hayatta yaptıklarımız, sonsuzlukta yankılanır.",
    note: "Hans Zimmer'in unutulmaz müzikleri, Roma arenalarının ihtişamı ve onur mücadelesiyle sinema tarihinin en görkemli epiklerinden.",
    gradient: "from-amber-950/60 to-neutral-950/60",
  },
  {
    title: "I Swear (2025)",
    image: "/images/i-swear.jpg",
    tag: "Kirk Jones • Biyografik Dram",
    quote: "Kelimeler her zaman izin istemez.",
    note: "Tourette sendromu aktivisti John Davidson'ın gerçek yaşam öyküsünü mizah ve sarsıcı bir gerçekçilikle beyaz perdeye taşıyan yapım.",
    gradient: "from-teal-950/60 to-slate-950/60",
  },
  {
    title: "Baby Driver (2017)",
    image: "/images/baby-driver.jpg",
    tag: "Edgar Wright • Suç / Müzikal Ritim",
    quote: "Yavaş mıydı?",
    note: "Silah seslerinden araba viteslerine kadar her hareketin kulaklıktaki şarkıların ritmine milimetrik senkronlandığı kurgu harikası.",
    gradient: "from-red-950/60 to-zinc-950/60",
  },
  {
    title: "Jason Bourne (2002–2016)",
    image: "/images/jason-bourne.jpg",
    tag: "Paul Greengrass • Casusluk / Gerilim",
    quote: "Şuna bak. Sana neler feda ettirdiklerine bir bak.",
    note: "El kamerası tekniği, gerçekçi yakın dövüş koreografileri ve soğuk istihbarat oyunlarıyla modern aksiyon sinemasını değiştiren seri.",
    gradient: "from-slate-900/60 to-zinc-950/60",
  },
  {
    title: "Memento (2000)",
    image: "/images/memento.jpg",
    tag: "Christopher Nolan • Neo-Noir / Gizem",
    quote: "Kim olduğumuzu kendimize hatırlatmak için hepimizin aynalara ihtiyacı var.",
    note: "Sondan başa doğru akan ters kronolojik kurgusuyla izleyiciyi de kısa süreli hafıza kaybının içine hapseden dahi işi bulmaca.",
    gradient: "from-cyan-950/60 to-slate-950/60",
  },
  {
    title: "The Prestige (2006)",
    image: "/images/prestige.jpg",
    tag: "Christopher Nolan • Gizem / Gerilim",
    quote: "Dikkatli bakıyor musun?",
    note: "Takıntı, fedakarlık ve illüzyon sanatının karanlık bedeli üzerine kurulu; her izleyişte yeni ipuçları yakalatan kusursuz senaryo.",
    gradient: "from-indigo-950/60 to-zinc-950/60",
  },
  {
    title: "The Truman Show (1998)",
    image: "/images/truman-show.jpg",
    tag: "Peter Weir • Satirik Bilim Kurgu",
    quote: "Olur ya görüşemezsek; iyi günler, iyi akşamlar ve iyi geceler!",
    note: "Sahte bir mükemmelliğin içinden uyanıp gerçeğin kapısına yürümeyi anlatan, zamanının çok ötesinde bir medya ve özgürlük eleştirisi.",
    gradient: "from-sky-900/60 to-slate-950/60",
  },
  {
    title: "Pride & Prejudice (2005)",
    image: "/images/pride-prejudice.jpg",
    tag: "Joe Wright • Dönem Dramı",
    quote: "Beni bedenim ve ruhumla büyüledin.",
    note: "Dario Marianelli'nin piyano tınıları, sisli İngiliz kırları ve tek plan balo sahneleriyle zarafetin sinemadaki karşılığı.",
    gradient: "from-stone-900/60 to-emerald-950/60",
  },
  {
    title: "The Odyssey (2026)",
    image: "/images/the-odyssey.jpg",
    tag: "Christopher Nolan • Mitolojik Epik",
    quote: "Anlat bana Musa, o binbir türlü çare bilen adamı...",
    note: "Homeros'un ölümsüz destanını IMAX kameralar ve pratik efektlerle devasa bir sinema ölçeğine taşıyan mitolojik yolculuk.",
    gradient: "from-blue-950/60 to-slate-950/60",
  },
  {
    title: "Stalker (1979)",
    image: "/images/stalker.jpg",
    tag: "Andrei Tarkovsky • Sanat Sineması",
    quote: "İnsan doğduğunda zayıf ve esnektir; öldüğünde ise katı ve hissizdir.",
    note: "Yasak 'Bölge'ye yapılan metafizik yolculuk üzerinden inanç, arzu ve insan ruhunun derinliklerini sorgulayan şiirsel başyapıt.",
    gradient: "from-stone-950/60 to-amber-950/60",
  },
  {
    title: "Oldboy (2003)",
    image: "/images/oldboy.jpg",
    tag: "Park Chan-wook • Kore Sineması",
    quote: "Gül, dünya da seninle gülsün. Ağla, tek başına ağlarsın.",
    note: "Tek plan çekiçli koridor sahnesi, operatik intikam trajedisi ve sarsıcı finaliyle dünya sinemasının en çarpıcı örneklerinden.",
    gradient: "from-red-950/60 to-neutral-950/60",
  },
  {
    title: "Mulholland Drive (2001)",
    image: "/images/mulholland-drive.jpg",
    tag: "David Lynch • Sürreal Gizem",
    quote: "Sessizlik.",
    note: "Hollywood rüyası ile kabus arasındaki sınırı eriten, bilinçaltının mantığıyla işleyen hipnotik ve gizemli başyapıt.",
    gradient: "from-purple-950/60 to-black/60",
  },
  {
    title: "No Country for Old Men (2007)",
    image: "/images/no-country.jpg",
    tag: "Coen Kardeşler • Neo-Western",
    quote: "Yazı tura atışında şimdiye kadar kaybettiğin en büyük şey neydi?",
    note: "Neredeyse hiç film müziği kullanmadan saf gerilim yaratan, kader ve kaçınılmazlık üzerine soğukkanlı bir başyapıt.",
    gradient: "from-amber-950/60 to-zinc-950/60",
  },
  {
    title: "Whiplash (2014)",
    image: "/images/whiplash.jpg",
    tag: "Damien Chazelle • Müzik / Psikolojik Dram",
    quote: "İngilizcede 'aferin' kadar zararlı iki kelime daha yoktur.",
    note: "Mükemmeliyetçilik takıntısı ve sınırları zorlayan disiplin üzerine kurulu, son 10 dakikası nefes kestiren ritim şöleni.",
    gradient: "from-yellow-950/60 to-black/60",
  },
  {
    title: "In Bruges (2008)",
    image: "/images/inbruges.jpg",
    tag: "Martin McDonagh • Kara Komedi",
    quote: "Belki de cehennem budur; sonsuza dek Bruges'de kalmak.",
    note: "Orta Çağ masal şehri Bruges fonunda suç, vicdan ve keskin İrlanda mizahını ustalıkla harmanlayan kült yapım.",
    gradient: "from-indigo-950/60 to-amber-950/60",
  },
  {
    title: "Good Will Hunting (1997)",
    image: "/images/good-will-hunting.jpg",
    tag: "Gus Van Sant • Dram",
    quote: "Senin suçun değil evlat. Senin suçun değil.",
    note: "Deha, duygusal duvarlar ve insanın kendi potansiyeliyle yüzleşmesi üzerine yazılmış en samimi senaryolardan biri.",
    gradient: "from-amber-950/60 to-stone-900/60",
  },
  {
    title: "The Banshees of Inisherin (2022)",
    image: "/images/banshees.jpg",
    tag: "Martin McDonagh • Kara Mizah / Dram",
    quote: "İyi biri olmak, geriye kalan her şeyden daha önemlidir.",
    note: "Küçük bir İrlanda adasında aniden biten bir dostluk üzerinden yalnızlık, kalıcılık ve inatçılığı işleyen sarsıcı hikaye.",
    gradient: "from-emerald-950/60 to-slate-900/60",
  },
  {
    title: "Dune: Part Two (2024)",
    image: "/images/dune.jpg",
    tag: "Denis Villeneuve • Epik Bilim Kurgu",
    quote: "Korku akıl katilidir. Korkunun üzerimden ve içimden geçmesine izin vereceğim.",
    note: "Anıtsal ses tasarımı, çöl sinematografisi ve mesih mitinin karanlık yüzünü işleyen modern bilim kurgu klasiği.",
    gradient: "from-orange-950/60 to-stone-950/60",
  },
  {
    title: "The Matrix (1999)",
    image: "/images/matrix.jpg",
    tag: "Wachowski Kardeşler • Bilim Kurgu",
    quote: "Yolu bilmekle o yolda yürümek arasında fark vardır.",
    note: "Felsefi alt metni, cyberpunk estetiği ve görsel efekt devrimiyle sinema tarihini ikiye bölen başyapıt.",
    gradient: "from-green-950/60 to-black/60",
  },
];

const FORTUNE_MESSAGES = [
  "Beklediğin haber, tam da umudunu kestiğin anda gelebilir.",
  "Küçük bir cesaret, büyük bir değişimin ilk adımı olacak.",
  "Bu yıl emeğinin göründüğünü ve değer gördüğünü hissedeceksin.",
  "Yeni bir kapı açılıyor; içeri girmekten korkma.",
  "Güzel bir tesadüf, sıradan bir gününü unutulmaz yapacak.",
  "Sabırla büyüttüğün bir hayal filiz vermeye hazırlanıyor.",
  "Kendine ayırdığın zaman, bu yılın en güzel yatırımı olacak.",
  "Bir dostunun sözü sana ihtiyacın olan gücü verecek.",
  "Yolun açık, şansın bol, zihnin sakin olsun.",
  "Bu yıl yeni bir beceri öğrenecek ve kendinle gurur duyacaksın.",
  "Karşına çıkan fırsat, hazır olduğunu fark etmeni sağlayacak.",
  "Güzel şeyler bazen yavaş gelir; sen yolundan dönme.",
  "Bir kahve, güzel bir sohbet ve içten bir kahkaha seni bekliyor.",
  "Maddi anlamda daha güvende hissedeceğin adımlar atacaksın.",
  "Uzun zamandır istediğin bir yere gitmek bu yıl gerçek olabilir.",
  "Kendini başkalarıyla değil, dünkü halinle kıyasla; ilerliyorsun.",
  "2027'de kalbini yoran şeyler azalsın, heyecan veren şeyler çoğalsın.",
  "Doğru zamanda doğru yerde olacağın güzel bir karşılaşma var.",
  "Bir konuda vereceğin karar sana beklediğinden fazla özgürlük getirecek.",
  "Bu yıl daha çok gezecek, daha çok görecek, daha çok biriktireceksin.",
  "İçin rahat olsun; her şeyi aynı anda çözmek zorunda değilsin.",
  "Güzel bir başlangıç için mükemmel zamanı bekleme. Şimdi değerli.",
  "Sevdiklerinle paylaştığın sofraların ve anıların bol olsun.",
  "Bir zamanlar uzak gelen hedef, bu yıl planlarının içine girecek.",
  "Kendine verdiğin sözleri tutacağın güçlü bir yıl seni bekliyor.",
  "Şans, hazırlıkla buluştuğunda güzel hikayeler yazar.",
  "Bu yıl daha az endişe, daha çok merak ve daha çok huzur diliyorum.",
  "Yorulduğunda dur; vazgeçmek zorunda değilsin.",
  "Güzel bir mesaj veya telefon, yüzünde kocaman bir tebessüm bırakacak.",
  "2027 sana sağlık, bereket, sevgi ve kendin olabildiğin bir hayat getirsin.",
];

// Pikap ve şans kurabiyesi
const MusicAndFortuneDeck = ({ soundFx, availableCount, ...player }) => {
  const [fortuneIndex, setFortuneIndex] = useState(-1);

  const openFortune = () => {
    playClickSound(soundFx);
    let next = Math.floor(Math.random() * FORTUNE_MESSAGES.length);
    if (next === fortuneIndex) next = (next + 1) % FORTUNE_MESSAGES.length;
    setFortuneIndex(next);
  };

  return (
    <div id="tour-tree-card">
      <RecordConsole {...player} countText={`arşivde ${availableCount} parça`}>
        {fortuneIndex >= 0 && (
          <motion.p
            key={fortuneIndex}
            className="fortune"
            initial={{ opacity: 0, y: -8, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            aria-live="polite"
          >
            {FORTUNE_MESSAGES[fortuneIndex]}
          </motion.p>
        )}
        <button type="button" className="fortune-btn" onClick={openFortune}>
          {fortuneIndex >= 0 ? "Bir kurabiye daha kır" : "Şans kurabiyesi kır"}
        </button>
      </RecordConsole>
    </div>
  );
};

const WORD_ANSWERS = [
  "DENİZ", "KİTAP", "DÜNYA", "ŞEHİR", "YOLCU", "BULUT", "BAHAR", "KUMRU", "KEDER", "NEFES",
  "ORMAN", "KAHVE", "SABAH", "GÜLÜŞ", "GÜNEŞ", "MASAL", "SEVGİ", "DURAK", "BİLGİ", "KUZEY",
  "YILDIZ", "YAĞMUR", "RÜZGAR", "KALEM", "ÇİÇEK", "DENGE", "UMUT", "ZAMAN", "HAYAL", "DOST",
].filter((w) => w.length === 5);

const WordGuessGame = () => {
  const [answer, setAnswer] = useState(
    () => WORD_ANSWERS[Math.floor(Math.random() * WORD_ANSWERS.length)]
  );
  const [guesses, setGuesses] = useState([]);
  const [current, setCurrent] = useState("");
  const [notice, setNotice] = useState("5 harfli herhangi bir Türkçe kelime yazıp tahmin et.");
  const [finished, setFinished] = useState(false);
  const [round, setRound] = useState(0);

  const keyStatus = {};
  guesses.forEach((g) =>
    [...g].forEach((ch, i) => {
      const status = ch === answer[i] ? "correct" : answer.includes(ch) ? "present" : "absent";
      const priority = { absent: 1, present: 2, correct: 3 };
      if (!keyStatus[ch] || priority[status] > priority[keyStatus[ch]]) keyStatus[ch] = status;
    })
  );

  const submit = () => {
    if (finished) return;
    if (current.length !== 5) {
      setNotice("Lütfen 5 harf tamamla.");
      return;
    }

    const next = [...guesses, current];
    setGuesses(next);
    setCurrent("");

    if (current === answer) {
      setFinished(true);
      setNotice(`Tebrikler! ${next.length} denemede "${answer}" kelimesini buldun.`);
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.6 },
      });
    } else if (next.length === 6) {
      setFinished(true);
      setNotice(`Bu turun kelimesi "${answer}" idi. Tekrar oynamak ister misin?`);
    } else {
      setNotice(
        current
          .split("")
          .map((c, i) => (c === answer[i] ? "🟩" : answer.includes(c) ? "🟨" : "⬛"))
          .join(" ")
      );
    }
  };

  const addLetter = (ch) => {
    if (!finished && current.length < 5) {
      setCurrent((v) => v + ch);
    }
  };
  const removeLetter = () => {
    if (!finished) {
      setCurrent((v) => v.slice(0, -1));
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Enter") {
        e.preventDefault();
        submit();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        removeLetter();
      } else if (/^[a-zA-ZçğıİöşüÇĞÖŞÜ]$/.test(e.key)) {
        const upperTr = e.key.toLocaleUpperCase("tr-TR");
        if (upperTr.length === 1) addLetter(upperTr);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const reset = () => {
    setAnswer(WORD_ANSWERS[Math.floor(Math.random() * WORD_ANSWERS.length)]);
    setGuesses([]);
    setCurrent("");
    setFinished(false);
    setNotice("Yeni 5 harfli kelime hazır. Bol şans!");
    setRound((v) => v + 1);
  };

  const rows = Array.from({ length: 6 }, (_, r) =>
    r < guesses.length ? guesses[r] : r === guesses.length ? current : ""
  );
  const statusFor = (word, i) =>
    word[i] === answer[i] ? "correct" : answer.includes(word[i]) ? "present" : "absent";

  const keyboard = [
    ["E", "R", "T", "Y", "U", "I", "O", "P", "Ğ", "Ü"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ş", "İ"],
    ["Z", "C", "V", "B", "N", "M", "Ö", "Ç"],
  ];

  return (
    <div className="real-card glass-text mx-auto w-full max-w-xl rounded-3xl p-4 text-white sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold tracking-[.25em] text-violet-300">
            FARUK OS • KELİME OYUNU
          </span>
          <h3 className="mt-1 text-2xl font-bold">5 Harf</h3>
          <p className="mt-1 text-xs text-white/90">İstediğin 5 harfli Türkçe kelimeyi yazabilirsin.</p>
        </div>
        <div className="rounded-2xl border border-white/35 bg-black/35 px-3 py-2 text-center">
          <div className="text-xl font-bold tabular-nums">{Math.max(0, 6 - guesses.length)}</div>
          <div className="text-[9px] uppercase tracking-wider text-white/80">Kalan hak</div>
        </div>
      </div>

      <div
        className="mx-auto grid w-full max-w-[310px] grid-cols-5 gap-1.5 sm:gap-2"
        aria-label="Kelime tahmin tahtası"
      >
        {rows.map((word, r) => (
          <React.Fragment key={`${round}-${r}`}>
            {Array.from({ length: 5 }, (_, i) => {
              const filled = !!word[i];
              const locked = r < guesses.length;
              const status = locked ? statusFor(word, i) : "empty";
              return (
                <div
                  key={i}
                  className={`flex aspect-square items-center justify-center rounded-lg border text-xl font-black sm:rounded-xl sm:text-2xl ${
                    status === "correct"
                      ? "border-emerald-300/80 bg-emerald-500/85"
                      : status === "present"
                      ? "border-amber-300/80 bg-amber-500/85"
                      : status === "absent"
                      ? "border-white/30 bg-black/50 text-white/75"
                      : "border-white/35 bg-white/5"
                  } ${filled && !locked ? "border-violet-300/90 bg-violet-500/30" : ""}`}
                >
                  {word[i] || ""}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>

      <p
        aria-live="polite"
        className="my-4 min-h-10 rounded-xl border border-white/30 bg-black/35 px-3 py-2 text-center text-xs leading-6 text-white"
      >
        {notice}
      </p>

      <div className="mx-auto w-full max-w-[440px] space-y-1.5">
        {keyboard.map((row, i) => (
          <div key={i} className="flex justify-center gap-1">
            {row.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => addLetter(ch)}
                className={`h-10 min-w-0 flex-1 rounded-md border border-white/30 text-xs font-bold cursor-pointer sm:h-11 ${
                  keyStatus[ch] === "correct"
                    ? "bg-emerald-500/85 text-white"
                    : keyStatus[ch] === "present"
                    ? "bg-amber-500/85 text-white"
                    : keyStatus[ch] === "absent"
                    ? "bg-black/50 text-white/50"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {ch}
              </button>
            ))}
            {i === 2 && (
              <>
                <button
                  type="button"
                  onClick={removeLetter}
                  className="rounded-md border border-white/30 bg-white/10 px-2.5 text-[11px] font-bold cursor-pointer hover:bg-white/20"
                >
                  ⌫
                </button>
                <button
                  type="button"
                  onClick={submit}
                  className="rounded-md border border-violet-300/60 bg-violet-500/85 px-2.5 text-[11px] font-bold cursor-pointer hover:bg-violet-500"
                >
                  GİR
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      {finished && (
        <button
          type="button"
          onClick={reset}
          className="mt-5 w-full rounded-xl border border-violet-300/60 bg-violet-500/85 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-500 cursor-pointer"
        >
          Yeni Kelime Oyna ↻
        </button>
      )}
      <p className="mt-4 text-center text-[10px] text-white/85">
        Yeşil: doğru harf ve yer • Sarı: kelimede var • Gri: kelimede yok
      </p>
    </div>
  );
};

const SnowfallCanvas = ({ boostSnow }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animId;
    let drawn = false;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const baseCount = width < 640 ? 26 : 70;
    const count = boostSnow ? baseCount * 2 : baseCount;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.4,
      speedY: (0.6 + Math.random() * 1.4) * (boostSnow ? 1.55 : 1),
      drift: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.55,
    }));

    const render = () => {
      animId = requestAnimationFrame(render);
      const visible = window.scrollY < height * 1.6;
      if (!visible && !drawn) return;
      ctx.clearRect(0, 0, width, height);
      drawn = visible;
      if (!visible) return;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.drift += 0.015;
        f.x += Math.sin(f.drift) * (boostSnow ? 0.9 : 0.45);

        if (f.y > height) {
          f.y = -5;
          f.x = Math.random() * width;
        }
        if (f.x > width) f.x = 0;
        if (f.x < 0) f.x = width;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      }
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [boostSnow]);

  return <canvas ref={canvasRef} className="fixed inset-0 z-[5] pointer-events-none block" />;
};

const HorizontalMediaCarousel = ({ items, accentColor = "emerald" }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const amount = direction === "left" ? -340 : 340;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="mb-3 flex items-center justify-between">
        <span className="glass-text text-xs text-white/95">
          Sağa kaydırarak veya okları kullanarak gezebilirsin → ({items.length} Yapım)
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="rounded-xl border border-white/40 bg-white/10 p-2 text-white transition hover:bg-white/20 cursor-pointer"
            title="Sola Kaydır"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="rounded-xl border border-white/40 bg-white/10 p-2 text-white transition hover:bg-white/20 cursor-pointer"
            title="Sağa Kaydır"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: "thin" }}
      >
        {items.map((item) => (
          <div
            key={item.title}
            className="real-card glass-text snap-start shrink-0 w-[85vw] sm:w-[370px] flex flex-col justify-between overflow-hidden rounded-2xl text-white"
          >
            <div>
              <div className={`relative h-52 w-full bg-gradient-to-br ${item.gradient}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span
                  className={`absolute top-3 left-3 rounded-full border border-white/35 bg-black/55 px-3 py-1 text-xs font-semibold ${
                    accentColor === "emerald" ? "text-emerald-300" : "text-indigo-300"
                  }`}
                >
                  {item.tag}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-white">{item.title}</h3>

                <blockquote
                  className={`mt-3 rounded-xl border-l-4 ${
                    accentColor === "emerald" ? "border-emerald-400" : "border-indigo-400"
                  } border border-white/25 bg-black/30 p-3 text-xs sm:text-sm italic text-white`}
                >
                  <Quote className="inline h-3.5 w-3.5 mr-1.5 opacity-75" />
                  "{item.quote}"
                </blockquote>

                <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-white/95">
                  {item.note}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const InstagramMovieFeed = ({ items, soundFx }) => {
  const [likedMovies, setLikedMovies] = useState(() => {
    try {
      const saved = window.localStorage.getItem("farukos-liked-movies");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [heartBurst, setHeartBurst] = useState(null);
  const [copiedQuote, setCopiedQuote] = useState(null);
  const [activeFilter, setActiveFilter] = useState("Tümü");

  useEffect(() => {
    try {
      window.localStorage.setItem("farukos-liked-movies", JSON.stringify(likedMovies));
    } catch {}
  }, [likedMovies]);

  const toggleLike = (title, forceLike = false) => {
    playClickSound(soundFx);
    setLikedMovies((prev) => ({
      ...prev,
      [title]: forceLike ? true : !prev[title],
    }));
    if (forceLike) {
      setHeartBurst(title);
      setTimeout(() => setHeartBurst(null), 650);
    }
  };

  const handleCopyQuote = (title, quote) => {
    playClickSound(soundFx);
    navigator.clipboard?.writeText(`"${quote}" — ${title}`);
    setCopiedQuote(title);
    setTimeout(() => setCopiedQuote(null), 1800);
  };

  const filterOptions = ["Tümü", "Favorilerim", "Nolan", "Bilim Kurgu", "Gizem / Gerilim"];

  const filteredItems = items.filter((item) => {
    if (activeFilter === "Tümü") return true;
    if (activeFilter === "Favorilerim") return !!likedMovies[item.title];
    if (activeFilter === "Nolan") return item.tag.includes("Christopher Nolan");
    if (activeFilter === "Bilim Kurgu") return item.tag.includes("Bilim Kurgu");
    if (activeFilter === "Gizem / Gerilim")
      return item.tag.includes("Gizem") || item.tag.includes("Gerilim") || item.tag.includes("Korku");
    return true;
  });

  return (
    <div className="mx-auto max-w-xl space-y-5 pb-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {filterOptions.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playClickSound(soundFx);
                setActiveFilter(cat);
              }}
              className={`glass-text rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                activeFilter === cat
                  ? "border border-indigo-300/70 bg-indigo-500/35 text-white shadow"
                  : "border border-white/25 bg-white/10 text-white/90 hover:bg-white/20"
              }`}
            >
              {cat}
              {cat === "Favorilerim" && Object.values(likedMovies).filter(Boolean).length > 0 && (
                <span className="ml-1.5 rounded-full bg-rose-500/85 px-1.5 py-0.2 text-[10px]">
                  {Object.values(likedMovies).filter(Boolean).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <a
          href="https://boxd.it/nouvT"
          target="_blank"
          rel="noreferrer"
          className="glass-text inline-flex items-center gap-1.5 rounded-full border border-indigo-300/50 bg-indigo-500/35 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500/60"
        >
          <span>Letterboxd</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {filteredItems.length === 0 ? (
        <div className="real-card glass-text rounded-3xl p-8 text-center text-sm text-white">
          Henüz favorilediğin film yok. Kartlara çift tıklayarak veya kalbe basarak ekleyebilirsin.
        </div>
      ) : (
        filteredItems.map((item, idx) => {
          const isLiked = !!likedMovies[item.title];
          return (
            <article
              key={item.title}
              className="real-card glass-text overflow-hidden rounded-3xl text-white transition-all duration-300"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/20">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-indigo-300/55 bg-indigo-500/30 text-xs font-bold text-indigo-100">
                    {idx + 1}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-white">{item.title}</h3>
                    <p className="truncate text-[11px] text-white/85">{item.tag}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-white/90">
                  Arşiv #{idx + 1}
                </span>
              </div>

              <div
                onDoubleClick={() => toggleLike(item.title, true)}
                className={`relative aspect-[16/10] w-full cursor-pointer select-none overflow-hidden bg-gradient-to-br ${item.gradient}`}
                title="Beğenmek için çift tıkla"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                <AnimatePresence>
                  {heartBurst === item.title && (
                    <motion.div
                      initial={{ scale: 0.3, opacity: 0 }}
                      animate={{ scale: 1.2, opacity: 1 }}
                      exit={{ scale: 1.5, opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    >
                      <Heart className="h-20 w-20 fill-rose-500 text-rose-400 drop-shadow-2xl" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between px-4 pt-3 pb-1">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleLike(item.title)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold transition hover:bg-white/20 cursor-pointer"
                  >
                    <Heart
                      className={`h-4 w-4 transition ${
                        isLiked ? "fill-rose-500 text-rose-500 scale-110" : "text-white"
                      }`}
                    />
                    <span>{isLiked ? "Beğenildi" : "Beğen"}</span>
                  </button>

                  <button
                    onClick={() => handleCopyQuote(item.title, item.quote)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/20 cursor-pointer"
                  >
                    {copiedQuote === item.title ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                        <span className="text-emerald-200">Replik Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Repliği Kopyala</span>
                      </>
                    )}
                  </button>
                </div>

                <span className="text-[10px] text-white/80">Beğenmek için çift tıkla</span>
              </div>

              <div className="px-4 pb-4 pt-2 space-y-2.5">
                <blockquote className="rounded-xl border-l-4 border-indigo-400 border border-white/20 bg-black/30 px-3 py-2 text-xs sm:text-sm italic text-white">
                  <Quote className="inline h-3.5 w-3.5 mr-1.5 opacity-75" />
                  "{item.quote}"
                </blockquote>

                <p className="text-xs sm:text-sm leading-relaxed text-white">
                  <span className="font-bold text-white mr-1.5">farukkocer</span>
                  {item.note}
                </p>
              </div>
            </article>
          );
        })
      )}
    </div>
  );
};

export default function App() {
  const [entered, setEntered] = useState(false);
  const [activeFolder, setActiveFolder] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [now, setNow] = useState(new Date());
  const [themeMode, setThemeMode] = useState("night");
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [availableTracks, setAvailableTracks] = useState(PLAYLIST_TRACKS);
  const [currentTrack, setCurrentTrack] = useState(
    () => PLAYLIST_TRACKS[Math.floor(Math.random() * PLAYLIST_TRACKS.length)]
  );
  const [soundFx] = useState(true);

  const [islandOpen, setIslandOpen] = useState(false);
  const [boostSnow, setBoostSnow] = useState(false);
  const [zenMode, setZenMode] = useState(false);

  const [gravityMode, setGravityMode] = useState(false);
  const [initialPhysicsRects, setInitialPhysicsRects] = useState([]);
  const folderCardRefs = useRef([]);

  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightQuery, setSpotlightQuery] = useState("");
  const [randomPick, setRandomPick] = useState(null);

  const [musicFilter, setMusicFilter] = useState("Tümü");
  const [musicSearch, setMusicSearch] = useState("");
  const [copiedMail, setCopiedMail] = useState(false);

  const [noteText, setNoteText] = useState("");
  const [noteStatus, setNoteStatus] = useState("idle");
  const [noteErrorMsg, setNoteErrorMsg] = useState("");

  const availableTracksRef = useRef(availableTracks);
  availableTracksRef.current = availableTracks;
  const pageLenisRef = useRef(null);
  const howlRef = useRef(null);
  const soundIdRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const modalScrollRef = useRef(null);
  const modalContentRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const detectAvailableTracks = async () => {
      const checks = await Promise.all(
        PLAYLIST_TRACKS.map(async (track) => {
          try {
            const res = await fetch(track.src, { method: "HEAD" });
            const contentType = res.headers.get("content-type") || "";
            if (res.ok && !contentType.includes("text/html")) {
              return track;
            }
            return null;
          } catch {
            return null;
          }
        })
      );

      if (cancelled) return;
      const valid = checks.filter(Boolean);
      if (valid.length > 0) {
        setAvailableTracks(valid);
        // Çalan şarkıyı bölme; yalnızca seçili dosya yoksa değiştir
        setCurrentTrack((cur) =>
          valid.some((t) => t.id === cur.id) ? cur : valid[Math.floor(Math.random() * valid.length)]
        );
      }
    };

    detectAvailableTracks();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (fadeTimerRef.current) {
      clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    if (howlRef.current) {
      howlRef.current.unload();
      howlRef.current = null;
      soundIdRef.current = null;
    }

    const sound = new Howl({
      src: [currentTrack.src],
      volume: 0.35,
      html5: true,
      preload: "metadata",
      onend: () => {
        const list = availableTracksRef.current;
        if (list.length <= 1) {
          soundIdRef.current = sound.play();
          return;
        }
        const curIdx = list.findIndex((t) => t.id === currentTrack.id);
        setCurrentTrack(list[(curIdx + 1) % list.length]);
      },
    });
    howlRef.current = sound;

    if (musicPlaying) {
      const id = sound.play();
      soundIdRef.current = id;
      sound.volume(0.12, id);
      if (sound.playing(id)) {
        sound.fade(0.12, 0.35, 650, id);
      } else {
        sound.once("play", () => sound.fade(0.12, 0.35, 650, id), id);
      }
    }

    return () => {
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      sound.unload();
    };
  }, [currentTrack]);

  useEffect(() => {
    if (entered && !zenMode && !gravityMode) {
      gsap.fromTo(
        ".desktop-folder-card",
        { y: 22, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }
  }, [entered, zenMode, gravityMode]);

  useEffect(() => {
    if (!activeFolder || activeFolder.id === "terminal") return;
    if (!modalScrollRef.current || !modalContentRef.current) return;

    const lenis = new Lenis({
      wrapper: modalScrollRef.current,
      content: modalContentRef.current,
      duration: 1.05,
      smoothWheel: true,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [activeFolder, activeTab]);

  // Masaüstünde yumuşak kaydırma; telefonda tarayıcının kendi kaydırması en akıcısı
  useEffect(() => {
    if (!entered) return;
    const fine = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    if (!fine) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    pageLenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      pageLenisRef.current = null;
    };
  }, [entered]);

  const scrollLocked = !entered || !!activeFolder || spotlightOpen || gravityMode;
  useEffect(() => {
    document.documentElement.classList.toggle("kilit", scrollLocked);
    if (scrollLocked) pageLenisRef.current?.stop();
    else pageLenisRef.current?.start();
    return () => document.documentElement.classList.remove("kilit");
  }, [scrollLocked]);

  const scrollToProjects = (index = 0) => {
    playClickSound(soundFx);
    const el = document.querySelector([".s-sera", ".s-iot", ".s-os"][index]);
    if (!el) return;
    if (pageLenisRef.current) pageLenisRef.current.scrollTo(el, { duration: 2 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  // İpucu ilk kaydırmada kaybolur
  const [scrolledOnce, setScrolledOnce] = useState(false);
  useEffect(() => {
    if (!entered || scrolledOnce) return;
    const onScroll = () => {
      if (window.scrollY > 60) setScrolledOnce(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [entered, scrolledOnce]);

  const getProgress = useCallback(() => {
    const sound = howlRef.current;
    const duration = sound?.duration() || 0;
    const seek = sound?.seek();
    return duration && typeof seek === "number" ? Math.min(1, seek / duration) : 0;
  }, []);

  const actionsRef = useRef({});
  const openFromWorld = useCallback((id) => actionsRef.current.open(id), []);
  const selectFromWorld = useCallback((track) => actionsRef.current.select(track), []);

  useEffect(() => {
    document.title = "Faruk OS — Kişisel Dijital Masaüstü";
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const next = new Date();
      // Sayfa her saniye değil, yalnızca dakika değişince yenilensin
      setNow((prev) => (prev.getMinutes() === next.getMinutes() ? prev : next));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem("farukos-theme-v2");
      if (savedTheme === "day" || savedTheme === "night") {
        setThemeMode(savedTheme);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("farukos-theme-v2", themeMode);
    } catch {}
  }, [themeMode]);

  useEffect(() => {
    const onGlobalKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        playClickSound(soundFx);
        setSpotlightOpen((v) => !v);
        setSpotlightQuery("");
        return;
      }

      if (event.key === "Escape") {
        if (spotlightOpen) setSpotlightOpen(false);
        else if (islandOpen) setIslandOpen(false);
        else if (activeFolder) closeFolder();
        else if (gravityMode) setGravityMode(false);
        return;
      }

      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || activeFolder?.id === "terminal") return;

      if (!activeFolder && !spotlightOpen && entered && /^[1-9]$/.test(event.key)) {
        const idx = Number(event.key) - 1;
        if (FOLDERS[idx]) openFolder(FOLDERS[idx]);
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [activeFolder, islandOpen, spotlightOpen, entered, soundFx, gravityMode]);

  const startMusicSmoothly = (from = 0.12, fadeMs = 850) => {
    const sound = howlRef.current;
    if (!sound) return;
    if (fadeTimerRef.current) {
      clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    if (soundIdRef.current !== null && sound.playing(soundIdRef.current)) {
      const cur = sound.volume(soundIdRef.current);
      sound.fade(cur, 0.35, 450, soundIdRef.current);
      setMusicPlaying(true);
      return;
    }

    const id = sound.play();
    soundIdRef.current = id;
    sound.volume(from, id);
    if (sound.playing(id)) {
      sound.fade(from, 0.35, fadeMs, id);
    } else {
      sound.once(
        "play",
        () => {
          sound.fade(from, 0.35, fadeMs, id);
        },
        id
      );
    }
    setMusicPlaying(true);
  };

  const stopMusicSmoothly = () => {
    const sound = howlRef.current;
    if (!sound) return;
    if (fadeTimerRef.current) {
      clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    const id = soundIdRef.current;
    if (id !== null && sound.playing(id)) {
      const cur = sound.volume(id);
      sound.fade(cur, 0, 320, id);
      fadeTimerRef.current = setTimeout(() => {
        sound.pause(id);
      }, 340);
    } else {
      sound.pause();
    }
    setMusicPlaying(false);
  };

  const switchToNextTrack = () => {
    playClickSound(soundFx);
    if (availableTracks.length <= 1) {
      startMusicSmoothly();
      return;
    }
    const curIdx = availableTracks.findIndex((t) => t.id === currentTrack.id);
    const nextIdx = (curIdx + 1) % availableTracks.length;
    setMusicPlaying(true);
    setCurrentTrack(availableTracks[nextIdx]);
  };

  const switchToPrevTrack = () => {
    playClickSound(soundFx);
    if (availableTracks.length <= 1) {
      startMusicSmoothly();
      return;
    }
    const curIdx = availableTracks.findIndex((t) => t.id === currentTrack.id);
    const prevIdx = (curIdx - 1 + availableTracks.length) % availableTracks.length;
    setMusicPlaying(true);
    setCurrentTrack(availableTracks[prevIdx]);
  };

  const selectSpecificTrack = (track) => {
    playClickSound(soundFx);
    setMusicPlaying(true);
    setCurrentTrack(track);
  };

  const rememberMusic = (on) => {
    try {
      window.localStorage.setItem("farukos-muzik", on ? "acik" : "kapali");
    } catch {}
  };

  const handleEnterSystem = (silent) => {
    setEntered(true);
    let mutedBefore = false;
    try {
      mutedBefore = window.localStorage.getItem("farukos-muzik") === "kapali";
    } catch {}
    if (silent || mutedBefore) return;
    playNeedleDrop();
    startMusicSmoothly(0, 4500);
  };

  const toggleMusic = () => {
    playClickSound(soundFx);
    rememberMusic(!musicPlaying);
    if (musicPlaying) {
      stopMusicSmoothly();
    } else {
      playNeedleDrop();
      startMusicSmoothly();
    }
  };

  const activateGravity = () => {
    playClickSound(soundFx);
    setIslandOpen(false);
    setSpotlightOpen(false);
    setActiveFolder(null);
    setZenMode(false);
    if (pageLenisRef.current) pageLenisRef.current.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);

    requestAnimationFrame(() => {
      const rects = DESKTOP_ITEMS.map((_, i) => {
        const el = folderCardRefs.current[i];
        if (el) {
          const r = el.getBoundingClientRect();
          return { left: r.left, top: r.top, width: Math.min(r.width || 125, 170), height: Math.min(r.height || 125, 130) };
        }
        return {
          left: 60 + (i % 5) * 140,
          top: 250 + Math.floor(i / 5) * 140,
          width: 125,
          height: 125,
        };
      });
      setInitialPhysicsRects(rects);
      setGravityMode(true);
    });
  };

  const startSystemTour = () => {
    playClickSound(soundFx);
    setIslandOpen(false);
    setZenMode(false);
    setGravityMode(false);

    if (pageLenisRef.current) pageLenisRef.current.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);

    setTimeout(async () => {
      const [{ driver }] = await Promise.all([import("driver.js"), import("driver.js/dist/driver.css")]);
      const tour = driver({
        showProgress: true,
        nextBtnText: "İleri →",
        prevBtnText: "← Geri",
        doneBtnText: "Bitti",
        steps: [
          {
            element: "#tour-island",
            popover: {
              title: "Dinamik Kontrol Merkezi",
              description:
                "Buradan tipi modunu, 2D yerçekimi fiziğini, rastgele film/müzik önerisini ve arka plan müziğini yönetebilirsin.",
            },
          },
          {
            element: "#tour-spotlight",
            popover: {
              title: "Spotlight Hızlı Arama (Ctrl + K)",
              description:
                "Klavyeden Ctrl+K yaparak tüm filmler, sanatçılar ve klasörler arasında anında arama yapabilirsin.",
            },
          },
          {
            element: "#tour-tree-card",
            popover: {
              title: "Plak Çalar & Şans Kurabiyesi",
              description:
                "Plağa veya kontrollere basarak 40+ şarkılık arşivde gezinebilir, alttan şans kurabiyeni kırabilirsin.",
            },
          },
          {
            element: "#tour-folders",
            popover: {
              title: "Uygulamalar, Terminal & 2D Yerçekimi",
              description:
                "Kariyerim, sinema akışım, müzik arşivim, kelime oyunu, Terminal ve masaüstündeki Yerçekimi (2D Fizik) butonu burada!",
            },
          },
        ],
      });
      tour.drive();
    }, 150);
  };

  const handleDesktopItemClick = (item) => {
    if (!item) return;
    if (item.isGravityAction) {
      activateGravity();
      return;
    }
    openFolder(item);
  };

  const openFolder = (folder) => {
    if (!folder || folder.isGravityAction) return;
    playClickSound(soundFx);
    window.location.hash = folder.id;
    setActiveFolder(folder);
    setActiveTab(0);
    setIslandOpen(false);
    setSpotlightOpen(false);
  };

  const closeFolder = () => {
    playClickSound(soundFx);
    window.history.pushState("", document.title, window.location.pathname);
    setActiveFolder(null);
  };

  actionsRef.current = {
    open: (id) => openFolder(FOLDERS.find((f) => f.id === id)),
    select: selectSpecificTrack,
  };

  const pickRandomSuggestion = () => {
    playClickSound(soundFx);
    const isMovie = Math.random() > 0.45;
    if (isMovie) {
      const m = MOVIES_DATA[Math.floor(Math.random() * MOVIES_DATA.length)];
      setRandomPick({ type: "Film Önerisi", title: m.title, detail: m.tag, folderId: "filmler" });
    } else {
      const a = MUSIC_DATA[Math.floor(Math.random() * MUSIC_DATA.length)];
      setRandomPick({
        type: "Sanatçı Önerisi",
        title: a.artist,
        detail: `${a.genre} • ${a.songs[0]}`,
        folderId: "muzikler",
      });
    }
  };

  const handleCopyMail = () => {
    playClickSound(soundFx);
    navigator.clipboard?.writeText("kocerfaruk27@gmail.com");
    setCopiedMail(true);
    setTimeout(() => setCopiedMail(false), 2200);
  };

  const handleSendNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    playClickSound(soundFx);
    setNoteStatus("sending");
    setNoteErrorMsg("");

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          message: noteText,
          tarih: new Date().toLocaleString("tr-TR"),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setNoteStatus("sent");
        setNoteText("");
      } else {
        setNoteStatus("error");
        setNoteErrorMsg(
          data?.errors?.[0]?.message ||
            "Formspree e-posta onayı tamamlanmamış olabilir. Gelen kutundaki onay mailini kontrol et."
        );
      }
    } catch {
      setNoteStatus("error");
      setNoteErrorMsg("Bağlantı hatası oluştu, internetini kontrol edip tekrar dene.");
    }
  };

  const isDay = themeMode === "day";

  const formattedTime = now.toLocaleTimeString("tr-TR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const formattedDate = now.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    weekday: "long",
  });

  const getSpotlightResults = () => {
    const q = spotlightQuery.trim().toLocaleLowerCase("tr-TR");
    if (!q) {
      return DESKTOP_ITEMS.map((item) => ({
        label: item.title,
        sub: item.subtitle,
        badge: item.isGravityAction ? "2D Fizik" : "Klasör",
        onSelect: () => handleDesktopItemClick(item),
      }));
    }

    const results = [];

    if ("yercekimi".includes(q) || "yerçekimi".includes(q) || "gravity".includes(q) || "fizik".includes(q) || "2d".includes(q)) {
      results.push({
        label: "Yerçekimi Modunu Başlat (2D)",
        sub: "Matter.js 2D fizik motoru ile masaüstü kartlarını düşür",
        badge: "2D Fizik",
        onSelect: activateGravity,
      });
    }

    FOLDERS.forEach((f) => {
      if (
        f.title.toLocaleLowerCase("tr-TR").includes(q) ||
        f.subtitle.toLocaleLowerCase("tr-TR").includes(q)
      ) {
        results.push({
          label: f.title,
          sub: f.subtitle,
          badge: "Klasör",
          onSelect: () => openFolder(f),
        });
      }
    });

    MOVIES_DATA.forEach((m) => {
      if (
        m.title.toLocaleLowerCase("tr-TR").includes(q) ||
        m.tag.toLocaleLowerCase("tr-TR").includes(q)
      ) {
        results.push({
          label: m.title,
          sub: m.tag,
          badge: "Film",
          onSelect: () => openFolder(FOLDERS.find((f) => f.id === "filmler")),
        });
      }
    });

    SERIES_DATA.forEach((s) => {
      if (
        s.title.toLocaleLowerCase("tr-TR").includes(q) ||
        s.tag.toLocaleLowerCase("tr-TR").includes(q)
      ) {
        results.push({
          label: s.title,
          sub: s.tag,
          badge: "Dizi",
          onSelect: () => openFolder(FOLDERS.find((f) => f.id === "diziler")),
        });
      }
    });

    MUSIC_DATA.forEach((a) => {
      if (
        a.artist.toLocaleLowerCase("tr-TR").includes(q) ||
        a.songs.some((song) => song.toLocaleLowerCase("tr-TR").includes(q))
      ) {
        results.push({
          label: a.artist,
          sub: `${a.genre} • ${a.songs.slice(0, 2).join(", ")}`,
          badge: "Müzik",
          onSelect: () => {
            setMusicSearch(a.artist);
            openFolder(FOLDERS.find((f) => f.id === "muzikler"));
          },
        });
      }
    });

    return results.slice(0, 8);
  };

  const renderFolderContent = () => {
    if (!activeFolder) return null;

    if (activeFolder.id === "terminal") {
      return (
        <Suspense fallback={<p className="p-4 text-sm">Terminal açılıyor…</p>}>
          <FarukTerminal
            onOpenFolderById={(id) => openFolder(FOLDERS.find((f) => f.id === id))}
            onActivateGravity={activateGravity}
          />
        </Suspense>
      );
    }

    if (activeFolder.id === "kariyer") {
      if (activeTab === 0) {
        return (
          <div className="space-y-6">
            <div className="real-card glass-text rounded-2xl p-6 text-white">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-400/20 px-3 py-1 text-xs font-medium text-amber-200">
                    <Cpu className="h-3.5 w-3.5" /> Otomasyon Teknikeri
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-white">
                    Endüstriyel Otomasyon & Akıllı Tarım Teknolojileri
                  </h3>
                  <p className="mt-1 text-sm text-white/90">
                    Vegevital Tarım A.Ş. • İstanbul Üniversitesi-Cerrahpaşa Mezunu
                  </p>
                </div>
                <a
                  href="https://www.linkedin.com/in/farukkocer/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-[#0A66C2]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#0A66C2]"
                >
                  <span>LinkedIn Profilim</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-white">
                İstanbul Üniversitesi-Cerrahpaşa <strong>Kontrol ve Otomasyon Teknolojisi</strong> mezunuyum.
                Şu anda <strong>Vegevital Tarım A.Ş.</strong> bünyesinde Otomasyon Teknikeri olarak akıllı sera
                sistemleri, iklimlendirme ve sulama otomasyonu, SCADA kontrol yazılımları, saha sensör izleme ve
                CO₂ iklim kontrol ünitelerinin yönetimi üzerine çalışıyorum.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/95">
                Üniversite eğitimim ve <strong>Yılmaz Redüktör</strong> stajım sırasında edindiğim PLC programlama
                (TIA Portal), AC motor sürücüleri (VFD/İnvertör) ve güç elektroniği tecrübemi, tarım teknolojileri
                ile endüstriyel otomasyonun kesişim noktasında sahaya uyguluyorum.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="real-card glass-text rounded-2xl p-4 text-white">
                <Sprout className="h-6 w-6 text-emerald-300" />
                <h4 className="mt-2 font-semibold">Akıllı Sera Sistemleri</h4>
                <p className="mt-1 text-xs text-white/90">
                  İklim kontrolü, CO₂ dozajlama, sulama otomasyonu ve gerçek zamanlı sensör takibi.
                </p>
              </div>
              <div className="real-card glass-text rounded-2xl p-4 text-white">
                <Cpu className="h-6 w-6 text-amber-300" />
                <h4 className="mt-2 font-semibold">PLC & SCADA</h4>
                <p className="mt-1 text-xs text-white/90">
                  Siemens TIA Portal tabanlı kontrol mimarileri ve endüstriyel saha izleme ekranları.
                </p>
              </div>
              <div className="real-card glass-text rounded-2xl p-4 text-white">
                <Briefcase className="h-6 w-6 text-sky-300" />
                <h4 className="mt-2 font-semibold">Sürücü & Güç Elektroniği</h4>
                <p className="mt-1 text-xs text-white/90">
                  AC motor sürücüleri (VFD), pano kablolama ve endüstriyel haberleşme protokolleri.
                </p>
              </div>
            </div>
          </div>
        );
      }

      if (activeTab === 1) {
        return (
          <div className="space-y-4">
            <div className="real-card glass-text rounded-2xl p-5 text-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  Mevcut Görev • 2026 - Günümüz
                </span>
                <span className="rounded-full border border-emerald-300/45 bg-emerald-400/20 px-2.5 py-0.5 text-xs text-emerald-200">
                  Aktif
                </span>
              </div>
              <h4 className="mt-1 text-lg font-bold">Otomasyon Teknikeri — Vegevital Tarım A.Ş.</h4>
              <p className="mt-2 text-sm text-white/95">
                Modern sera tesislerinde iklimlendirme, sulama otomasyonu, SCADA kontrol sistemleri, CO₂ üniteleri ve saha sensör ağlarının kesintisiz yönetimi.
              </p>
            </div>

            <div className="real-card glass-text rounded-2xl p-5 text-white">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                Staj Deneyimi • Ağustos 2026
              </span>
              <h4 className="mt-1 text-lg font-bold">
                Endüstriyel Otomasyon Stajyeri — Yılmaz Redüktör
              </h4>
              <p className="mt-2 text-sm text-white/95">
                AC motor sürücüleri (VFD/İnvertör), güç elektroniği testleri, Modbus RTU haberleşme ve PLC/HMI pano entegrasyonu üzerine saha uygulaması.
              </p>
            </div>

            <div className="real-card glass-text rounded-2xl p-5 text-white">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
                <GraduationCap className="h-4 w-4" /> Eğitim
              </div>
              <h4 className="mt-1 text-lg font-bold">İstanbul Üniversitesi-Cerrahpaşa</h4>
              <p className="mt-1 text-sm text-white/95">
                Kontrol ve Otomasyon Teknolojisi Programı (Önlisans Mezunu)
              </p>
            </div>
          </div>
        );
      }

      return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            "Siemens TIA Portal",
            "S7-1200 / S7-300 PLC",
            "SCADA & İklim Kontrol",
            "AC Motor Sürücüleri (VFD)",
            "Modbus RTU / Haberleşme",
            "Güç Elektroniği",
            "Saha Sensör Ağları",
            "AutoCAD Teknik Çizim",
            "Python & Gömülü Sistemler",
          ].map((skill) => (
            <div key={skill} className="real-card glass-text rounded-xl px-4 py-3 text-sm font-medium text-white">
              {skill}
            </div>
          ))}
        </div>
      );
    }

    if (activeFolder.id === "projelerim") {
      return (
        <div className="space-y-6">
          <div className="grid gap-4">
            {PROJECTS.map((proj, i) => (
              <article key={proj.id} className="real-card rounded-2xl p-5 text-white sm:p-7">
                <h3 className="text-xl font-bold sm:text-2xl">{proj.title}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-white/90">{proj.desc}</p>
                {proj.parts.length > 0 && (
                  <p className="mt-2 text-sm text-white/75">{proj.parts.join(", ")}</p>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                  <span className="text-cyan-200">{proj.status}</span>
                  <button
                    type="button"
                    onClick={() => {
                      closeFolder();
                      setTimeout(() => scrollToProjects(i), 250);
                    }}
                    className="min-h-11 font-bold underline underline-offset-4 cursor-pointer"
                  >
                    Sahnesine git
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="real-card glass-text flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl p-5 text-white">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/45 bg-cyan-400/20 text-cyan-200">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold">Proje & İş Birliği İletişimi</h4>
                <p className="text-xs mt-0.5 text-white/90">
                  Projeler hakkında konuşmak veya ulaşmak için e-posta gönderebilirsin:{" "}
                  <a
                    href="mailto:kocerfaruk27@gmail.com"
                    className="font-semibold text-cyan-300 underline underline-offset-2"
                  >
                    kocerfaruk27@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleCopyMail}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/35 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20 cursor-pointer"
              >
                {copiedMail ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedMail ? "Kopyalandı" : "Adresi Kopyala"}</span>
              </button>
              <a
                href="mailto:kocerfaruk27@gmail.com"
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-300/55 bg-cyan-500/80 px-4 py-2 text-xs font-semibold text-white transition hover:bg-cyan-500"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Mail Gönder</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    if (activeFolder.id === "kelime") return <WordGuessGame />;

    if (activeFolder.id === "muzikler") {
      const filteredMusic = MUSIC_DATA.filter((item) => {
        const matchesCat = musicFilter === "Tümü" || item.category === musicFilter;
        const q = musicSearch.trim().toLocaleLowerCase("tr-TR");
        const matchesQuery =
          !q ||
          item.artist.toLocaleLowerCase("tr-TR").includes(q) ||
          item.genre.toLocaleLowerCase("tr-TR").includes(q) ||
          item.songs.some((s) => s.toLocaleLowerCase("tr-TR").includes(q));
        return matchesCat && matchesQuery;
      });

      return (
        <div>
          <div className="mb-5">
            <RecordConsole
              track={currentTrack}
              playing={musicPlaying}
              onToggle={toggleMusic}
              onPrev={switchToPrevTrack}
              onNext={switchToNextTrack}
              getProgress={getProgress}
              countText={`arşivde ${availableTracks.length} parça`}
            />

            {availableTracks.length > 1 && (
              <div className="mt-3.5 border-t border-white/20 pt-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-white/80">
                  Plak Kutusundaki Mevcut Parçalar (Seçmek için tıkla):
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {availableTracks.map((tr) => {
                    const isCurrent = tr.id === currentTrack.id;
                    return (
                      <button
                        key={tr.id}
                        onClick={() => selectSpecificTrack(tr)}
                        className={`rounded-full px-3 py-1 text-[11px] font-medium transition cursor-pointer ${
                          isCurrent
                            ? "border border-rose-300 bg-rose-500/40 text-white font-bold"
                            : "border border-white/25 bg-black/25 text-white/85 hover:bg-white/15"
                        }`}
                      >
                        {isCurrent && musicPlaying ? "▶ " : ""}
                        {tr.title} — {tr.artist}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="mb-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {["Tümü", "Yerli", "Yabancı"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    playClickSound(soundFx);
                    setMusicFilter(cat);
                  }}
                  className={`glass-text rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    musicFilter === cat
                      ? "border border-rose-300/65 bg-rose-500/35 text-white shadow-sm"
                      : "border border-white/25 bg-white/10 text-white/90 hover:bg-white/20"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/80" />
              <input
                type="text"
                value={musicSearch}
                onChange={(e) => setMusicSearch(e.target.value)}
                placeholder="Sanatçı veya şarkı ara..."
                className="w-full rounded-xl border border-white/30 bg-black/35 py-2 pl-9 pr-3 text-xs text-white placeholder-white/70 focus:border-rose-300/65 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredMusic.map((item) => (
              <div
                key={item.artist}
                className="real-card glass-text group flex flex-col justify-between overflow-hidden rounded-3xl text-white transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="relative h-40 w-full overflow-hidden bg-black/35">
                    <img
                      src={item.image}
                      alt={item.artist}
                      loading="lazy"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 rounded-full border border-white/35 bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5 pt-3.5">
                    <span className="text-[11px] uppercase tracking-wider text-rose-200/90">
                      {item.genre}
                    </span>
                    <h4 className="mt-1 text-xl font-bold text-white">{item.artist}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-white/95">{item.vibe}</p>
                  </div>
                </div>

                <div className="border-t border-white/20 px-5 pb-5 pt-3">
                  <span className="text-[11px] font-semibold text-white/85">Öne Çıkanlar:</span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {item.songs.map((song) => (
                      <span
                        key={song}
                        className="rounded-lg border border-white/25 bg-white/10 px-2.5 py-1 text-xs text-white"
                      >
                        {song}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeFolder.id === "diziler") {
      return <HorizontalMediaCarousel items={SERIES_DATA} accentColor="emerald" />;
    }

    if (activeFolder.id === "filmler") {
      return <InstagramMovieFeed items={MOVIES_DATA} soundFx={soundFx} />;
    }

    if (activeFolder.id === "hakkimda") {
      return (
        <div className="space-y-6">
          <div className="real-card glass-text rounded-2xl p-6 text-white">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-white">
                <MapPin className="h-3.5 w-3.5 text-amber-300" />
                Aslen Ağrılı • İzmir'de Yaşıyor
              </span>
              <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-white">
                21 Yaşında
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/45 bg-red-500/30 px-3 py-1 text-amber-200">
                <Trophy className="h-3.5 w-3.5" /> Galatasaraylı
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-bold">Merhaba, ben Muhammed Faruk Köçer.</h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-white">
              21 yaşındayım, aslen Ağrılıyım. İstanbul Üniversitesi-Cerrahpaşa Kontrol ve Otomasyon Teknolojisi bölümünden mezun olduktan sonra iş sebebiyle İzmir'e yerleştim. Şu an modern sera tesislerinde otomasyon teknikeri olarak çalışıyorum.
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/95">
              İşim gereği gün içinde PLC, SCADA ve saha kontrol sistemleriyle ilgileniyorum. Boş zamanlarımda ise müzik dinlemeyi, iyi filmler ve diziler izlemeyi, spor yapmayı ve Galatasaray maçlarını takip etmeyi seviyorum. Bu siteyi de hem öğrendiklerimi biriktirmek hem de sevdiğim şeyleri tek bir yerde toplamak için kurdum.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="real-card glass-text rounded-2xl p-4 text-white">
              <span className="text-xs font-semibold text-amber-300">Memleket & Şehir</span>
              <h4 className="mt-1 font-bold">Ağrı & İzmir</h4>
              <p className="mt-1 text-xs text-white/90">
                Memleketim Ağrı, üniversite yıllarım İstanbul'da geçti; şimdi ise hayatıma İzmir'de devam ediyorum.
              </p>
            </div>
            <div className="real-card glass-text rounded-2xl p-4 text-white">
              <span className="text-xs font-semibold text-amber-300">Takım</span>
              <h4 className="mt-1 font-bold">Galatasaray</h4>
              <p className="mt-1 text-xs text-white/90">
                Çocukluktan gelen sarı-kırmızı tutkusu; maç günleri benim için ayrı bir keyif.
              </p>
            </div>
            <div className="real-card glass-text rounded-2xl p-4 text-white">
              <span className="text-xs font-semibold text-sky-300">Hedef</span>
              <h4 className="mt-1 font-bold">Kendi Sistemlerimi Kurmak</h4>
              <p className="mt-1 text-xs text-white/90">
                Otomasyon ve yazılım tarafında sahada tecrübe kazanıp ileride kendi projelerimi hayata geçirmek.
              </p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="mx-auto max-w-xl">
        <div className="real-card glass-text rounded-2xl p-6 text-white">
          <h3 className="text-xl font-bold">Anonim Not Bırak</h3>
          <p className="mt-1.5 text-xs sm:text-sm text-white/95">
            İsim veya e-posta yazmak zorunda değilsin. Düşünceni, bir film/şarkı önerini ya da selamını doğrudan bana iletebilirsin.
          </p>

          {noteStatus === "sent" ? (
            <div className="mt-6 flex flex-col items-center rounded-2xl border border-emerald-300/45 bg-emerald-500/25 p-6 text-center">
              <CheckCircle2 className="h-10 w-10 text-emerald-300" />
              <h4 className="mt-3 font-bold">Mesajın Bana Ulaştı!</h4>
              <p className="mt-1 text-xs text-white">
                Notun doğrudan e-posta kutuma düştü. Teşekkürler!
              </p>
              <button
                onClick={() => setNoteStatus("idle")}
                className="mt-4 rounded-xl border border-white/35 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
              >
                Yeni Mesaj Yaz
              </button>
            </div>
          ) : (
            <form onSubmit={handleSendNote} className="mt-5 space-y-4">
              <textarea
                rows={5}
                required
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Buraya istediğin her şeyi yazabilirsin (tamamen anonim)..."
                className="w-full rounded-xl border border-white/30 bg-black/35 p-4 text-sm text-white placeholder-white/70 focus:border-sky-300/65 focus:outline-none"
              />

              {noteStatus === "error" && <p className="text-xs text-rose-300">{noteErrorMsg}</p>}

              <button
                type="submit"
                disabled={noteStatus === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sky-300/50 bg-sky-500/80 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-sky-500 disabled:opacity-50 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>{noteStatus === "sending" ? "Gönderiliyor..." : "Anonim Olarak Gönder"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    );
  };

  const activeTheme = activeFolder ? FOLDER_THEMES[activeFolder.id] || FOLDER_THEMES.kariyer : null;

  return (
    <div className="faruk-os relative min-h-[100svh] w-full overflow-x-clip select-none text-white">
      <style>{`
        .faruk-os {
          isolation: isolate;
        }

        .faruk-wallpaper {
          position: fixed; inset: 0; z-index: -3;
          background-image: url('/bg-genis.webp');
          background-size: cover; background-position: center 54%;
          background-repeat: no-repeat;
          transform: scale(1.015);
          will-change: transform;
        }

        .glass-text {
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9), 0 0 14px rgba(0, 0, 0, 0.45);
        }

        .real-glass {
          -webkit-backdrop-filter: none !important;
          backdrop-filter: none !important;
        }
        .real-glass-night {
          background: linear-gradient(130deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 26%, rgba(8,14,22,0.12) 60%, rgba(255,255,255,0.04) 100%);
          border: 1px solid rgba(255,255,255,0.28);
          border-top-color: rgba(255,255,255,0.68);
          border-left-color: rgba(255,255,255,0.50);
          box-shadow: 0 18px 42px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.52), inset 1px 0 0 rgba(255,255,255,0.24);
        }
        .real-glass-day {
          background: linear-gradient(130deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.03) 26%, rgba(255,255,255,0.01) 60%, rgba(255,255,255,0.06) 100%);
          border: 1px solid rgba(255,255,255,0.42);
          border-top-color: rgba(255,255,255,0.82);
          border-left-color: rgba(255,255,255,0.62);
          box-shadow: 0 14px 36px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.68), inset 1px 0 0 rgba(255,255,255,0.34);
        }

        .real-folder {
          -webkit-backdrop-filter: none !important;
          backdrop-filter: none !important;
        }
        .real-folder-night {
          background: linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.02) 32%, rgba(6,12,20,0.10) 70%, rgba(255,255,255,0.05) 100%);
          border: 1px solid rgba(255,255,255,0.26);
          border-top-color: rgba(255,255,255,0.66);
          border-left-color: rgba(255,255,255,0.48);
          box-shadow: 0 12px 28px rgba(0,0,0,0.24), inset 0 1px 0 rgba(255,255,255,0.48);
        }
        .real-folder-night:hover {
          background: linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 35%, rgba(6,12,20,0.06) 70%, rgba(255,255,255,0.09) 100%);
          border-color: rgba(255,255,255,0.62);
          box-shadow: 0 18px 36px rgba(0,0,0,0.32), inset 0 1px 0 rgba(255,255,255,0.72);
        }
        .real-folder-day {
          background: linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 32%, rgba(255,255,255,0.01) 70%, rgba(255,255,255,0.08) 100%);
          border: 1px solid rgba(255,255,255,0.42);
          border-top-color: rgba(255,255,255,0.80);
          border-left-color: rgba(255,255,255,0.60);
          box-shadow: 0 12px 26px rgba(0,0,0,0.16), inset 0 1px 0 rgba(255,255,255,0.64);
        }
        .real-folder-day:hover {
          background: linear-gradient(135deg, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0.06) 35%, rgba(255,255,255,0.03) 70%, rgba(255,255,255,0.12) 100%);
          border-color: rgba(255,255,255,0.78);
        }

        .real-card {
          background: linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.025) 100%);
          border: 1px solid rgba(255,255,255,0.16);
          border-top-color: rgba(255,255,255,0.30);
          box-shadow: 0 14px 34px rgba(0,0,0,0.34);
        }
        .real-card:hover {
          border-color: rgba(255,255,255,0.32);
          background: linear-gradient(145deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 100%);
        }

        .real-dock {
          -webkit-backdrop-filter: none !important;
          backdrop-filter: none !important;
          background: linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 45%, rgba(8,14,22,0.14) 100%);
          border: 1px solid rgba(255,255,255,0.34);
          border-top-color: rgba(255,255,255,0.72);
          box-shadow: 0 16px 38px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.56);
        }

        .real-window {
          box-shadow: 0 32px 90px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.28);
        }
        .real-window-night {
          background: linear-gradient(145deg, #0c121b 0%, #111926 100%);
          border: 1px solid rgba(255,255,255,0.28);
        }

        .driver-popover {
          background: #0d1520 !important;
          color: #f8fafc !important;
          border: 1px solid rgba(56, 189, 248, 0.45) !important;
          border-radius: 18px !important;
          box-shadow: 0 24px 60px rgba(0,0,0,0.75) !important;
        }
        .driver-popover-title {
          color: #38bdf8 !important;
          font-weight: 700 !important;
        }
        .driver-popover-description {
          color: #e2e8f0 !important;
        }
        .driver-popover-footer button {
          background: #1e293b !important;
          color: #fff !important;
          border: 1px solid rgba(255,255,255,0.2) !important;
          text-shadow: none !important;
          border-radius: 8px !important;
        }

        button { -webkit-tap-highlight-color: transparent; }
        @media (max-width: 640px) {
          .faruk-wallpaper { background-image: url('/bg-mobil.webp'); background-position: center; }
        }
      `}</style>

      <AnimatePresence>{!entered && <IntroFlower onEnter={handleEnterSystem} />}</AnimatePresence>

      <div className="faruk-wallpaper" aria-hidden="true" />
      <div
        className={`fixed inset-0 z-[-2] pointer-events-none transition-all duration-1000 ${
          isDay
            ? "bg-gradient-to-b from-black/5 via-transparent to-black/15"
            : "bg-gradient-to-b from-[#060e15]/15 via-transparent to-black/28"
        }`}
        aria-hidden="true"
      />

      {entered && <SnowfallCanvas boostSnow={boostSnow} />}

      {gravityMode && (
        <Suspense fallback={null}>
        <PhysicsDesktopOverlay
          items={DESKTOP_ITEMS}
          initialRects={initialPhysicsRects}
          onExit={() => setGravityMode(false)}
          onOpenFolder={(f) => {
            setGravityMode(false);
            openFolder(f);
          }}
        />
        </Suspense>
      )}

      <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-2 bg-[#14120e]/85 px-3 py-1.5 text-sm font-medium text-[#efe3c6] sm:px-6">
        <div className="flex items-center gap-2">
          <span className="tracking-wide font-semibold">Faruk OS</span>
        </div>

        <div id="tour-island" className="relative">
          <button
            onClick={() => {
              playClickSound(soundFx);
              setIslandOpen((v) => !v);
            }}
            className="flex items-center gap-2.5 rounded-full border border-white/45 bg-black/25 px-3.5 py-1 text-[11px] font-medium text-white shadow-lg transition hover:border-white/75 hover:bg-black/40 cursor-pointer"
          >
            <span className="hidden md:inline text-white">{formattedDate}</span>
            <span className="md:hidden text-white">{formattedTime}</span>
          </button>

          <AnimatePresence>
            {islandOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.94 }}
                transition={{ duration: 0.18 }}
                className="real-window real-window-night glass-text absolute left-1/2 top-10 z-40 w-72 -translate-x-1/2 rounded-3xl p-4 text-white shadow-2xl sm:w-80"
              >
                <div className="flex items-center justify-between border-b border-white/25 pb-2.5">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-sky-300" />
                    <span className="text-xs font-bold tracking-wide">Hızlı Kontrol Merkezi</span>
                  </div>
                  <span className="text-[10px] text-white/85">İzmir • Aktif</span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      playClickSound(soundFx);
                      setBoostSnow((v) => !v);
                    }}
                    className={`flex items-center gap-2 rounded-2xl border p-2.5 text-left text-xs transition cursor-pointer ${
                      boostSnow
                        ? "border-sky-300/70 bg-sky-400/25 text-white"
                        : "border-white/25 bg-black/20 text-white hover:bg-black/35"
                    }`}
                  >
                    <Snowflake className="h-4 w-4 shrink-0 text-sky-300" />
                    <div>
                      <div className="font-semibold">Tipi Modu</div>
                      <div className="text-[10px] text-white/80">{boostSnow ? "Açık" : "Normal"}</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      playClickSound(soundFx);
                      setZenMode((v) => !v);
                    }}
                    className={`flex items-center gap-2 rounded-2xl border p-2.5 text-left text-xs transition cursor-pointer ${
                      zenMode
                        ? "border-emerald-300/70 bg-emerald-400/25 text-white"
                        : "border-white/25 bg-black/20 text-white hover:bg-black/35"
                    }`}
                  >
                    <Compass className="h-4 w-4 shrink-0 text-emerald-300" />
                    <div>
                      <div className="font-semibold">Manzara</div>
                      <div className="text-[10px] text-white/80">{zenMode ? "Sade" : "Tam"}</div>
                    </div>
                  </button>

                  <button
                    onClick={activateGravity}
                    className="flex items-center gap-2 rounded-2xl border border-amber-300/40 bg-amber-400/15 p-2.5 text-left text-xs text-white transition hover:bg-amber-400/25 cursor-pointer"
                  >
                    <Orbit className="h-4 w-4 shrink-0 text-amber-300" />
                    <div>
                      <div className="font-semibold">Yerçekimi</div>
                      <div className="text-[10px] text-amber-200">2D Fizik</div>
                    </div>
                  </button>

                  <button
                    onClick={startSystemTour}
                    className="flex items-center gap-2 rounded-2xl border border-violet-300/40 bg-violet-400/15 p-2.5 text-left text-xs text-white transition hover:bg-violet-400/25 cursor-pointer"
                  >
                    <HelpCircle className="h-4 w-4 shrink-0 text-violet-300" />
                    <div>
                      <div className="font-semibold">Sistem Turu</div>
                      <div className="text-[10px] text-violet-200">Rehberi Aç</div>
                    </div>
                  </button>
                </div>

                <button
                  onClick={pickRandomSuggestion}
                  className="mt-2 flex w-full items-center justify-between rounded-2xl border border-amber-300/45 bg-amber-400/15 p-2.5 text-left text-xs text-white transition hover:bg-amber-400/25 cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Shuffle className="h-4 w-4 shrink-0 text-amber-300" />
                    <span className="font-semibold">Arşivden Rastgele Öner</span>
                  </div>
                  <span className="text-[10px] text-amber-200">Film / Müzik</span>
                </button>

                {randomPick && (
                  <div
                    onClick={() => openFolder(FOLDERS.find((f) => f.id === randomPick.folderId))}
                    className="mt-2 cursor-pointer rounded-2xl border border-amber-300/50 bg-black/30 p-2.5 transition hover:bg-black/45"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-200">
                      {randomPick.type} (Açmak için tıkla)
                    </div>
                    <div className="mt-0.5 text-xs font-bold text-white">{randomPick.title}</div>
                    <div className="text-[11px] text-white/85">{randomPick.detail}</div>
                  </div>
                )}

                <div className="mt-2.5 rounded-2xl border border-white/25 bg-black/25 px-3 py-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2 text-xs">
                      <Radio className="h-3.5 w-3.5 shrink-0 text-rose-300" />
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-white">{currentTrack.title}</div>
                        <div className="truncate text-[10px] text-white/75">{currentTrack.artist}</div>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      {availableTracks.length > 1 && (
                        <button
                          onClick={switchToNextTrack}
                          title="Sonraki Şarkı"
                          className="rounded-lg border border-white/30 bg-white/10 p-1.5 hover:bg-white/20 cursor-pointer"
                        >
                          <SkipForward className="h-3.5 w-3.5 text-amber-200" />
                        </button>
                      )}
                      <button
                        onClick={toggleMusic}
                        className="rounded-lg border border-white/35 bg-white/15 px-2.5 py-1 text-[11px] font-semibold hover:bg-white/25 cursor-pointer"
                      >
                        {musicPlaying ? "Durdur" : "Çal"}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            id="tour-spotlight"
            onClick={() => {
              playClickSound(soundFx);
              setSpotlightOpen(true);
              setSpotlightQuery("");
            }}
            title="Hızlı Arama (Ctrl + K)"
            className="flex items-center gap-1.5 rounded-lg border border-white/35 bg-black/20 px-2.5 py-1 text-[11px] text-white transition hover:bg-black/35 cursor-pointer"
          >
            <Search className="h-3.5 w-3.5 text-sky-300" />
            <span className="hidden lg:inline">Ara</span>
            <kbd className="hidden xl:inline-flex items-center gap-0.5 rounded border border-white/30 bg-black/25 px-1 text-[9px] text-white/90">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          <button
            onClick={() => {
              playClickSound(soundFx);
              setThemeMode((v) => (v === "day" ? "night" : "day"));
            }}
            title={isDay ? "Koyu Cam Tonu" : "Açık Cam Tonu"}
            className="flex items-center gap-1 rounded-lg border border-white/35 bg-black/20 px-2.5 py-1 text-[11px] text-amber-200 transition hover:bg-black/35 cursor-pointer"
          >
            {isDay ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span className="hidden md:inline">{isDay ? "Gündüz Cam" : "Gece Cam"}</span>
          </button>

          <button
            onClick={toggleMusic}
            title={musicPlaying ? `Çalıyor: ${currentTrack.title} (Durdur)` : `Çal: ${currentTrack.title}`}
            className="flex items-center gap-1 rounded-lg border border-white/35 bg-black/20 px-2.5 py-1 text-[11px] text-amber-200 transition hover:bg-black/35 cursor-pointer"
          >
            {musicPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline max-w-[125px] truncate">
              {musicPlaying ? currentTrack.title : "Müzik Kapalı"}
            </span>
          </button>

          {availableTracks.length > 1 && (
            <button
              onClick={switchToNextTrack}
              title="Sonraki Şarkıya Geç"
              className="flex items-center justify-center rounded-lg border border-white/35 bg-black/20 p-1.5 text-amber-200 transition hover:bg-black/35 cursor-pointer"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          )}

          <Wifi className="hidden sm:block w-3.5 h-3.5" />
          <Battery className="hidden sm:block w-4 h-4" />
          <span className="hidden md:inline font-semibold text-white">{formattedTime}</span>
        </div>
      </header>

      <AnimatePresence>
        {spotlightOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSpotlightOpen(false)}
            data-lenis-prevent
            className="fixed inset-0 z-40 flex items-start justify-center bg-black/45 px-4 pt-20"
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="real-window real-window-night glass-text w-full max-w-lg overflow-hidden rounded-3xl text-white"
            >
              <div className="flex items-center gap-3 border-b border-white/25 px-4 py-3.5">
                <Search className="h-5 w-5 text-sky-300" />
                <input
                  autoFocus
                  type="text"
                  value={spotlightQuery}
                  onChange={(e) => setSpotlightQuery(e.target.value)}
                  placeholder="Film, dizi, sanatçı, terminal veya 'yercekimi' ara..."
                  className="w-full bg-transparent text-sm text-white placeholder-white/70 focus:outline-none"
                />
                <button
                  onClick={() => setSpotlightOpen(false)}
                  className="rounded-lg border border-white/35 bg-white/10 px-2 py-0.5 text-[10px] text-white cursor-pointer"
                >
                  ESC
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto p-2">
                {getSpotlightResults().map((res, i) => (
                  <button
                    key={`${res.badge}-${res.label}-${i}`}
                    onClick={res.onSelect}
                    className="flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition hover:bg-white/10 cursor-pointer"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="truncate text-sm font-semibold text-white">{res.label}</div>
                      <div className="truncate text-xs text-white/85">{res.sub}</div>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-sky-200">
                      {res.badge}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main
        className={`relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-center gap-4 px-3 pt-16 pb-24 transition-opacity duration-200 sm:px-6 ${
          activeFolder ? "pointer-events-none opacity-0" : "opacity-100"
        } ${isDay ? "is-day" : ""}`}
      >
        {!zenMode && (
          <div className="desk-top">
            <MusicAndFortuneDeck
              soundFx={soundFx}
              track={currentTrack}
              playing={musicPlaying}
              onToggle={toggleMusic}
              onNext={switchToNextTrack}
              onPrev={switchToPrevTrack}
              getProgress={getProgress}
              availableCount={availableTracks.length}
            />

            <section
              ref={(el) => {
                folderCardRefs.current[1] = el;
              }}
              className={`desk-projects ${gravityMode ? "invisible" : ""}`}
            >
              <h2>Projelerim</h2>
              <ul>
                {PROJECTS.map((proj, i) => (
                  <li key={proj.id}>
                    <button type="button" onClick={() => scrollToProjects(i)}>
                      {proj.title}
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" className="btn-cream" onClick={() => scrollToProjects(0)}>
                Projeleri gez
              </button>
            </section>
          </div>
        )}

        {!zenMode && (
          <div id="tour-folders" className={`desk-tiles ${gravityMode ? "invisible" : ""}`}>
            {DESKTOP_ITEMS.map((item, idx) => {
              if (item.id === "projelerim") return null;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  ref={(el) => {
                    folderCardRefs.current[idx] = el;
                  }}
                  onClick={() => handleDesktopItemClick(item)}
                  className="desktop-folder-card tile"
                >
                  <Icon />
                  <b>{item.title}</b>
                </button>
              );
            })}
          </div>
        )}
      </main>

      {entered && (
        <World
          onOpen={openFromWorld}
          tracks={availableTracks}
          currentTrack={currentTrack}
          onSelectTrack={selectFromWorld}
        />
      )}

      {entered && !activeFolder && !gravityMode && !spotlightOpen && (
        <button
          type="button"
          className={`scroll-hint ${scrolledOnce ? "is-gone" : ""}`}
          onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" })}
        >
          Aşağı kaydır
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M12 4v15M5 12l7 7 7-7" />
          </svg>
        </button>
      )}

      {entered && !activeFolder && !gravityMode && (
        <nav className="dock" aria-label="Uygulamalar">
          {DESKTOP_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={`dock-${item.id}`}
                type="button"
                onClick={() => handleDesktopItemClick(item)}
                title={item.title}
                aria-label={item.title}
              >
                <Icon />
              </button>
            );
          })}
        </nav>
      )}

      <AnimatePresence>
        {activeFolder && activeTheme && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeFolder}
            data-lenis-prevent
            className="fixed inset-0 z-30 flex items-center justify-center bg-black/55 p-0 sm:p-4 md:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: activeTheme.bg,
                borderColor: activeTheme.border,
              }}
              className="real-window relative flex h-[100dvh] w-full max-w-5xl flex-col overflow-hidden border text-white sm:h-[min(92dvh,900px)] sm:rounded-3xl"
            >
              <FolderThemeBackdrop folderId={activeFolder.id} />

              <div
                style={{ backgroundColor: activeTheme.headerBg }}
                className="glass-text relative z-10 flex shrink-0 items-center justify-between gap-2 border-b border-white/20 px-3 py-3 sm:px-5 sm:py-3.5"
              >
                <button
                  onClick={closeFolder}
                  className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-white/20 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Masaüstü</span>
                </button>

                <div className="flex items-center gap-2.5">
                  <activeFolder.icon className={`h-5 w-5 ${activeFolder.iconColor} drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]`} />
                  <h2 className="text-sm font-bold tracking-wide sm:text-lg">
                    {activeFolder.title}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={closeFolder}
                    className="h-3.5 w-3.5 rounded-full bg-rose-500 hover:bg-rose-400 cursor-pointer"
                    title="Kapat"
                  />
                  <span className="h-3.5 w-3.5 rounded-full bg-amber-400/85" />
                  <span className="h-3.5 w-3.5 rounded-full bg-emerald-400/85" />
                </div>
              </div>

              {activeFolder.tabs.length > 1 && (
                <div className="glass-text relative z-10 flex gap-2 overflow-x-auto border-b border-white/15 bg-black/25 px-5 py-2.5">
                  {activeFolder.tabs.map((tab, idx) => (
                    <button
                      key={tab}
                      onClick={() => {
                        playClickSound(soundFx);
                        setActiveTab(idx);
                      }}
                      className={`rounded-xl px-4 py-1.5 text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                        activeTab === idx
                          ? "border border-white/40 bg-white/15 text-white"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              )}

              <div
                ref={modalScrollRef}
                className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 sm:p-6 md:p-8"
              >
                <div ref={modalContentRef} className="h-full">
                  {renderFolderContent()}
                </div>
              </div>

              <div
                style={{ backgroundColor: activeTheme.headerBg }}
                className="relative z-10 sm:hidden flex justify-center border-t border-white/15 py-3"
              >
                <button
                  onClick={closeFolder}
                  className="h-1.5 w-32 rounded-full bg-white/60 active:bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}