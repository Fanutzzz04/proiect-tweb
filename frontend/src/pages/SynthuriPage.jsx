import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SynthList from "../components/SynthList.jsx";
import SynthForm from "../components/SynthForm.jsx";
import Reveal from "../components/Reveal.jsx";
import { TIPURI_SINTEZA } from "../constants.js";
import {
  createSynth,
  deleteSynth,
  fetchCategorii,
  fetchSynthuri,
  updateSynth,
} from "../api.js";
import styles from "./SynthuriPage.module.css";

const BRANDS = [
  "Moog Music",
  "Sequential",
  "Arturia",
  "Korg",
  "Elektron",
  "Waldorf",
  "Make Noise",
  "Novation",
  "Roland",
  "Teenage Engineering",
];

export default function SynthuriPage() {
  const [synthuri, setSynthuri] = useState([]);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        // cele două cereri pleacă în paralel
        const [dateSynthuri, dateCategorii] = await Promise.all([
          fetchSynthuri(),
          fetchCategorii(),
        ]);
        if (!ignore) {
          setSynthuri(dateSynthuri);
          setCategorii(dateCategorii);
        }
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
    setSynthuri((prev) => [creat, ...prev]); // cele mai noi primele, ca la server
  }

  async function handleToggle(id) {
    const synth = synthuri.find((s) => s.id === id);
    if (!synth) return;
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

  const ownedCount = synthuri.filter((s) => s.owned).length;
  const wishlistCount = synthuri.length - ownedCount;

  const filtered = synthuri
    .filter((s) => {
      const matchesType =
        selectedType === "all" || s.synthesis_type === selectedType;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        q === "" ||
        s.title.toLowerCase().includes(q) ||
        (s.brand && s.brand.toLowerCase().includes(q));
      return matchesType && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return (a.price ?? 0) - (b.price ?? 0);
      if (sortBy === "price-desc") return (b.price ?? 0) - (a.price ?? 0);
      return 0;
    });

  return (
    <>
      {/* 1. HERO EDITORIAL — ACASĂ */}
      <section className={styles.hero}>
        <div>
          <span className={styles.heroKicker}>
            Colecție de Studio · Ediția 2026
          </span>
          <h1 className={styles.heroTitle}>
            Sculptura sunetului <em>analogic</em> și modern.
          </h1>
          <p className={styles.heroLead}>
            O galerie dedicată sintetizatoarelor hardware de referință — de la
            circuite discrete cu panouri din lemn de nuc, până la sisteme
            modulare și arhitecturi FM contemporane.
          </p>
          <div className={styles.heroActions}>
            <a href="#catalog" className="btn">
              Explorează colecția
            </a>
            <Link to="/istorie" className="btn-secondary">
              Arhiva istorică
            </Link>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <img
            src="/images/hero-studio.jpg"
            alt="Sintetizator analogic de studio"
            className={styles.heroImg}
            onError={(e) => {
              e.currentTarget.src =
                "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=85";
            }}
          />
          <div className={styles.heroCaption}>
            <span>Showroom București</span>
            <span>Analog · Digital · Modular</span>
          </div>
        </div>
      </section>

      {/* 2. BANDĂ CONTINUĂ DE BRANDURI */}
      <div className={styles.marqueeWrap} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[...BRANDS, ...BRANDS].map((brand, idx) => (
            <span key={`${brand}-${idx}`}>{brand}</span>
          ))}
        </div>
      </div>

      {/* 3. SECȚIUNE EDITORIALĂ CU ANIMAȚIE LA SCROLL */}
      <Reveal>
        <section className={styles.spotlight}>
          <div className={styles.spotlightFrame}>
            <img
              src="/images/spotlight-synth.jpg"
              alt="Detaliu potențiometre sintetizator"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=85";
              }}
            />
          </div>

          <div className={styles.spotlightText}>
            <span className={styles.heroKicker}>Filozofia Sunetului</span>
            <h2>Fiecare oscilator are o amprentă irepetabilă.</h2>
            <p>
              Selectăm exclusiv instrumente aflate în producție activă,
              construite cu componente de studio, claviaturi expresive cu
              aftertouch și control tactil fără compromis.
            </p>
            <div className={styles.metrics}>
              <div>
                <strong>{synthuri.length}</strong>
                <span>Instrumente</span>
              </div>
              <div>
                <strong>{ownedCount}</strong>
                <span>În studio</span>
              </div>
              <div>
                <strong>{wishlistCount}</strong>
                <span>Disponibile</span>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 4. CATALOG FULL-WIDTH */}
      <section id="catalog" className={styles.catalogSection}>
        <Reveal>
          <div className={styles.catalogHead}>
            <div>
              <span className={styles.heroKicker}>Catalog Permanent</span>
              <h2>Instrumente disponibile</h2>
            </div>
            <p className={styles.summary}>
              {filtered.length} din {synthuri.length} modele afișate
            </p>
          </div>
        </Reveal>

        <div className={styles.toolbar}>
          <div className={styles.searchRow}>
            <input
              type="search"
              className={styles.searchInput}
              placeholder="Caută după model sau producător (Moog, Sequential, Arturia...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Caută sintetizatoare"
            />
            <select
              className={styles.sortSelect}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sortează produsele"
            >
              <option value="default">Sortare: Recomandate</option>
              <option value="price-asc">Preț: Crescător</option>
              <option value="price-desc">Preț: Descrescător</option>
            </select>
          </div>

          <div
            className={styles.pills}
            role="group"
            aria-label="Filtrare tip sinteză"
          >
            <button
              type="button"
              className={`${styles.pill} ${
                selectedType === "all" ? styles.pillActive : ""
              }`}
              onClick={() => setSelectedType("all")}
            >
              Toate ({synthuri.length})
            </button>
            {TIPURI_SINTEZA.map((tip) => (
              <button
                key={tip.value}
                type="button"
                className={`${styles.pill} ${
                  selectedType === tip.value ? styles.pillActive : ""
                }`}
                onClick={() => setSelectedType(tip.value)}
              >
                {tip.label}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <p className="info" data-testid="loading">
            Se încarcă colecția de sintetizatoare...
          </p>
        )}

        {error && (
          <p className="error" data-testid="error" role="alert">
            {error}
          </p>
        )}

        {!loading && (
          <SynthList
            synthuri={filtered}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        )}
      </section>

      {/* 5. SECȚIUNEA ATELIER — FORMULARUL DE ADĂUGARE */}
      <section id="atelier" className={styles.atelierSection}>
        <div className={styles.atelierInfo}>
          <span className={styles.heroKicker}>Catalog &amp; Arhivare</span>
          <h2>Adaugă un instrument nou în galerie</h2>
          <p>
            Completează fișa unui sintetizator nou pentru a-l salva direct în
            baza de date a showroom-ului. Poți atașa o fotografie reală prin URL
            sau cale locală.
          </p>
          <div className={styles.atelierNote}>
            Sincronizare directă cu API-ul REST · Validare instantanee
          </div>
        </div>

        <SynthForm categorii={categorii} onSubmit={handleAdd} />
      </section>
    </>
  );
}