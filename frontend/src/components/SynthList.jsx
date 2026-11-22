import SynthCard from "./SynthCard.jsx";
import styles from "./SynthList.module.css";

export default function SynthList({ synthuri = [], onToggle, onDelete }) {
  if (synthuri.length === 0) {
    return (
      <p className="empty" data-testid="empty">
        Nu există niciun echipament care să corespundă criteriilor.
      </p>
    );
  }

  return (
    <ul className={styles.list}>
      {synthuri.map((synth) => (
        <SynthCard
          key={synth.id}
          synth={synth}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}