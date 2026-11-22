import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section
      className="panel"
      data-testid="not-found"
      style={{ textAlign: "center", padding: "48px 24px" }}
    >
      <p style={{ fontSize: "3rem", fontWeight: 800, color: "var(--primary)" }}>404</p>
      <h2 style={{ marginTop: "6px" }}>Pagina nu există</h2>
      <p className="info" style={{ padding: "8px 0 22px" }}>
        Semnalul s-a pierdut pe traseu — adresa cerută nu corespunde niciunei rute din SynthHub.
      </p>
      <Link to="/" className="btn">
        Înapoi la catalog
      </Link>
    </section>
  );
}