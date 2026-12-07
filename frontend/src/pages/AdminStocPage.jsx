import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  createSynth,
  deleteSynth,
  fetchCategorii,
  fetchSynthuri,
  updateSynth,
} from "../api.js";
import { useAuth } from "../auth/AuthContext.jsx";
import SynthForm from "../components/SynthForm.jsx";
import SynthCard from "../components/SynthCard.jsx";

export default function AdminStocPage() {
  const { user } = useAuth();
  const [synthuri, setSynthuri] = useState([]);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [eroare, setEroare] = useState("");

  useEffect(() => {
    Promise.all([fetchSynthuri(), fetchCategorii()])
      .then(([lista, cats]) => {
        setSynthuri(lista);
        setCategorii(cats);
      })
      .catch((err) => setEroare(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleAdd(date) {
    const creat = await createSynth(date);
    setSynthuri((prev) => [creat, ...prev]);
  }

  async function handleToggle(id) {
    const curent = synthuri.find((s) => s.id === id);
    if (!curent) return;
    const actualizat = await updateSynth(id, { owned: !curent.owned });
    setSynthuri((prev) => prev.map((s) => (s.id === id ? actualizat : s)));
  }

  async function handleDelete(id) {
    await deleteSynth(id);
    setSynthuri((prev) => prev.filter((s) => s.id !== id));
  }

  if (loading) return <p className="info">Se încarcă stocul...</p>;

  return (
    <section className="panel" style={{ display: "grid", gap: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h2>Panou Administrare Stoc</h2>
          <p style={{ color: "var(--muted)", marginTop: "4px" }}>
            Autentificat ca <strong>{user?.nume}</strong> ({user?.email}) · {synthuri.length} instrumente în gestiune
          </p>
        </div>
        <Link to="/" className="btn">
          Vezi magazinul public
        </Link>
      </div>

      {eroare && <p className="error">{eroare}</p>}

      <SynthForm categorii={categorii} onSubmit={handleAdd} />

      {synthuri.length === 0 ? (
        <p className="info">Nu ai încă instrumente în gestiune. Adaugă primul instrument folosind formularul de mai sus.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
          {synthuri.map((synth) => (
            <SynthCard
              key={synth.id}
              synth={synth}
              onToggle={handleToggle}
              onDelete={handleDelete}
              canManage={true}
            />
          ))}
        </ul>
      )}
    </section>
  );
}