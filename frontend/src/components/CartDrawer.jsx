import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { useCurrency } from "../context/CurrencyContext.jsx";
import styles from "./CartDrawer.module.css";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQty,
    removeFromCart,
    clearCart,
    totalPrice,
  } = useCart();
  const { formatEur, formatRon } = useCurrency();
  const [ordered, setOrdered] = useState(false);

  if (!isOpen) return null;

  function handleCheckout() {
    setOrdered(true);
    clearCart();
    setTimeout(() => {
      setOrdered(false);
      closeCart();
    }, 2400);
  }

  return (
    <>
      <div className={styles.backdrop} onClick={closeCart} aria-hidden="true" />
      <aside className={styles.drawer} aria-label="Coș de cumpărături">
        <div className={styles.header}>
          <h2>Coșul tău SynthHub</h2>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={closeCart}
            aria-label="Închide coșul"
          >
            ✕
          </button>
        </div>

        <div className={styles.body}>
          {ordered ? (
            <div className={styles.successBox}>
              Comanda ta a fost înregistrată! Vei primi confirmarea de livrare în studio.
            </div>
          ) : items.length === 0 ? (
            <p className="empty">Coșul tău este gol. Alege un sintetizator din catalog.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemInfo}>
                  <h3>{item.title}</h3>
                  <p className={styles.itemMeta}>
                    {item.brand} · {formatEur(item.price)} ({formatRon(item.price)})
                  </p>
                </div>
                <div className={styles.controls}>
                  <button
                    type="button"
                    className={styles.qtyBtn}
                    onClick={() => updateQty(item.id, -1)}
                    aria-label="Scade cantitatea"
                  >
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button
                    type="button"
                    className={styles.qtyBtn}
                    onClick={() => updateQty(item.id, 1)}
                    aria-label="Crește cantitatea"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Elimină ${item.title}`}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !ordered && (
          <div className={styles.footer}>
            <div className={styles.totalRow}>
              <span>Total estimat</span>
              <div style={{ textAlign: "right" }}>
                <strong>{formatEur(totalPrice)}</strong>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                  ≈ {formatRon(totalPrice)}
                </div>
              </div>
            </div>
            <button type="button" className="btn" onClick={handleCheckout}>
              Finalizează comanda
            </button>
          </div>
        )}
      </aside>
    </>
  );
}