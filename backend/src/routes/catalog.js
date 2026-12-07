import { Router } from "express";
import { pool } from "../db.js";
import { parseId } from "../validation.js";

const router = Router();

const SELECT_PUBLIC = `
  SELECT s.id, s.title, s.owned, s.synthesis_type, s.categorie_id,
         c.nume AS categorie_nume,
         s.brand, s.price, s.polyphony, s.year, s.image, s.youtubeId, s.description,
         s.created_at
  FROM synthuri s
  LEFT JOIN categorii c ON c.id = s.categorie_id
`;

function mapSynth(row) {
  return {
    ...row,
    owned: Boolean(row.owned),
    price: row.price !== null ? Number(row.price) : null,
  };
}

// GET /catalog — public, doar citire (pentru vizitatori)
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_PUBLIC} ORDER BY s.created_at DESC, s.id DESC`
  );
  res.json(rows.map(mapSynth));
});

// GET /catalog/:id — public, doar citire
router.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "Id invalid" });

  const [rows] = await pool.query(`${SELECT_PUBLIC} WHERE s.id = ?`, [id]);
  if (rows.length === 0) {
    return res.status(404).json({ error: "Sintetizatorul nu există" });
  }
  res.json(mapSynth(rows[0]));
});

export default router;