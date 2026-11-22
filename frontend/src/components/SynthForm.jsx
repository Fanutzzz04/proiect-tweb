import { useState } from "react";
import { TIPURI_SINTEZA } from "../constants.js";
import styles from "./SynthForm.module.css";

function extractYoutubeId(input) {
  const trimmed = input.trim();
  if (!trimmed) return "";

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    if (url.hostname.includes("youtu.be")) {
      const id = url.pathname.replace(/^\//, "").split("/")[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : "";
    }
    if (url.hostname.includes("youtube.com")) {
      const vParam = url.searchParams.get("v");
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;

      const match = url.pathname.match(/\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
      if (match) return match[1];
    }
  } catch {
    return "";
  }

  return "";
}

export default function SynthForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [synthesisType, setSynthesisType] = useState(TIPURI_SINTEZA[0].value);
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [polyphony, setPolyphony] = useState("");
  const [image, setImage] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Te rugăm să introduci modelul sintetizatorului.");
      return;
    }

    const trimmedYoutube = youtubeUrl.trim();
    const youtubeId = extractYoutubeId(trimmedYoutube);
    if (trimmedYoutube && !youtubeId) {
      setError("Link-ul YouTube nu este valid. Folosește un link complet (youtube.com sau youtu.be).");
      return;
    }

    setError(null);
    setSubmitting(true);

    const parsedPrice = Number(price);
    const newSynth = {
      title: trimmedTitle,
      synthesis_type: synthesisType,
      owned: false,
      brand: brand.trim() || "Boutique Audio",
      price: !Number.isNaN(parsedPrice) && parsedPrice > 0 ? parsedPrice : 0,
      polyphony: polyphony.trim() || "Polifonic",
      year: new Date().getFullYear(),
      inStock: true,
      ...(image.trim() ? { image: image.trim() } : {}),
      ...(youtubeId ? { youtubeId } : {}),
      ...(description.trim() ? { description: description.trim() } : {}),
    };

    try {
      await onAdd(newSynth);
      setTitle("");
      setSynthesisType(TIPURI_SINTEZA[0].value);
      setBrand("");
      setPrice("");
      setPolyphony("");
      setImage("");
      setYoutubeUrl("");
      setDescription("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} data-testid="form" noValidate>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <label className={styles.field}>
        <span>Model sintetizator *</span>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex: Oberheim OB-X8"
          aria-invalid={Boolean(error && !title.trim())}
          data-testid="input-title"
          required
        />
      </label>

      <label className={styles.field}>
        <span>Tip sinteză *</span>
        <select
          value={synthesisType}
          onChange={(e) => setSynthesisType(e.target.value)}
          data-testid="input-category"
        >
          {TIPURI_SINTEZA.map((tip) => (
            <option key={tip.value} value={tip.value}>
              {tip.label}
            </option>
          ))}
        </select>
      </label>

      <div className={styles.divider}>Detalii magazin (opțional)</div>

      <div className={styles.row}>
        <label className={styles.field}>
          <span>Producător</span>
          <input
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            placeholder="Ex: Moog"
          />
        </label>

        <label className={styles.field}>
          <span>Preț (EUR)</span>
          <input
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Ex: 1490"
          />
        </label>
      </div>

      <label className={styles.field}>
        <span>Polifonie</span>
        <input
          type="text"
          value={polyphony}
          onChange={(e) => setPolyphony(e.target.value)}
          placeholder="Ex: 8 voci (Polifonic)"
        />
      </label>

      <label className={styles.field}>
        <span>URL fotografie</span>
        <input
          type="url"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="https://... (opțional)"
        />
      </label>

      <label className={styles.field}>
        <span>Link video YouTube</span>
        <input
          type="url"
          value={youtubeUrl}
          onChange={(e) => setYoutubeUrl(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=... (opțional)"
        />
      </label>

      <label className={styles.field}>
        <span>Scurtă descriere</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Caracteristici cheie, filtre, claviatură..."
        />
      </label>

      <button
        type="submit"
        className="btn"
        disabled={submitting}
        data-testid="submit-button"
      >
        {submitting ? "Se salvează..." : "Adaugă în catalog"}
      </button>
    </form>
  );
}