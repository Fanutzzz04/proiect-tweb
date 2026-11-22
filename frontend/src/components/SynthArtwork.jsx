import { useState } from "react";
import styles from "./SynthArtwork.module.css";

const ACCENTS = {
  analog: "#c99b63",
  digital: "#9eb3c2",
  modular: "#8fa88b",
  hybrid: "#b598a3",
  fm: "#8eb2b8",
  groovebox: "#c49482",
};

export default function SynthArtwork({ synth, large = false }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const type = synth?.synthesis_type ?? "analog";
  const accent = ACCENTS[type] ?? "#c99b63";
  const imageSrc = synth?.image?.trim() || "";
  const hasPhoto = Boolean(imageSrc) && failedSrc !== imageSrc;

  return (
    <div className={`${styles.wrapper} ${large ? styles.large : ""}`}>
      {hasPhoto ? (
        <img
          src={imageSrc}
          alt={synth.title}
          className={styles.photo}
          loading="lazy"
          onError={() => setFailedSrc(imageSrc)}
        />
      ) : (
        <svg
          viewBox="0 0 400 300"
          className={styles.svg}
          role="img"
          aria-label={`Planșă editorială ${synth?.title ?? ""}`}
        >
          <defs>
            <radialGradient id={`studio-${type}`} cx="50%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#262320" />
              <stop offset="100%" stopColor="#121110" />
            </radialGradient>
          </defs>

          {/* Fundal de studio mat */}
          <rect width="400" height="300" fill={`url(#studio-${type})`} />

          {/* Linii arhitecturale fine */}
          <line x1="28" y1="28" x2="372" y2="28" stroke="rgba(242,239,233,0.08)" strokeWidth="1" />
          <line x1="28" y1="272" x2="372" y2="272" stroke="rgba(242,239,233,0.08)" strokeWidth="1" />

          {/* Silueta minimalistă a sintetizatorului */}
          <rect
            x="48"
            y="72"
            width="304"
            height="156"
            rx="2"
            fill="#1a1816"
            stroke="rgba(242,239,233,0.16)"
            strokeWidth="1"
          />

          {/* Panouri laterale din lemn/alamă */}
          <rect x="40" y="70" width="8" height="160" fill={accent} fillOpacity="0.6" />
          <rect x="352" y="70" width="8" height="160" fill={accent} fillOpacity="0.6" />

          {/* Osciloscop minimalist */}
          <rect
            x="66"
            y="90"
            width="110"
            height="46"
            fill="#100f0e"
            stroke="rgba(242,239,233,0.14)"
          />
          <path
            d={
              type === "modular"
                ? "M72 113 L86 98 L98 128 L112 98 L126 128 L140 98 L154 128 L170 113"
                : type === "fm"
                ? "M72 113 C80 94, 88 132, 98 113 C108 94, 118 132, 128 113 C138 94, 148 132, 158 113 L170 113"
                : "M72 113 Q88 92 104 113 T136 113 T170 113"
            }
            fill="none"
            stroke={accent}
            strokeWidth="1.6"
            className={styles.wavePath}
          />

          {/* Potențiometre minimaliste */}
          {[204, 236, 268, 300, 330].map((cx, i) => (
            <g key={cx}>
              <circle cx={cx} cy="105" r="9" fill="#121110" stroke="rgba(242,239,233,0.28)" strokeWidth="1" />
              <line
                x1={cx}
                y1="105"
                x2={cx + (i % 2 === 0 ? 4 : -4)}
                y2="99"
                stroke={accent}
                strokeWidth="1.5"
              />
              <circle cx={cx} cy="128" r="2" fill={i === 0 ? accent : "rgba(242,239,233,0.22)"} />
            </g>
          ))}

          {/* Claviatură sau matrice pad-uri */}
          {type === "groovebox" ? (
            <g>
              {Array.from({ length: 8 }).map((_, idx) => (
                <rect
                  key={idx}
                  x={66 + idx * 34}
                  y="162"
                  width="26"
                  height="46"
                  fill={idx === 2 || idx === 5 ? accent : "#24211e"}
                  fillOpacity={idx === 2 || idx === 5 ? "0.7" : "1"}
                  stroke="rgba(242,239,233,0.12)"
                />
              ))}
            </g>
          ) : (
            <g>
              {Array.from({ length: 14 }).map((_, idx) => (
                <rect
                  key={idx}
                  x={66 + idx * 19.2}
                  y="156"
                  width="17.5"
                  height="56"
                  fill="#ede8df"
                  fillOpacity="0.92"
                />
              ))}
              {[0, 1, 3, 4, 5, 7, 8, 10, 11].map((idx) => (
                <rect
                  key={idx}
                  x={78 + idx * 19.2}
                  y="156"
                  width="11"
                  height="34"
                  fill="#141311"
                />
              ))}
            </g>
          )}
        </svg>
      )}

      {synth?.brand && <span className={styles.editionTag}>{synth.brand}</span>}
      {synth?.year && <span className={styles.yearStamp}>ED. {synth.year}</span>}
    </div>
  );
}