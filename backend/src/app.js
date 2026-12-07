import express from "express";
import cors from "cors";
import synthuriRouter from "./routes/synthuri.js";
import categoriiRouter from "./routes/categorii.js";
import authRouter from "./routes/auth.js";
import catalogRouter from "./routes/catalog.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRouter);
// Catalog public (doar citire, pentru vizitatorii site-ului)
app.use("/catalog", catalogRouter);
// Tot ce e sub /synthuri cere un token valid (administrare stoc pe utilizator)
app.use("/synthuri", requireAuth, synthuriRouter);
app.use("/categorii", categoriiRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Ruta nu există" });
});

app.use((err, req, res, next) => {
  // Cheie străină invalidă, de exemplu categorie_id inexistent
  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(400).json({ error: "Categoria nu există" });
  }
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: status === 500 ? "Eroare internă" : err.message,
  });
});

export default app;