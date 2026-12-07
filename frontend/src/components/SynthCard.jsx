import { Link } from "react-router-dom";
import { ETICHETE_SINTEZA } from "../constants.js";
import { useCart } from "../context/CartContext.jsx";
import { useCurrency } from "../context/CurrencyContext.jsx";
import SynthArtwork from "./SynthArtwork.jsx";
import styles from "./SynthCard.module.css";

export default function SynthCard({
  synth,
  onToggle,
  onDelete,
  canManage = false,
}) {
  const { addToCart } = useCart();
  const { formatEur, formatRon } = useCurrency();

  return (
    <li
      className={
        canManage && synth.owned ? `${styles.card} ${styles.done}` : styles.card
      }
      data-testid="item"
      data-id={synth.id}
    >
      <Link
        to={`/synthuri/${synth.id}`}
        className={styles.mediaLink}
        tabIndex={-1}
        aria-hidden="true"
      >
        <SynthArtwork synth={synth} />
      </Link>

      <div className={styles.metaRow}>
        <div className={styles.badges}>
          <span className="badge">
            {ETICHETE_SINTEZA[synth.synthesis_type] ?? synth.synthesis_type}
          </span>
          {synth.categorie_nume && (
            <span className={styles.categorie}>{synth.categorie_nume}</span>
          )}
        </div>

        <div className={styles.priceGroup}>
          <span className={styles.price}>{formatEur(synth.price)}</span>
          {synth.price > 0 && (
            <span className={styles.priceRon}>≈ {formatRon(synth.price)}</span>
          )}
        </div>
      </div>

      <Link
        to={`/synthuri/${synth.id}`}
        className={styles.title}
        data-testid="item-link"
      >
        {synth.title}
      </Link>

      <p className={styles.desc}>
        {synth.description ?? `${synth.polyphony ?? "Hardware"} · Disponibil în galerie.`}
      </p>

      <div className={styles.footerBar}>
        {canManage && onToggle ? (
          <label className={styles.toggleLabel}>
            <input
              type="checkbox"
              checked={synth.owned}
              onChange={() => onToggle(synth.id)}
              aria-label={`Stoc ${synth.title}`}
              data-testid="item-toggle"
            />
            <span>{synth.owned ? "În stoc" : "Indisponibil"}</span>
          </label>
        ) : (
          <span className={styles.toggleLabel}>
            {synth.owned ? "În stoc" : "La comandă"}
          </span>
        )}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cartLink}
            onClick={() => addToCart(synth)}
          >
            + Coș
          </button>

          {canManage && onDelete && (
            <button
              type="button"
              className="btn-danger"
              onClick={() => onDelete(synth.id)}
              aria-label={`Șterge ${synth.title}`}
              data-testid="item-delete"
            >
              Șterge
            </button>
          )}
        </div>
      </div>
    </li>
  );
}