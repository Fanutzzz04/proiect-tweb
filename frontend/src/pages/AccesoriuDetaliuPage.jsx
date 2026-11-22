import { Link, useNavigate, useParams } from "react-router-dom";
import { getAccessoryById, STUDIO_ACCESSORIES } from "../data/accessories.js";
import { useCart } from "../context/CartContext.jsx";
import { useCurrency } from "../context/CurrencyContext.jsx";
import styles from "./AccesoriuDetaliuPage.module.css";

export default function AccesoriuDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { formatEur, formatRon, formatRateValue } = useCurrency();

  const accessory = getAccessoryById(id);

  if (!accessory) {
    return (
      <section className="panel">
        <p className="error">Accesoriul căutat nu a fost găsit în catalog.</p>
        <Link to="/" className="btn-secondary">
          ← Înapoi la colecție
        </Link>
      </section>
    );
  }

  const otherAccessories = STUDIO_ACCESSORIES.filter((item) => item.id !== accessory.id).slice(
    0,
    3
  );

  return (
    <>
      <button type="button" onClick={() => navigate(-1)} className={styles.back}>
        ← Înapoi la pagina anterioară
      </button>

      <section className={`panel ${styles.detail}`}>
        <div className={styles.mediaCol}>
          <div className={styles.imageFrame}>
            <img
              src={accessory.image}
              alt={accessory.title}
              className={styles.photo}
              onError={(e) => {
                if (e.currentTarget.src !== accessory.fallbackImage) {
                  e.currentTarget.src = accessory.fallbackImage;
                }
              }}
            />
            <span className={styles.brandStamp}>{accessory.brand}</span>
          </div>

          <ul className={styles.specList}>
            {accessory.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>

        <div className={styles.infoCol}>
          <div className={styles.badges}>
            <span className="badge">{accessory.category}</span>
            <span className={styles.stockTag}>● Disponibil imediat</span>
          </div>

          <h2 className={styles.title}>{accessory.title}</h2>

          <div className={styles.priceWrap}>
            <div className={styles.priceBox}>
              <span className={styles.price}>{formatEur(accessory.price)}</span>
              <span className={styles.priceRon}>/ {formatRon(accessory.price)}</span>
            </div>
            <span className={styles.vatNote}>
              TVA inclus · Curs de referință 1 EUR = {formatRateValue()} RON
            </span>
          </div>

          <p className={styles.description}>{accessory.longDescription}</p>

          <dl className={styles.fields}>
            <dt>Producător</dt>
            <dd>{accessory.brand}</dd>
            <dt>Categorie</dt>
            <dd>{accessory.category}</dd>
            <dt>Compatibilitate</dt>
            <dd>{accessory.compatibility}</dd>
            <dt>Garanție</dt>
            <dd>36 luni showroom</dd>
          </dl>

          <div className={styles.ctaRow}>
            <button
              type="button"
              className="btn"
              onClick={() =>
                addToCart({
                  id: accessory.id,
                  title: accessory.title,
                  brand: accessory.brand,
                  price: accessory.price,
                  synthesis_type: "accesoriu",
                })
              }
            >
              Adaugă în coș
            </button>
            <Link to="/" className="btn-secondary">
              Vezi sintetizatoarele
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.relatedSection}>
        <h3 className={styles.relatedTitle}>Alte accesorii de studio</h3>
        <div className={styles.relatedGrid}>
          {otherAccessories.map((item) => (
            <Link
              key={item.id}
              to={`/accesorii/${item.id}`}
              className={styles.relatedCard}
            >
              <div className={styles.relatedThumb}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    if (e.currentTarget.src !== item.fallbackImage) {
                      e.currentTarget.src = item.fallbackImage;
                    }
                  }}
                />
              </div>
              <h4>{item.title}</h4>
              <span className={styles.relatedPrice}>
                {formatEur(item.price)} · ≈ {formatRon(item.price)}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}