// SynthDetaliuPage.jsx
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchSynth } from "../api.js";
import { ETICHETE_SINTEZA } from "../constants.js";
import styles from "./SynthDetaliuPage.module.css";

export default function SynthDetaliuPage() {
  const { id } = useParams();
  const [synth, setSynth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    fetchSynth(id)
      .then((data) => {
        if (!ignore) {
          setSynth(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă...
      </p>
    );
  }

  if (error) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Echipamentul nu a putut fi încărcat: {error}
        </p>
        <Link to="/">Înapoi la listă</Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        ← Înapoi la listă
      </Link>
      <h2 className={synth.owned ? styles.done : undefined} data-testid="detail-title">
        {synth.title}
      </h2>
      <dl className={styles.fields}>
        <dt>Tip sinteză</dt>
        <dd>
          <span className={`badge badge-${synth.synthesis_type}`}>
            {ETICHETE_SINTEZA[synth.synthesis_type] ?? synth.synthesis_type}
          </span>
        </dd>
        <dt>Status</dt>
        <dd>{synth.owned ? "Deținut în studio" : "În wishlist"}</dd>
        <dt>ID</dt>
        <dd>{synth.id}</dd>
      </dl>
    </section>
  );
}