import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchSynthuri, updateSynth } from "../api.js";
import { ETICHETE_SINTEZA } from "../constants.js";
import { useCart } from "../context/CartContext.jsx";
import { useCurrency } from "../context/CurrencyContext.jsx";
import SynthArtwork from "../components/SynthArtwork.jsx";
import styles from "./WishlistPage.module.css";

export default function WishlistPage() {
  const [synthuri, setSynthuri] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart, openCart } = useCart();
  const { formatEur, formatRon } = useCurrency();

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

  async function handleRemoveFromWishlist(id) {
    try {
      const actualizat = await updateSynth(id, { owned: false });
      setSynthuri((prev) => prev.map((s) => (s.id === id ? actualizat : s)));
    } catch (err) {
      setError(err.message);
    }
  }

  const wishlistItems = synthuri.filter((s) => s.owned);

  const totalEur = wishlistItems.reduce(
    (sum, item) => sum + (typeof item.price === "number" ? item.price : 0),
    0
  );

  function handleAddAllToCart() {
    wishlistItems.forEach((item) => addToCart(item));
    openCart();
  }

  return (
    <>
      <section className={styles.header}>
        <div>
          <span className={styles.kicker}>Listă Personală</span>
          <h1>Wishlist</h1>
          <p className={styles.lead}>
            Instrumentele salvate de tine din colecția SynthHub.
          </p>
        </div>

        <div className={styles.summaryBox}>
          <div className={styles.statItem}>
            <span>Salvate</span>
            <strong>{wishlistItems.length}</strong>
            <small>{wishlistItems.length === 1 ? "instrument" : "instrumente"}</small>
          </div>

          <div className={styles.statItem}>
            <span>Total estimat</span>
            <strong>{wishlistItems.length > 0 ? formatEur(totalEur) : "0 €"}</strong>
            {totalEur > 0 && <small>≈ {formatRon(totalEur)}</small>}
          </div>
        </div>
      </section>

      {!loading && wishlistItems.length > 0 && (
        <div className={styles.toolbar}>
          <span className={styles.countNote}>
            {wishlistItems.length}{" "}
            {wishlistItems.length === 1 ? "produs salvat" : "produse salvate"}
          </span>
          <button type="button" className="btn-secondary" onClick={handleAddAllToCart}>
            Adaugă tot în coș
          </button>
        </div>
      )}

      {loading && (
        <p className="info" data-testid="loading">
          Se încarcă wishlist-ul...
        </p>
      )}

      {error && (
        <p className="error" data-testid="error">
          {error}
        </p>
      )}

      {!loading && wishlistItems.length === 0 ? (
        <div className={styles.emptyState}>
          <h2>Wishlist-ul tău este gol</h2>
          <p>
            Bifează orice sintetizator din colecție pentru a-l salva aici și a reveni
            rapid la el.
          </p>
          <Link to="/" className="btn">
            Explorează colecția
          </Link>
        </div>
      ) : (
        <ul className={styles.grid}>
          {wishlistItems.map((synth) => (
            <li key={synth.id} className={styles.card}>
              <Link
                to={`/synthuri/${synth.id}`}
                className={styles.mediaLink}
                tabIndex={-1}
                aria-hidden="true"
              >
                <SynthArtwork synth={synth} />
              </Link>

              <div className={styles.metaRow}>
                <span className="badge">
                  {ETICHETE_SINTEZA[synth.synthesis_type] ?? synth.synthesis_type}
                </span>
                <div className={styles.priceGroup}>
                  <span className={styles.price}>{formatEur(synth.price)}</span>
                  {synth.price > 0 && (
                    <span className={styles.priceRon}>≈ {formatRon(synth.price)}</span>
                  )}
                </div>
              </div>

              <Link to={`/synthuri/${synth.id}`} className={styles.cardTitle}>
                {synth.title}
              </Link>

              <p className={styles.cardDesc}>
                {synth.description ?? `${synth.polyphony ?? "Hardware"} · Disponibil în galerie.`}
              </p>

              <div className={styles.cardFooter}>
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => handleRemoveFromWishlist(synth.id)}
                >
                  Scoate din Wishlist
                </button>

                <button
                  type="button"
                  className={styles.cartLink}
                  onClick={() => addToCart(synth)}
                >
                  + Coș
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}