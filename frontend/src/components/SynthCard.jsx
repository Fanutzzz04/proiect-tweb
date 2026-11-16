// SynthCard.jsx
import { Link } from "react-router-dom";
import { ETICHETE_SINTEZA } from "../constants.js";
import styles from "./SynthCard.module.css";

export default function SynthCard({ synth, onToggle, onDelete }) {
  return (
    <li
      className={synth.owned ? `${styles.card} ${styles.done}` : styles.card}
      data-testid="item"
      data-id={synth.id}
    >
      <div className={styles.main}>
        <input
          type="checkbox"
          checked={synth.owned}
          onChange={() => onToggle(synth.id)}
          aria-label={`Marchează ${synth.title}`}
          data-testid="item-toggle"
        />
        <div>
          <Link
            to={`/synthuri/${synth.id}`}
            className={styles.title}
            data-testid="item-link"
          >
            {synth.title}
          </Link>
          <span className={`badge badge-${synth.synthesis_type}`}>
            {ETICHETE_SINTEZA[synth.synthesis_type] ?? synth.synthesis_type}
          </span>
        </div>
      </div>

      <button
        className="btn-danger"
        onClick={() => onDelete(synth.id)}
        aria-label={`Șterge ${synth.title}`}
        data-testid="item-delete"
      >
        Șterge
      </button>
    </li>
  );
}