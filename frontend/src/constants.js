export const TIPURI_SINTEZA = [
  { value: "analog", label: "Analog" },
  { value: "digital", label: "Digital" },
  { value: "modular", label: "Modular" },
];

export const ETICHETE_SINTEZA = Object.fromEntries(
  TIPURI_SINTEZA.map((t) => [t.value, t.label])
);