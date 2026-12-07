import { useState } from "react";
import styles from "./SynthForm.module.css";

const TIPURI_SINTEZA = [
  { value: "analog", label: "Analog" },
  { value: "digital", label: "Digital" },
  { value: "modular", label: "Modular" },
  { value: "hybrid", label: "Hybrid" },
  { value: "fm", label: "FM" },
  { value: "groovebox", label: "Groovebox" },
];

const TITLE_MAX = 100;

const GOL = {
  title: "",
  synthesis_type: "analog",
  categorie_id: null,
  owned: false,
  brand: "",
  price: "",
  description: "",
};

export default function SynthForm({
  categorii = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [title, setTitle] = useState(initial.title ?? "");
  const [synthesisType, setSynthesisType] = useState(
    initial.synthesis_type ?? "analog"
  );
  const [categorieId, setCategorieId] = useState(initial.categorie_id ?? null);
  const [owned, setOwned] = useState(Boolean(initial.owned));
  const [brand, setBrand] = useState(initial.brand ?? "");
  const [price, setPrice] = useState(initial.price ?? "");
  const [description, setDescription] = useState(initial.description ?? "");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = title.trim();
    if (t === "") return "Titlul este obligatoriu.";
    if (t.length > TITLE_MAX) {
      return `Titlul are maximum ${TITLE_MAX} de caractere.`;
    }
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
      await onSubmit({
        title: title.trim(),
        synthesis_type: synthesisType,
        categorie_id: categorieId,
        owned,
        brand: brand.trim() || null,
        price:
          price !== "" && !Number.isNaN(Number(price)) ? Number(price) : null,
        description: description.trim() || null,
      });

      if (resetDupaSalvare) {
        setTitle(GOL.title);
        setSynthesisType(GOL.synthesis_type);
        setCategorieId(GOL.categorie_id);
        setOwned(GOL.owned);
        setBrand(GOL.brand);
        setPrice(GOL.price);
        setDescription(GOL.description);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      data-testid="form"
    >
      <label>
        Titlu
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex: Oberheim OB-X8"
          maxLength={TITLE_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
          disabled={trimite}
        />
      </label>

      <label>
        Tip sinteză
        <select
          value={synthesisType}
          onChange={(e) => setSynthesisType(e.target.value)}
          data-testid="form-synthesis_type"
          disabled={trimite}
        >
          {TIPURI_SINTEZA.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Categorie
        {/* valorile din select sunt text; se convertesc înapoi în număr sau null */}
        <select
          value={categorieId ?? ""}
          onChange={(e) =>
            setCategorieId(e.target.value === "" ? null : Number(e.target.value))
          }
          data-testid="form-categorie_id"
          disabled={trimite}
        >
          <option value="">Fără categorie</option>
          {categorii.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nume}
            </option>
          ))}
        </select>
      </label>

      <label>
        Producător
        <input
          type="text"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Ex: Oberheim"
          disabled={trimite}
        />
      </label>

      <label>
        Preț (EUR)
        <input
          type="number"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Ex: 4999"
          disabled={trimite}
        />
      </label>

      <label>
        Descriere
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Scurtă prezentare..."
          disabled={trimite}
        />
      </label>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={owned}
            onChange={(e) => setOwned(e.target.checked)}
            data-testid="form-owned"
            disabled={trimite}
          />
          În studio (deținut)
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button
        type="submit"
        className="btn"
        disabled={trimite}
        data-testid="form-submit"
      >
        {trimite ? "Se salvează..." : submitLabel}
      </button>
    </form>
  );
}