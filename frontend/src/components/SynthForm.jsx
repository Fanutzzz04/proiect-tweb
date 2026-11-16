// SynthForm.jsx
import { useState } from "react";
import { TIPURI_SINTEZA } from "../constants.js";
import styles from "./SynthForm.module.css";

const TITLU_MAX = 100;

export default function SynthForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [synthesisType, setSynthesisType] = useState("analog");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = title.trim();
    if (t === "") return "Numele sintetizatorului este obligatoriu.";
    if (t.length > TITLU_MAX) return `Numele are maximum ${TITLU_MAX} de caractere.`;
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }
    setEroare("");
    setTrimite(true);
    try {
      await onAdd({
        title: title.trim(),
        synthesis_type: synthesisType,
        owned: false,
      });
      setTitle("");
      setSynthesisType("analog");
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        Denumire echipament
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex: Roland Juno-106"
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label>
        Tip sinteză
        <select
          value={synthesisType}
          onChange={(e) => setSynthesisType(e.target.value)}
          data-testid="form-synthesis_type"
        >
          {TIPURI_SINTEZA.map((tip) => (
            <option key={tip.value} value={tip.value}>
              {tip.label}
            </option>
          ))}
        </select>
      </label>

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">
        {trimite ? "Se salvează..." : "Adaugă"}
      </button>
    </form>
  );
}