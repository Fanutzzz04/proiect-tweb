import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import CartDrawer from "./CartDrawer.jsx";
import styles from "./Layout.module.css";

function temaInitiala() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Layout() {
  const [tema, setTema] = useState(temaInitiala);
  const { totalCount, openCart } = useCart();
  const location = useLocation();

  function handleTema() {
    const noua = tema === "dark" ? "light" : "dark";
    setTema(noua);
    document.documentElement.dataset.theme = noua;
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link to="/" className={styles.brand}>
            <span className={styles.logoText}>SYNTHHUB</span>
            <span className={styles.logoSub}>Atelier &amp; Galerie Audio</span>
          </Link>

          <nav className={styles.nav} data-testid="nav" aria-label="Navigație principală">
            <NavLink to="/" end className={navClass}>
              Colecție
            </NavLink>
            <NavLink to="/istorie" className={navClass}>
              Istorie
            </NavLink>
            <NavLink to="/despre" className={navClass}>
              Atelier
            </NavLink>
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.actionBtn}
              onClick={handleTema}
              aria-pressed={tema === "dark"}
            >
              {tema === "dark" ? "Light" : "Dark"}
            </button>

            <button
              type="button"
              className={styles.actionBtn}
              onClick={openCart}
              aria-label="Deschide coșul de cumpărături"
            >
              <span>Coș</span>
              <span className={styles.cartCount}>({totalCount})</span>
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div key={location.pathname} className={styles.pageTransition}>
          <Outlet />
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>SYNTHHUB · București · Colecție 2026</span>
          <span>Instrumente Electronice de Studio · UPB FIIR</span>
        </div>
      </footer>

      {location.pathname !== "/wishlist" && (
        <Link
          to="/wishlist"
          className={styles.floatingWishlist}
          aria-label="Deschide lista personală Wishlist"
        >
          <span className={styles.wishlistDot} aria-hidden="true" />
          <span>Wishlist</span>
        </Link>
      )}

      <CartDrawer />
    </>
  );
}