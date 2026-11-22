import { Link } from "react-router-dom";
import { getRecommendedAccessories } from "../data/accessories.js";
import { useCart } from "../context/CartContext.jsx";
import { useCurrency } from "../context/CurrencyContext.jsx";
import styles from "./StudioAccessories.module.css";

export default function StudioAccessories({ synthesisType }) {
  const { addToCart } = useCart();
  const { formatEur, formatRon } = useCurrency();
  const accessories = getRecommendedAccessories(synthesisType);

  return (
    <section className={styles.section} aria-label="Accesorii de studio recomandate">
      <div className={styles.header}>
        <div>
          <span className={styles.kicker}>Recomandate pentru acest instrument</span>
          <h3>Completează setup-ul</h3>
        </div>
        <span className={styles.note}>Selectează un accesoriu pentru detalii</span>
      </div>

      <div className={styles.grid}>
        {accessories.map((acc) => (
          <article key={acc.id} className={styles.card}>
            <Link
              to={`/accesorii/${acc.id}`}
              className={styles.photoWrap}
              aria-label={`Vezi detalii ${acc.title}`}
            >
              <img
                src={acc.image}
                alt={acc.title}
                className={styles.photo}
                loading="lazy"
                onError={(e) => {
                  if (e.currentTarget.src !== acc.fallbackImage) {
                    e.currentTarget.src = acc.fallbackImage;
                  }
                }}
              />
            </Link>

            <span className={styles.category}>
              {acc.brand} · {acc.category}
            </span>

            <Link to={`/accesorii/${acc.id}`} className={styles.titleLink}>
              <h4 className={styles.title}>{acc.title}</h4>
            </Link>

            <p className={styles.desc}>{acc.description}</p>

            <div className={styles.bottomRow}>
              <div>
                <span className={styles.priceEur}>{formatEur(acc.price)}</span>
                <span className={styles.priceRon}>≈ {formatRon(acc.price)}</span>
              </div>
              <div className={styles.cardActions}>
                <Link to={`/accesorii/${acc.id}`} className={styles.detailsLink}>
                  Detalii
                </Link>
                <button
                  type="button"
                  className={`btn ${styles.addBtn}`}
                  onClick={() =>
                    addToCart({
                      id: acc.id,
                      title: acc.title,
                      brand: acc.brand,
                      price: acc.price,
                      synthesis_type: "accesoriu",
                    })
                  }
                >
                  + Coș
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}