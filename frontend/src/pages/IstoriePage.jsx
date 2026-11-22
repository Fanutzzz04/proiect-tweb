import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./IstoriePage.module.css";

const ERAS = [
  { id: "all", label: "Toate erele" },
  { id: "pioneers", label: "1920 – 1969 · Pionierii" },
  { id: "analog", label: "1970 – 1979 · Epoca de Aur Analog" },
  { id: "digital", label: "1980 – 1999 · Revoluția Digitală & MIDI" },
  { id: "modern", label: "2000 – Prezent · Eurorack & Hibrid" },
];

const MILESTONES = [
  {
    id: "theremin",
    era: "pioneers",
    eraLabel: "Pionierii muzicii electronice",
    year: "1920",
    title: "Theremin — Primul instrument electronic fără atingere",
    inventor: "Léon Theremin (Uniunea Sovietică)",
    story:
      "Inventat accidental în timpul cercetărilor asupra senzorilor de proximitate, Thereminul a demonstrat că electricitatea poate genera expresivitate muzicală pură prin două antene care controlează înălțimea și volumul.",
    impact: "A inspirat coloanele sonore SF din anii '50 și piesa „Good Vibrations” (The Beach Boys).",
    visual: "theremin",
  },
  {
    id: "moog-modular",
    era: "pioneers",
    eraLabel: "Nașterea controlului prin tensiune (CV)",
    year: "1964",
    title: "Moog Modular & Sistemul Buchla 100",
    inventor: "Robert Moog & Don Buchla (SUA)",
    story:
      "Robert Moog introduce standardul 1V/octavă și celebrul filtru Ladder pe East Coast, în timp ce Don Buchla propune sinteza creativă bazată pe wavefolding pe West Coast. Împreună, pun bazele sintetizatorului modern.",
    impact: "Albumul „Switched-On Bach” (Wendy Carlos, 1968) a adus sintetizatorul în cultura mainstream.",
    visual: "modular",
  },
  {
    id: "minimoog",
    era: "analog",
    eraLabel: "Sintetizatorul urcă pe scenă",
    year: "1970",
    title: "Minimoog Model D",
    inventor: "Moog Music",
    story:
      "Primul sintetizator portabil, pre-cablat și gândit pentru concerte live. A eliminat cablurile uriașe ale sistemelor de laborator și a stabilit arhitectura standard: Oscilatoare → Mixer → Filtru → Amplificator.",
    impact: "A definit sunetul Pink Floyd, Kraftwerk, Funkadelic, Herbie Hancock și al muzicii electronice.",
    visual: "analog",
  },
  {
    id: "prophet-5",
    era: "analog",
    eraLabel: "Polifonie și memorie de patch-uri",
    year: "1978",
    title: "Sequential Circuits Prophet-5",
    inventor: "Dave Smith & John Bowen",
    story:
      "Primul sintetizator analogic polifonic complet programabil: folosea un microprocesor Zilog Z80 pentru a salva poziția fiecărui potențiometru în memorie. Muzicienii puteau schimba sunetul instantaneu la o apăsare de buton.",
    impact: "Prezent pe sute de hituri ale anilor '80, de la Michael Jackson și Phil Collins la Radiohead.",
    visual: "prophet",
  },
  {
    id: "dx7",
    era: "digital",
    eraLabel: "Explozia FM și standardul MIDI",
    year: "1983",
    title: "Yamaha DX7 & Standardul MIDI",
    inventor: "John Chowning & Yamaha · Dave Smith & Ikutaro Kakehashi",
    story:
      "Sinteza prin Modulație de Frecvență (FM) a adus sunete cristaline de pian electric, clopote și bass metalic, iar protocolul MIDI din același an a permis sintetizatoarelor de la branduri diferite să comunice între ele.",
    impact: "Peste 200.000 de unități vândute; a remodelat complet pop-ul și synthwave-ul global.",
    visual: "fm",
  },
  {
    id: "eurorack-hybrid",
    era: "modern",
    eraLabel: "Renașterea analogică, Eurorack și MPE",
    year: "2010 – 2026",
    title: "Ecosistemul Eurorack & Sintetizatoarele Hibride MPE",
    inventor: "Dieter Doepfer, Arturia, Elektron, ASM, Sequential",
    story:
      "Astăzi, muzicienii combină oscilatoare digitale FPGA/Wavetable cu filtre analogice discrete, claviaturi expresive MPE (aftertouch polifonic) și mii de module Eurorack personalizabile.",
    impact: "A democratizat sound design-ul profesional — de la coloane sonore cinematice până la studiouri de acasă.",
    visual: "modern",
  },
];

function EraArtwork({ type }) {
  if (type === "theremin") {
    return (
      <svg viewBox="0 0 320 200" className={styles.motionSvg} aria-hidden="true">
        <circle cx="160" cy="100" r="34" fill="none" stroke="#fbbf24" strokeWidth="2" className={styles.pulseRing} />
        <circle cx="160" cy="100" r="56" fill="none" stroke="#818cf8" strokeWidth="1.6" className={styles.pulseRingDelay} />
        <rect x="85" y="138" width="150" height="32" rx="6" fill="#5c3621" stroke="#a16207" />
        <line x1="160" y1="138" x2="160" y2="36" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="95" cy="126" rx="22" ry="8" fill="none" stroke="#e2e8f0" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "modular") {
    return (
      <svg viewBox="0 0 320 200" className={styles.motionSvg} aria-hidden="true">
        <rect x="36" y="28" width="248" height="144" rx="8" fill="#131826" stroke="#334155" strokeWidth="2" />
        {[72, 118, 164, 210, 252].map((x) => (
          <g key={x}>
            <circle cx={x} cy="64" r="12" fill="#090c14" stroke="#64748b" strokeWidth="1.5" />
            <circle cx={x} cy="110" r="6" fill="#090c14" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx={x} cy="142" r="6" fill="#090c14" stroke="#cbd5e1" strokeWidth="1.5" />
          </g>
        ))}
        <path
          d="M72 110 C105 170, 175 170, 210 110"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="3.2"
          className={styles.signalFlow}
        />
        <path
          d="M118 142 C155 82, 220 82, 252 142"
          fill="none"
          stroke="#4ade80"
          strokeWidth="3"
          className={styles.signalFlow}
        />
      </svg>
    );
  }

  if (type === "fm") {
    return (
      <svg viewBox="0 0 320 200" className={styles.motionSvg} aria-hidden="true">
        <rect x="34" y="34" width="252" height="132" rx="8" fill="#0c1322" stroke="#06b6d4" strokeOpacity="0.45" />
        {[66, 98, 130, 162, 194, 226, 258].map((x, i) => (
          <rect
            key={x}
            x={x - 9}
            y={72 + (i % 3) * 14}
            width="18"
            height={72 - (i % 3) * 14}
            rx="4"
            fill={i % 2 === 0 ? "#22d3ee" : "#818cf8"}
            className={styles.barBounce}
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
        <path
          d="M44 56 C70 36, 92 76, 120 56 C148 36, 172 76, 200 56 C228 36, 252 76, 276 56"
          fill="none"
          stroke="#67e8f9"
          strokeWidth="2.4"
          className={styles.signalFlow}
        />
      </svg>
    );
  }

  if (type === "modern") {
    return (
      <svg viewBox="0 0 320 200" className={styles.motionSvg} aria-hidden="true">
        <rect x="30" y="30" width="260" height="140" rx="10" fill="#101524" stroke="#6366f1" strokeOpacity="0.55" />
        <path
          d="M48 86 Q80 42 112 86 T176 86 T240 86 T272 86"
          fill="none"
          stroke="#c084fc"
          strokeWidth="3"
          className={styles.signalFlow}
        />
        {[58, 92, 126, 160, 194, 228, 262].map((x, idx) => (
          <rect
            key={x}
            x={x - 10}
            y="124"
            width="20"
            height="24"
            rx="4"
            fill={idx % 2 === 0 ? "#818cf8" : "#f472b6"}
            className={styles.ledStep}
            style={{ animationDelay: `${idx * 0.25}s` }}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 200" className={styles.motionSvg} aria-hidden="true">
      <rect x="26" y="36" width="268" height="128" rx="8" fill="#1b1f2e" stroke="#78350f" strokeWidth="4" />
      <path
        d="M48 82 L72 56 L72 106 L96 56 L96 106 L120 56 L120 106 L144 56 L144 106 L168 82"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="2.8"
        className={styles.signalFlow}
      />
      {[196, 228, 260].map((x) => (
        <circle key={x} cx={x} cy="82" r="11" fill="#0b0f19" stroke="#f59e0b" strokeWidth="2" />
      ))}
      {Array.from({ length: 12 }).map((_, idx) => (
        <rect key={idx} x={44 + idx * 19.5} y="120" width="18" height="36" rx="2" fill="#f8fafc" />
      ))}
    </svg>
  );
}

export default function IstoriePage() {
  const [era, setEra] = useState("all");

  const visibleMilestones =
    era === "all" ? MILESTONES : MILESTONES.filter((item) => item.era === era);

  return (
    <>
      <section className={styles.header}>
        <span className={styles.eyebrow}>Arhiva SynthHub · Cronologie Interactivă</span>
        <h1>Istoria Sintetizatoarelor</h1>
        <p>
          De la antenele electromagnetice ale anilor ’20 până la sintetizatoarele hibride cu
          aftertouch polifonic de astăzi — descoperă invențiile care au schimbat definitiv
          sunetul muzicii moderne.
        </p>
      </section>

      <div className={styles.eraTabs} role="tablist" aria-label="Filtrare după epocă">
        {ERAS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={era === item.id}
            className={`${styles.eraBtn} ${era === item.id ? styles.eraActive : ""}`}
            onClick={() => setEra(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.timeline}>
        {visibleMilestones.map((item) => (
          <article key={item.id} className={styles.milestone}>
            <span className={styles.dot} aria-hidden="true" />
            <div className={styles.visualStage}>
              <EraArtwork type={item.visual} />
              <span className={styles.yearTag}>{item.year}</span>
            </div>

            <div className={styles.content}>
              <span className={styles.eraLabel}>{item.eraLabel}</span>
              <h2>{item.title}</h2>
              <p className={styles.inventor}>Pionieri: {item.inventor}</p>
              <p className={styles.story}>{item.story}</p>
              <div className={styles.impactBox}>
                <strong>Impact muzical:</strong> {item.impact}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div style={{ marginTop: "32px", textAlign: "center" }}>
        <Link to="/" className="btn">
          Vezi sintetizatoarele moderne din catalog →
        </Link>
      </div>
    </>
  );
}