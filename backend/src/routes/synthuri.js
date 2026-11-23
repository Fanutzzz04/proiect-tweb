import { Router } from "express";
import { parseId, valideazaSynth } from "../validation.js";

const router = Router();


let synthuri = [
  {
    id: 1,
    title: "Moog Subsequent 37",
    brand: "Moog",
    synthesis_type: "analog",
    owned: true,
    price: 1899,
    polyphony: "2 voci (Parafonic)",
    year: 2024,
    inStock: true,
    image: "/images/moog-subsequent-37.jpg",
    youtubeId: "gCiD_ZMZoss",
    description:
      "Sintetizator analogic parafonic cu celebrul filtru Ladder de 24dB, circuit Multidrive bogat în armonici și 40 de potențiometre dedicate pentru control tactil imediat.",
    specs: [
      "2 oscilatoare analogice + Sub",
      "Filtru Moog Ladder cu Multidrive",
      "Secvențiator și arpegiator 64 pași",
      "Claviatură 37 clape semi-grele cu aftertouch",
    ],
  },
  {
    id: 2,
    title: "Sequential Prophet-6",
    brand: "Sequential",
    synthesis_type: "analog",
    owned: false,
    price: 3490,
    polyphony: "6 voci (Polifonic)",
    year: 2023,
    inStock: true,
    image: "/images/sequential-prophet-6.jpg",
    youtubeId: "m65rAfsjllw",
    description:
      "Tributul modern al lui Dave Smith pentru legendarul Prophet-5. Oferă un traseu de semnal 100% analogic discret, cu două VCO-uri per voce și efecte digitale de studio.",
    specs: [
      "6 voci complet analogice discrete",
      "Filtru Low-Pass + High-Pass per voce",
      "Efecte duale 24-bit / 48kHz",
      "Panouri laterale din lemn de nuc",
    ],
  },
  {
    id: 3,
    title: "Korg Minilogue xd",
    brand: "Korg",
    synthesis_type: "hybrid",
    owned: false,
    price: 629,
    polyphony: "4 voci (Polifonic)",
    year: 2024,
    inStock: true,
    image: "/images/korg-minilogue-xd.jpg",
    youtubeId: "dFDitSWWHts",
    description:
      "Unul dintre cele mai apreciate sintetizatoare hibride moderne: îmbină căldura celor două VCO-uri analogice cu un Multi-Engine digital programabil și osciloscop OLED live.",
    specs: [
      "2 VCO analogice + 1 Multi-Engine digital",
      "Osciloscop OLED în timp real",
      "Secvențiator polifonic cu 16 pași",
      "Joystick X/Y pentru modulare expresivă",
    ],
  },
  {
    id: 4,
    title: "Arturia PolyBrute 12",
    brand: "Arturia",
    synthesis_type: "analog",
    owned: false,
    price: 3999,
    polyphony: "12 voci (Polifonic)",
    year: 2024,
    inStock: true,
    image: "/images/arturia-polybrute-12.jpg",
    youtubeId: "B1Di_f4I7lo",
    description:
      "Flagship-ul analogic de 12 voci cu claviatură inovatoare FullTouch MPE, pad tridimensional Morphée și capacitatea de a face morphing continuu între două patch-uri.",
    specs: [
      "12 voci analogice cu morphing A/B",
      "Claviatură FullTouch MPE 61 clape",
      "Filtre duale Steiner-Parker & Ladder",
      "Matrice de modulație cu 96 puncte",
    ],
  },
  {
    id: 5,
    title: "ASM Hydrasynth Explorer",
    brand: "ASM",
    synthesis_type: "digital",
    owned: true,
    price: 599,
    polyphony: "8 voci (Polifonic)",
    year: 2023,
    inStock: true,
    image: "/images/asm-hydrasynth.jpg",
    youtubeId: "uoUj_IBd_OM",
    description:
      "Motor de sinteză Wave Morphing ultra-versatil într-un format portabil cu aftertouch polifonic, 219 forme de undă și 5 LFO-uri plus 5 anvelope per voce.",
    specs: [
      "3 oscilatoare Wave Morphing per voce",
      "37 mini-clape cu Polyphonic Aftertouch",
      "16 modele de filtre paralele/serie",
      "Alimentare opțională pe baterii",
    ],
  },
  {
    id: 6,
    title: "Elektron Digitone II",
    brand: "Elektron",
    synthesis_type: "fm",
    owned: false,
    price: 999,
    polyphony: "16 voci (Multitimbral)",
    year: 2024,
    inStock: true,
    image: "/images/elektron-digitone-2.jpg",
    youtubeId: "J-MfKzCsgT8",
    description:
      "Evoluția sintezei FM moderne, combinată cu cel mai precis secvențiator din industrie. Include 16 piste, 4 motoare de sinteză și filtre multimodale.",
    specs: [
      "16 voci de polifonie & 16 track-uri",
      "Motoare FM Tone, Wavetone, Swarmer",
      "Secvențiator Elektron cu 128 pași",
      "Carcasă compactă din oțel",
    ],
  },
  {
    id: 7,
    title: "Moog Mother-32",
    brand: "Moog",
    synthesis_type: "modular",
    owned: false,
    price: 679,
    polyphony: "1 voce (Monofonic)",
    year: 2023,
    inStock: true,
    image: "/images/moog-mother-32.jpg",
    youtubeId: "7beQLlU478Q",
    description:
      "Sintetizator semi-modular Eurorack cu 32 de puncte de patch, sunet analogic pur Moog și secvențiator integrat controlat prin tensiune (CV).",
    specs: [
      "Patchbay modular cu 32 de jack-uri 3.5mm",
      "Compatibil 60HP Eurorack",
      "Filtru Moog Low-Pass / High-Pass",
      "Secvențiator de 32 pași cu 64 sloturi",
    ],
  },
  {
    id: 8,
    title: "Make Noise 0-Coast",
    brand: "Make Noise",
    synthesis_type: "modular",
    owned: true,
    price: 519,
    polyphony: "1 voce (Monofonic)",
    year: 2024,
    inStock: true,
    image: "/images/make-noise-0-coast.jpg",
    youtubeId: "5FW8QYt6bio",
    description:
      "Sintetizator semi-modular inspirat din sinteza West Coast (Buchla) și East Coast (Moog): folosește wavefolding și circuite de dinamică în loc de filtre clasice.",
    specs: [
      "Wavefolder (Overtone & Multiply)",
      "Circuit Slope și Contour dinamic",
      "Compatibil MIDI-to-CV și Eurorack",
      "Design compact desktop de boutique",
    ],
  },
  {
    id: 9,
    title: "Novation Peak",
    brand: "Novation",
    synthesis_type: "hybrid",
    owned: false,
    price: 1349,
    polyphony: "8 voci (Polifonic)",
    year: 2023,
    inStock: true,
    image: "/images/novation-peak.jpg",
    youtubeId: "S5f86IYxTY0",
    description:
      "Desktop hibrid cu oscilatoare FPGA New Oxford de înaltă rezoluție, filtre analogice rezonante, trei puncte de distorsiune analogică și un reverb cinematic excelent.",
    specs: [
      "3 oscilatoare NCO FPGA + Wavetable",
      "Filtru analogic OTA per voce",
      "3 etaje de distorsiune analogică",
      "Efecte stereo Reverb, Delay și Chorus",
    ],
  },
  {
    id: 10,
    title: "Teenage Engineering OP-1 Field",
    brand: "Teenage Engineering",
    synthesis_type: "groovebox",
    owned: false,
    price: 1999,
    polyphony: "Polifonic (Multi-engine)",
    year: 2024,
    inStock: true,
    image: "/images/op1-field.jpg",
    youtubeId: "BgUgYuE1oHY",
    description:
      "Studio portabil ultra-subțire din aluminiu prelucrat CNC, cu 4 benzi virtuale stereo, sintetizatoare creative, sampler, radio FM și autonomie de 24 de ore.",
    specs: [
      "Carcasă CNC din aluminiu anodizat",
      "Audio stereo 32-bit pe tot lanțul",
      "13 motoare de sinteză + 4 tipuri de Tape",
      "Baterie cu autonomie 24 ore & USB-C",
    ],
  },
  {
    id: 11,
    title: "Waldorf Iridium Desktop",
    brand: "Waldorf",
    synthesis_type: "digital",
    owned: false,
    price: 2299,
    polyphony: "16 voci (Polifonic)",
    year: 2024,
    inStock: true,
    image: "/images/waldorf-iridium.jpg",
    youtubeId: "VagrmldMNpU",
    description:
      "Laborator de sound design digital cu 5 motoare simultane de sinteză: Wavetable, Particle Granular, Resonator, Kernels FM și Waveform clasic, controlat prin touchscreen.",
    specs: [
      "5 motoare de sinteză per oscilator",
      "Ecran tactil HD + 16 pad-uri RGB",
      "40 sloturi în matricea de modulație",
      "Intrări CV pentru integrare modulară",
    ],
  },
  {
    id: 12,
    title: "Roland Juno-X",
    brand: "Roland",
    synthesis_type: "digital",
    owned: false,
    price: 1799,
    polyphony: "256 voci (ZEN-Core)",
    year: 2024,
    inStock: true,
    image: "/images/roland-juno-x.jpg",
    youtubeId: "5JPA_A8fJm0",
    description:
      "Reinterpretarea modernă a legendarului Juno-106 și Juno-60, combinând estetica retro cu motorul avansat ZEN-Core, difuzoare stereo integrate și Bluetooth audio.",
    specs: [
      "Modele JUNO-60, JUNO-106, XV-5080",
      "Faimosul efect Chorus I / II / III",
      "Claviatură 61 clape cu aftertouch",
      "Interfață audio/MIDI USB integrată",
    ],
  },
];

let nextId = 13;

// Validează :id și găsește elementul, sau răspunde cu 400 / 404
function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }
  const index = synthuri.findIndex((s) => s.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Sintetizatorul nu există" });
    return -1;
  }
  return index;
}

// GET /synthuri
router.get("/", (req, res) => {
  res.json(synthuri);
});

// GET /synthuri/:id
router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(synthuri[index]);
});

// POST /synthuri
router.post("/", (req, res) => {
  const { erori, date } = valideazaSynth(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const synth = { id: nextId++, ...date };
  synthuri.push(synth);
  res.status(201).json(synth);
});

// PATCH /synthuri/:id (modificare parțială)
router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  const { erori, date } = valideazaSynth(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  synthuri[index] = { ...synthuri[index], ...date };
  res.json(synthuri[index]);
});

// DELETE /synthuri/:id
router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  synthuri.splice(index, 1);
  res.status(204).end();
});

export default router;