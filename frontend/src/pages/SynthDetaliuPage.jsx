import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  deleteSynth,
  fetchCatalogSynth,
  fetchCategorii,
  updateSynth,
} from "../api.js";
import { ETICHETE_SINTEZA } from "../constants.js";
import { useAuth } from "../auth/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useCurrency } from "../context/CurrencyContext.jsx";
import SynthArtwork from "../components/SynthArtwork.jsx";
import SynthForm from "../components/SynthForm.jsx";
import StudioAccessories from "../components/StudioAccessories.jsx";
import Reveal from "../components/Reveal.jsx";
import styles from "./SynthDetaliuPage.module.css";

export default function SynthDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { formatEur, formatRon, formatRateValue } = useCurrency();
  const [synth, setSynth] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([fetchCatalogSynth(id), fetchCategorii()])
      .then(([dateSynth, dateCategorii]) => {
        if (!ignore) {
          setSynth(dateSynth);
          setCategorii(dateCategorii);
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

  async function handleSave(modificari) {
    const actualizat = await updateSynth(synth.id, modificari);
    setSynth(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi „${synth.title}”?`)) return;
    try {
      await deleteSynth(synth.id);
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă detaliile echipamentului...
      </p>
    );
  }

  if (error && !synth) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Echipamentul nu a putut fi încărcat: {error}
        </p>
        <Link to="/" className="btn-secondary">
          ← Înapoi la catalog
        </Link>
      </section>
    );
  }

  return (
    <>
      <Link to="/" className={styles.back}>
        ← Înapoi la catalog
      </Link>

      <section className={`panel ${styles.detail}`} data-testid="detail">
        <div className={styles.mediaCol}>
          <SynthArtwork synth={synth} large />

          {Array.isArray(synth.specs) && synth.specs.length > 0 && (
            <ul className={styles.specList}>
              {synth.specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.infoCol}>
          {user && editare ? (
            <>
              <h2>Editează echipamentul</h2>
              <SynthForm
                categorii={categorii}
                initial={synth}
                onSubmit={handleSave}
                submitLabel="Salvează"
                resetDupaSalvare={false}
                arataStatus
              />
              <button
                type="button"
                className={styles.cancel}
                onClick={() => setEditare(false)}
              >
                Renunță
              </button>
            </>
          ) : (
            <>
              <div className={styles.badges}>
                <span className="badge">
                  {ETICHETE_SINTEZA[synth.synthesis_type] ?? synth.synthesis_type}
                </span>
                {synth.categorie_nume && (
                  <span className={styles.categoryTag}>
                    {synth.categorie_nume}
                  </span>
                )}
                <span className={styles.stockTag}>
                  {synth.owned ? "● În stoc showroom" : "○ La comandă"}
                </span>
              </div>

              <h2
                className={`${styles.title} ${synth.owned ? styles.done : ""}`}
                data-testid="detail-title"
              >
                {synth.title}
              </h2>

              <div className={styles.priceWrap}>
                <div className={styles.priceBox}>
                  <span className={styles.price}>{formatEur(synth.price)}</span>
                  {synth.price > 0 && (
                    <span className={styles.priceRon}>
                      / {formatRon(synth.price)}
                    </span>
                  )}
                </div>
                <span className={styles.vatNote}>
                  TVA inclus · Curs de referință 1 EUR = {formatRateValue()} RON
                </span>
              </div>

              <p className={styles.description}>
                {synth.description ??
                  "Sintetizator hardware proiectat pentru performanță live și producție de studio."}
              </p>

              <dl className={styles.fields}>
                <dt>Categorie</dt>
                <dd>{synth.categorie_nume ?? "Fără categorie"}</dd>
                <dt>Producător</dt>
                <dd>{synth.brand ?? "Boutique Audio"}</dd>
                <dt>Polifonie</dt>
                <dd>{synth.polyphony ?? "Polifonic"}</dd>
                <dt>An generație</dt>
                <dd>{synth.year ?? 2024}</dd>
                <dt>Disponibilitate</dt>
                <dd>{synth.owned ? "În stoc" : "La comandă"}</dd>
                <dt>Cod catalog</dt>
                <dd>#{synth.id}</dd>
              </dl>

              {error && (
                <p className="error" data-testid="error">
                  {error}
                </p>
              )}

              <div className={styles.ctaRow}>
                <button
                  type="button"
                  className="btn"
                  onClick={() => addToCart(synth)}
                >
                  Adaugă în coș
                </button>
                <Link to="/istorie" className="btn-secondary">
                  Context istoric
                </Link>
              </div>

              {user && (
                <div className={styles.crudActions}>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setEditare(true)}
                    data-testid="detail-edit"
                  >
                    Editează
                  </button>
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={handleDelete}
                    data-testid="detail-delete"
                  >
                    Șterge
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {synth.youtubeId && (
        <Reveal>
          <section
            className={styles.videoSection}
            aria-label="Demo video oficial"
          >
            <div className={styles.videoHeader}>
              <div>
                <span className={styles.videoKicker}>
                  Audiție &amp; Prezentare Video
                </span>
                <h3>Demo oficial — {synth.title}</h3>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${synth.youtubeId}`}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                Deschide pe YouTube ↗
              </a>
            </div>

            <div className={styles.videoFrame}>
              <iframe
                src={`https://www.youtube.com/embed/${synth.youtubeId}?rel=0&modestbranding=1`}
                title={`Demo video oficial ${synth.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </section>
        </Reveal>
      )}

      <Reveal>
        <StudioAccessories synthesisType={synth.synthesis_type} />
      </Reveal>
    </>
  );
}