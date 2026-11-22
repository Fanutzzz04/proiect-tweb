export const TIPURI_SINTEZA = [
  { value: "analog", label: "Analog" },
  { value: "digital", label: "Digital" },
  { value: "modular", label: "Modular" },
  { value: "hybrid", label: "Hibrid" },
  { value: "fm", label: "FM" },
  { value: "groovebox", label: "Groovebox" },
];

export const ETICHETE_SINTEZA = Object.fromEntries(
  TIPURI_SINTEZA.map((t) => [t.value, t.label])
);

export function formatPrice(price) {
  if (typeof price !== "number" || Number.isNaN(price) || price <= 0) {
    return "La cerere";
  }
  return new Intl.NumberFormat("ro-RO", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);
}