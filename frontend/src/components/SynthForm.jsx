import { useState } from "react";
import styles from "./SynthForm.module.css";

const TIPURI_OPTIONS = [
  { value: "analog", label: "Analog" },
  { value: "digital", label: "Digital" },
  { value: "modular", label: "Modular" },
  { value: "hybrid", label: "Hybrid" },
  { value: "fm", label: "FM" },
  { value: "groovebox", label: "Groovebox" },
];

export default function SynthForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [synthesisType, setSynthesisType] = useState("analog");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Titlul sintetizatorului este obligatoriu.");
      return;
    }

    const payload = {
      title: trimmedTitle,
      synthesis_type: synthesisType,
      owned: false,
      inStock: true,
    };

    if (brand.trim()) payload.brand = brand.trim();
    if (price !== "" && !Number.isNaN(Number(price))) {
      payload.price = Number(price);
    }
    if (description.trim()) payload.description = description.trim();

    try {
      setSubmitting(true);
      await onAdd(payload);

      // Formularul se golește doar dacă salvarea a reușit
      setTitle("");
      setSynthesisType("analog");
      setBrand("");
      setPrice("");
      setDescription("");
    } catch (err) {
      setError(err.message || "Eroare la adăugarea sintetizatorului.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.header}>
        <h2 className={styles.heading}>Adaugă sintetizator în colecție</h2>
      </div>

      {error && (
        <p data-testid="form-error" className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="synth-title" className={styles.label}>
            Nume model *
          </label>
          <input
            id="synth-title"
            type="text"
            data-testid="form-title"
            className={styles.input}
            placeholder="Ex: Oberheim OB-X8"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError("");
            }}
            disabled={submitting}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="synth-type" className={styles.label}>
            Tip sinteză
          </label>
          <select
            id="synth-type"
            className={styles.select}
            value={synthesisType}
            onChange={(e) => setSynthesisType(e.target.value)}
            disabled={submitting}
          >
            {TIPURI_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="synth-brand" className={styles.label}>
            Producător
          </label>
          <input
            id="synth-brand"
            type="text"
            className={styles.input}
            placeholder="Ex: Oberheim"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            disabled={submitting}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="synth-price" className={styles.label}>
            Preț (EUR)
          </label>
          <input
            id="synth-price"
            type="number"
            min="0"
            className={styles.input}
            placeholder="Ex: 4999"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            disabled={submitting}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="synth-description" className={styles.label}>
          Descriere scurtă
        </label>
        <input
          id="synth-description"
          type="text"
          className={styles.input}
          placeholder="Detalii arhitectură, oscilatoare, filtre..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={submitting}
        />
      </div>

      <button
        type="submit"
        data-testid="form-submit"
        className={styles.submitBtn}
        disabled={submitting}
      >
        {submitting ? "Se salvează..." : "Adaugă în catalog"}
      </button>
    </form>
  );
}