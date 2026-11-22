function svgDataUri(svgContent) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svgContent)}`;
}

const ART_PATCH_CABLES = svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
  <rect width="640" height="400" fill="#141311"/>
  <rect x="28" y="28" width="584" height="344" fill="none" stroke="#2c2823" stroke-width="1"/>
  <path d="M120 310 C150 90, 290 90, 320 290" fill="none" stroke="#c99b63" stroke-width="6" stroke-linecap="round"/>
  <path d="M210 310 C250 120, 410 120, 440 290" fill="none" stroke="#8c7a65" stroke-width="5" stroke-linecap="round"/>
  <path d="M300 310 C350 150, 490 150, 520 290" fill="none" stroke="#e3ddd2" stroke-width="4" stroke-opacity="0.65" stroke-linecap="round"/>
  <rect x="108" y="285" width="24" height="42" rx="3" fill="#26231f" stroke="#c99b63"/>
  <rect x="308" y="275" width="24" height="42" rx="3" fill="#26231f" stroke="#c99b63"/>
  <rect x="428" y="275" width="24" height="42" rx="3" fill="#26231f" stroke="#8c7a65"/>
  <text x="48" y="64" fill="#9b9489" font-family="monospace" font-size="13" letter-spacing="3">TENDRIL 3.5MM · OFC BRAIDED</text>
</svg>`);

const ART_REVERB_PEDAL = svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
  <rect width="640" height="400" fill="#141311"/>
  <rect x="28" y="28" width="584" height="344" fill="none" stroke="#2c2823" stroke-width="1"/>
  <rect x="190" y="85" width="260" height="230" rx="6" fill="#1e222b" stroke="#c99b63" stroke-width="1.5"/>
  <rect x="220" y="108" width="200" height="36" fill="#0d0f14" stroke="#333947"/>
  <circle cx="242" cy="182" r="16" fill="#121316" stroke="#c99b63"/>
  <circle cx="320" cy="182" r="16" fill="#121316" stroke="#c99b63"/>
  <circle cx="398" cy="182" r="16" fill="#121316" stroke="#c99b63"/>
  <circle cx="242" cy="276" r="11" fill="#d6d3cd"/>
  <circle cx="320" cy="276" r="11" fill="#d6d3cd"/>
  <circle cx="398" cy="276" r="11" fill="#d6d3cd"/>
  <text x="48" y="64" fill="#9b9489" font-family="monospace" font-size="13" letter-spacing="3">STRYMON BIGSKY MX · DUAL ENGINE</text>
</svg>`);

const ART_HEADPHONES = svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
  <rect width="640" height="400" fill="#141311"/>
  <rect x="28" y="28" width="584" height="344" fill="none" stroke="#2c2823" stroke-width="1"/>
  <path d="M210 215 C210 110, 430 110, 430 215" fill="none" stroke="#c99b63" stroke-width="8" stroke-linecap="round"/>
  <rect x="186" y="198" width="42" height="86" rx="18" fill="#23211e" stroke="#e3ddd2" stroke-opacity="0.5"/>
  <rect x="412" y="198" width="42" height="86" rx="18" fill="#23211e" stroke="#e3ddd2" stroke-opacity="0.5"/>
  <circle cx="207" cy="241" r="13" fill="none" stroke="#c99b63" stroke-dasharray="3 3"/>
  <circle cx="433" cy="241" r="13" fill="none" stroke="#c99b63" stroke-dasharray="3 3"/>
  <text x="48" y="64" fill="#9b9489" font-family="monospace" font-size="13" letter-spacing="3">BEYERDYNAMIC DT 1990 PRO · 250 Ω</text>
</svg>`);

const ART_MIDI_AUDIO = svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
  <rect width="640" height="400" fill="#141311"/>
  <rect x="28" y="28" width="584" height="344" fill="none" stroke="#2c2823" stroke-width="1"/>
  <path d="M130 245 C220 135, 420 275, 510 165" fill="none" stroke="#c99b63" stroke-width="6"/>
  <rect x="92" y="232" width="42" height="22" fill="#26231f" stroke="#c99b63"/>
  <rect x="64" y="238" width="28" height="10" fill="#e0b878"/>
  <rect x="506" y="154" width="42" height="22" fill="#26231f" stroke="#c99b63"/>
  <rect x="548" y="160" width="28" height="10" fill="#e0b878"/>
  <text x="48" y="64" fill="#9b9489" font-family="monospace" font-size="13" letter-spacing="3">MOGAMI GOLD · BALANCED TRS</text>
</svg>`);

export const STUDIO_ACCESSORIES = [
  {
    id: "acc-patch-cables",
    title: "Set 6 Cabluri Patch Textile 3.5mm",
    brand: "Tendril Audio",
    category: "Conectică Modulară",
    price: 39,
    year: 2025,
    compatibility: "Eurorack, Semi-Modular (Moog, Make Noise)",
    image: "/images/acc-patch-cables.jpg",
    fallbackImage: ART_PATCH_CABLES,
    description:
      "Cabluri împletite cu mufe aurite la 90° pentru sisteme Eurorack și semi-modulare.",
    longDescription:
      "Proiectate pentru patch-uri dense fără a bloca accesul la potențiometre, cablurile Tendril Audio folosesc conectori ultra-subțiri placați cu aur de 24K și izolație textilă flexibilă care previne încurcarea pe panoul sintetizatorului.",
    specs: [
      "6 lungimi variate (15 cm, 30 cm, 60 cm)",
      "Conectori TS 3.5mm la 90° cu profil redus",
      "Conductor din cupru OFC ecranat",
      "Înveliș textil rezistent la uzură intensă",
    ],
    recommendedFor: ["modular", "analog"],
  },
  {
    id: "acc-reverb-pedal",
    title: "Strymon BigSky MX — Reverb Stereo",
    brand: "Strymon",
    category: "Procesare Efecte",
    price: 699,
    year: 2025,
    compatibility: "Orice sintetizator (Nivel Linie / Stereo)",
    image: "/images/acc-reverb-pedal.jpg",
    fallbackImage: ART_REVERB_PEDAL,
    description:
      "Motor dual de reverb cinematic pe 32-bit cu intrări stereo dedicate semnalului de linie.",
    longDescription:
      "Standardul de referință pentru sound design ambiental și coloane sonore. BigSky MX rulează simultan două motoare independente de reverb pe procesor ARM tri-core, transformând chiar și un sintetizator monofonic simplu într-un peisaj sonor tridimensional.",
    specs: [
      "Procesare dual-engine simultană 32-bit / 96kHz",
      "12 algoritmi de studio + Impulse Response",
      "Intrări și ieșiri True Stereo + MIDI DIN / USB-C",
      "Preamplificatoare analogice Class-A JFET",
    ],
    recommendedFor: ["analog", "modular", "hybrid", "digital"],
  },
  {
    id: "acc-headphones",
    title: "Beyerdynamic DT 1990 Pro (250 Ω)",
    brand: "Beyerdynamic",
    category: "Monitorizare",
    price: 489,
    year: 2025,
    compatibility: "Ieșiri căști de studio & interfețe audio",
    image: "/images/acc-headphones.jpg",
    fallbackImage: ART_HEADPHONES,
    description:
      "Căști de referință open-back cu drivere Tesla pentru sound design și mixaj de precizie.",
    longDescription:
      "Construite manual în Germania, căștile open-back DT 1990 Pro redau cu acuratețe chirurgicală sub-basul profund al oscilatoarelor analogice și tranzienții rapizi ai sintezei FM, fără oboseală auditivă în sesiunile lungi.",
    specs: [
      "Drivere dinamice Tesla de 45 mm (250 Ω)",
      "Arhitectură deschisă (Open-Back) pentru scenă largă",
      "2 seturi de pernițe din velur (Analytical & Balanced)",
      "Cablu detașabil mini-XLR + husă rigidă inclusă",
    ],
    recommendedFor: ["all"],
  },
  {
    id: "acc-midi-audio",
    title: "Cablu Stereo Balansat TRS & MIDI (3m)",
    brand: "Mogami Gold",
    category: "Conectică Studio",
    price: 54,
    year: 2025,
    compatibility: "Sintetizatoare, Mixere & Interfețe Audio",
    image: "/images/acc-midi-audio.jpg",
    fallbackImage: ART_MIDI_AUDIO,
    description:
      "Ecranare dublă din cupru fără oxigen pentru un traseu audio complet lipsit de zgomot.",
    longDescription:
      "Un sintetizator de top are nevoie de un traseu de semnal impecabil. Cablurile Mogami Gold elimină interferențele electromagnetice din studio și păstrează intact răspunsul în frecvență al filtrelor analogice.",
    specs: [
      "Pereche stereo balansată 6.35mm TRS (3 metri)",
      "Conectori Neutrik cu contacte aurite",
      "Ecranare spiralată de înaltă densitate",
      "Garanție pe viață oferită de producător",
    ],
    recommendedFor: ["all"],
  },
];

export function getRecommendedAccessories(synthesisType) {
  const tailored = STUDIO_ACCESSORIES.filter(
    (acc) =>
      acc.recommendedFor.includes(synthesisType) || acc.recommendedFor.includes("all")
  );
  return tailored.slice(0, 3);
}

export function getAccessoryById(id) {
  return STUDIO_ACCESSORIES.find((acc) => acc.id === id) ?? null;
}