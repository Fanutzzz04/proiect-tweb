import { useEffect } from "react";
import { ETICHETE_SINTEZA } from "../constants.js";
import { useCurrency } from "../context/CurrencyContext.jsx";
import SynthArtwork from "./SynthArtwork.jsx";
import styles from "./ImageLightbox.module.css";

export default function ImageLightbox({ synth, isOpen, onClose }) {
  const { formatEur, formatRon } = useCurrency();

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !synth) return null;

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Galerie foto ${synth.title}`}
    >
      <button
        type="button"
        className={styles.closeBtn}
        onClick={onClose}
        aria-label="Închide galeria"
      >
        ✕
      </button>

      <div className={styles.stage} onClick={(e) => e.stopPropagation()}>
        <div className={styles.imageFrame}>
          {synth.image ? (
            <img src={synth.image} alt={synth.title} className={styles.image} />
          ) : (
            <SynthArtwork synth={synth} large />
          )}
        </div>

        <div className={styles.metaBar}>
          <div>
            <span className={styles.kicker}>
              {synth.brand ?? "Boutique"} ·{" "}
              {ETICHETE_SINTEZA[synth.synthesis_type] ?? synth.synthesis_type}
            </span>
            <h3 className={styles.title}>{synth.title}</h3>
          </div>

          <div className={styles.techDetails}>
            <span>
              Polifonie: <strong>{synth.polyphony ?? "Polifonic"}</strong>
            </span>
            <span>
              Ediție: <strong>{synth.year ?? 2024}</strong>
            </span>
            <span>
              Preț:{" "}
              <strong>
                {formatEur(synth.price)}
                {synth.price > 0 ? ` (${formatRon(synth.price)})` : ""}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}