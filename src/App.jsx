import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Howl } from "howler";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import IntroFlower from "./components/IntroFlower";
import { RecordConsole } from "./components/Turntable";
import World from "./components/World";
import TanitimVideo from "./components/TanitimVideo";
import ProjeTanitim from "./components/ProjeTanitim";
import Filmler from "./components/Filmler";
import Kariyer from "./sekmeler/Kariyer";
import Projeler from "./sekmeler/Projeler";
import Muzik from "./sekmeler/Muzik";
import Diziler from "./sekmeler/Diziler";
import Hakkimda from "./sekmeler/Hakkimda";
import Mesaj from "./sekmeler/Mesaj";
import Kelime from "./sekmeler/Kelime";
import { MUZIK } from "./data/muzik";
import { DIZILER } from "./data/diziler";
import usePhone from "./components/usePhone";
import { PROJECTS } from "./data/projects";
import { FILMLER } from "./data/filmler";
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
  Volume2,
  VolumeX,
  Snowflake,
  Gamepad2,
  Sun,
  Moon,
  Search,
  Radio,
  Compass,
  Terminal,
  Shuffle,
  Command,
  Orbit,
  HelpCircle,
  SkipForward,
  LayoutGrid,
  X,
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
    tabs: ["Genel Bakış"],
  },
  {
    id: "projelerim",
    title: "Projelerim",
    subtitle: "EC/pH, IoT, Faruk OS",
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

// Her uygulamanın kendi rengi
const TILE_COLORS = {
  kariyer: "#e79a5e",
  projelerim: "#8cc07a",
  muzikler: "#ec7d90",
  diziler: "#6cc5bd",
  filmler: "#9db1f5",
  hakkimda: "#f5b93f",
  mesaj: "#f1e2bd",
  kelime: "#c0a5f3",
  terminal: "#86d592",
  yercekimi: "#ff9f73",
};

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

// Her sekmenin kendi rengi
const FOLDER_THEMES = {
  kariyer: { bg: "#24150d", border: "#f3a86d55", accent: "#f3a86d", headerBg: "#1b0f08" },
  projelerim: { bg: "#10271e", border: "#a9d98f55", accent: "#a9d98f", headerBg: "#0b1c15" },
  muzikler: { bg: "#2e0d19", border: "#ff9dab55", accent: "#ff9dab", headerBg: "#220812" },
  diziler: { bg: "#0b2b30", border: "#86dfd555", accent: "#86dfd5", headerBg: "#071f23" },
  filmler: { bg: "#0c1230", border: "#9db1f555", accent: "#9db1f5", headerBg: "#090d24" },
  hakkimda: { bg: "#57101a", border: "#ffc43655", accent: "#ffc436", headerBg: "#420a12" },
  mesaj: { bg: "#d8c59a", border: "#6b4a2255", accent: "#6b4a22", headerBg: "#3a2917" },
  kelime: { bg: "#24133f", border: "#cdb5ff55", accent: "#cdb5ff", headerBg: "#1a0d30" },
  terminal: { bg: "#07110c", border: "#86d59255", accent: "#86d592", headerBg: "#050c08" },
};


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
  const [videoProje, setVideoProje] = useState(null);
  const muzikDonsunRef = useRef(false);

  const [gravityMode, setGravityMode] = useState(false);
  const [initialPhysicsRects, setInitialPhysicsRects] = useState([]);
  const folderCardRefs = useRef([]);

  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightQuery, setSpotlightQuery] = useState("");
  const [randomPick, setRandomPick] = useState(null);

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

  const scrollLocked = !entered || !!activeFolder || !!videoProje || spotlightOpen || gravityMode;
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

  // Telefonda önce proje tanıtımı oynar, sonra "Aşağı kaydır" çıkar
  const phone = usePhone();
  const [adDone, setAdDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    if (!menuOpen) return;
    const before = document.activeElement;
    menuRef.current?.focus();
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      before?.focus?.({ preventScroll: true });
    };
  }, [menuOpen]);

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
  const videoFromWorld = useCallback((project) => actionsRef.current.video(project), []);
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
    // Ses gerçekten başlayınca yükselt; hemen istenirse Howler sırada bekletip sessiz bırakıyor
    sound.once("play", () => sound.fade(from, 0.35, fadeMs, id), id);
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

  // Video açılınca müzik susar, kapanınca çalıyorduysa geri gelir
  const openVideo = (project) => {
    muzikDonsunRef.current = musicPlaying;
    if (musicPlaying) stopMusicSmoothly();
    setVideoProje(project);
  };
  const closeVideo = () => {
    setVideoProje(null);
    if (muzikDonsunRef.current) startMusicSmoothly();
    muzikDonsunRef.current = false;
  };

  actionsRef.current = {
    video: openVideo,
    open: (id) => openFolder(FOLDERS.find((f) => f.id === id)),
    select: selectSpecificTrack,
  };

  const pickRandomSuggestion = () => {
    playClickSound(soundFx);
    const isMovie = Math.random() > 0.45;
    if (isMovie) {
      const m = FILMLER[Math.floor(Math.random() * FILMLER.length)];
      setRandomPick({ type: "Film Önerisi", title: m.title, detail: m.tag, folderId: "filmler" });
    } else {
      const a = MUZIK[Math.floor(Math.random() * MUZIK.length)];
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

    FILMLER.forEach((m) => {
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

    DIZILER.forEach((s) => {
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

    MUZIK.forEach((a) => {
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

    const iletisim = { copied: copiedMail, onCopy: handleCopyMail };
    const ac = (id) => openFolder(FOLDERS.find((f) => f.id === id));

    switch (activeFolder.id) {
      case "kariyer":
        return <Kariyer {...iletisim} />;
      case "projelerim":
        return (
          <Projeler
            {...iletisim}
            onVideo={openVideo}
            onScene={(i) => {
              closeFolder();
              setTimeout(() => scrollToProjects(i), 250);
            }}
          />
        );
      case "muzikler":
        return (
          <Muzik
            tracks={availableTracks}
            current={currentTrack}
            playing={musicPlaying}
            onSelect={selectSpecificTrack}
            onToggle={toggleMusic}
            onPrev={switchToPrevTrack}
            onNext={switchToNextTrack}
            getProgress={getProgress}
          />
        );
      case "diziler":
        return <Diziler />;
      case "filmler":
        return <Filmler />;
      case "kelime":
        return <Kelime />;
      case "hakkimda":
        return <Hakkimda onOpen={ac} />;
      default:
        return (
          <Mesaj
            text={noteText}
            setText={setNoteText}
            status={noteStatus}
            setStatus={setNoteStatus}
            error={noteErrorMsg}
            onSubmit={handleSendNote}
          />
        );
    }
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

            {phone ? (
              <ProjeTanitim
                active={entered}
                hidden={gravityMode}
                onDone={() => setAdDone(true)}
                onOpen={() => scrollToProjects(0)}
                sectionRef={(el) => {
                  folderCardRefs.current[1] = el;
                }}
              />
            ) : (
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
            )}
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
                  style={{ "--c": TILE_COLORS[item.id] }}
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
          onVideo={videoFromWorld}
          tracks={availableTracks}
          currentTrack={currentTrack}
          onSelectTrack={selectFromWorld}
        />
      )}

      {entered && !activeFolder && !gravityMode && !spotlightOpen && (
        <button
          type="button"
          className={`scroll-hint ${scrolledOnce || !adDone ? "is-gone" : ""}`}
          onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" })}
        >
          Aşağı kaydır
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M12 4v15M5 12l7 7 7-7" />
          </svg>
        </button>
      )}

      {phone && entered && !activeFolder && !gravityMode && (
        <nav className="dock dock-tel" aria-label="Ana menü">
          {[
            ["projelerim", "Projeler", () => scrollToProjects(0)],
            ["muzikler", "Müzik"],
            ["filmler", "Filmler"],
            ["hakkimda", "Hakkımda"],
          ].map(([id, ad, git]) => {
            const item = DESKTOP_ITEMS.find((d) => d.id === id);
            const Icon = item.icon;
            return (
              <button key={id} type="button" style={{ "--c": TILE_COLORS[id] }} onClick={git || (() => handleDesktopItemClick(item))}>
                <Icon />
                {ad}
              </button>
            );
          })}
          <button type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <LayoutGrid />
            Menü
          </button>
        </nav>
      )}

      {phone && menuOpen && (
        <div className="menu-perde" onClick={(e) => e.target === e.currentTarget && setMenuOpen(false)}>
          <div className="menu-kutu" role="dialog" aria-modal="true" aria-label="Menü" tabIndex={-1} ref={menuRef}>
            <div className="menu-bas">
              <h2>Menü</h2>
              <button type="button" aria-label="Menüyü kapat" onClick={() => setMenuOpen(false)}>
                <X />
              </button>
            </div>
            <div className="menu-izgara">
              {DESKTOP_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="tile"
                    style={{ "--c": TILE_COLORS[item.id] }}
                    onClick={() => {
                      setMenuOpen(false);
                      handleDesktopItemClick(item);
                    }}
                  >
                    <Icon />
                    <b>{item.title}</b>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {!phone && entered && !activeFolder && !gravityMode && (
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
                  <activeFolder.icon className="h-5 w-5" style={{ color: activeFolder.id === "mesaj" ? "#f1e2bd" : activeTheme.accent }} />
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

      {videoProje && <TanitimVideo project={videoProje} onClose={closeVideo} />}
    </div>
  );
}