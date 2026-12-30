// Projelerini buradan düzenle: hem kaydırmalı sahneler hem Projelerim penceresi bu listeyi kullanır.
// "parts" listesine kullandığın parçaları yazabilirsin, örnek: ["S7-1200", "EC probu"]
export const PROJECTS = [
  {
    id: "sera",
    title: "EC/pH Dozaj ve Sulama Otomasyonu",
    desc: "PLC tabanlı otomatik dozajlama ve vana kontrol mimarisi.",
    status: "Tasarım ve test aşamasında",
    parts: [],
    video: { src: "/tanitim/ec-ph.mp4", poster: "/tanitim/ec-ph.webp" },
    not: "/notlar/ec-ph-dozaj",
  },
  {
    id: "iot",
    title: "Gömülü Sistem & IoT Prototipleri",
    desc: "ESP32 ve sensör ağları ile uzaktan izleme modülleri.",
    status: "Geliştiriliyor",
    parts: [],
  },
  {
    id: "farukos",
    title: "Faruk OS",
    desc: "Şu an gezdiğin site. Kişisel çalışma masası için yeni interaktif araçlar ekliyorum.",
    status: "Yayında, büyüyor",
    parts: ["React", "GSAP", "Matter.js", "Tailwind"],
  },
];
