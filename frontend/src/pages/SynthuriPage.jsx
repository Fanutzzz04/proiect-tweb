// SynthuriPage.jsx
import { useEffect, useState } from "react";
import SynthList from "../components/SynthList.jsx";
import SynthForm from "../components/SynthForm.jsx";
import { createSynth, deleteSynth, fetchSynthuri, updateSynth } from "../api.js";
import styles from "./SynthuriPage.module.css";

export default function SynthuriPage() {
  const [synthuri, setSynthuri] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const data = await fetchSynthuri();
        if (!ignore) setSynthuri(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleAdd(synth) {
    const creat = await createSynth(synth);
    setSynthuri((prev) => [...prev, creat]);
  }

  async function handleToggle(id) {
    const synth = synthuri.find((s) => s.id === id);
    try {
      const actualizat = await updateSynth(id, { owned: !synth.owned });
      setSynthuri((prev) => prev.map((s) => (s.id === id ? actualizat : s)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteSynth(id);
      setSynthuri((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const active = synthuri.filter((s) => !s.owned).length;

  return (
    <div className={styles.grid}>
      <section className="panel">
        <h2>Adaugă echipament</h2>
        <SynthForm onAdd={handleAdd} />
      </section>

      <section className="panel">
        <h2>Echipamentele mele</h2>
        <p className={styles.summary}>
          Total: {synthuri.length} echipamente, dintre care {active} în wishlist
        </p>

        {loading && (
          <p className="info" data-testid="loading">
            Se încarcă echipamentele...
          </p>
        )}

        {error && (
          <p className="error" data-testid="error">
            {error}
          </p>
        )}

        {!loading && (
          <SynthList
            synthuri={synthuri}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        )}
      </section>
    </div>
  );
}