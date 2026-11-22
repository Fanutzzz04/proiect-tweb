import { createContext, useContext, useEffect, useState } from "react";

const CurrencyContext = createContext(null);
const CACHE_KEY = "synthhub_eur_ron_v2";
const FALLBACK_RATE = 5.09;

function loadCachedRate() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const today = new Date().toISOString().slice(0, 10);
    // Folosim cache-ul doar dacă este din ziua curentă
    if (parsed?.fetchedDay === today && typeof parsed.rate === "number") {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

async function fetchFromSources() {
  // Sursa 1: Frankfurter (Banca Centrală Europeană - domeniu nou .dev)
  try {
    const res = await fetch("https://api.frankfurter.dev/v1/latest?base=EUR&symbols=RON");
    if (res.ok) {
      const data = await res.json();
      if (typeof data?.rates?.RON === "number" && data.rates.RON > 0) {
        return { rate: data.rates.RON, date: data.date };
      }
    }
  } catch {
    // trecem la următoarea sursă
  }

  // Sursa 2: Open Exchange Rates API (CORS activat, fără cheie API)
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/EUR");
    if (res.ok) {
      const data = await res.json();
      if (typeof data?.rates?.RON === "number" && data.rates.RON > 0) {
        const dateStr = data.time_last_update_utc
          ? new Date(data.time_last_update_utc).toISOString().slice(0, 10)
          : new Date().toISOString().slice(0, 10);
        return { rate: data.rates.RON, date: dateStr };
      }
    }
  } catch {
    // trecem la următoarea sursă
  }

  // Sursa 3: Fawazahmed0 Currency API (CDN global jsDelivr)
  const res = await fetch(
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json"
  );
  if (!res.ok) throw new Error("Nu s-a putut prelua cursul valutar");
  const data = await res.json();
  const ron = data?.eur?.ron;
  if (typeof ron === "number" && ron > 0) {
    return { rate: ron, date: data.date ?? new Date().toISOString().slice(0, 10) };
  }

  throw new Error("Curs indisponibil");
}

export function CurrencyProvider({ children }) {
  const cached = loadCachedRate();
  const [rate, setRate] = useState(cached?.rate ?? FALLBACK_RATE);
  const [rateDate, setRateDate] = useState(cached?.date ?? "referință");
  const [isLive, setIsLive] = useState(Boolean(cached?.isLive));

  useEffect(() => {
    let ignore = false;

    fetchFromSources()
      .then((result) => {
        if (ignore) return;
        setRate(result.rate);
        setRateDate(result.date);
        setIsLive(true);
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              rate: result.rate,
              date: result.date,
              isLive: true,
              fetchedDay: new Date().toISOString().slice(0, 10),
            })
          );
        } catch {
          // ignoră eroarea de storage
        }
      })
      .catch(() => {
        // păstrează valoarea de rezervă dacă nu există internet
      });

    return () => {
      ignore = true;
    };
  }, []);

  function formatEur(price) {
    if (typeof price !== "number" || Number.isNaN(price) || price <= 0) {
      return "La cerere";
    }
    return new Intl.NumberFormat("ro-RO", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(price);
  }

  function formatRon(priceEur) {
    if (typeof priceEur !== "number" || Number.isNaN(priceEur) || priceEur <= 0) {
      return "";
    }
    const ronValue = Math.round(priceEur * rate);
    return `${new Intl.NumberFormat("ro-RO", {
      maximumFractionDigits: 0,
    }).format(ronValue)} lei`;
  }

  function formatRateValue() {
    return new Intl.NumberFormat("ro-RO", {
      minimumFractionDigits: 4,
      maximumFractionDigits: 4,
    }).format(rate);
  }

  return (
    <CurrencyContext.Provider
      value={{
        rate,
        rateDate,
        isLive,
        formatEur,
        formatRon,
        formatRateValue,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency trebuie folosit în interiorul CurrencyProvider");
  }
  return ctx;
}