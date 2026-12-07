import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaSynth } from "../validation.js";

const router = Router();

// Etapa 10: utilizator demo fix. În Etapa 11 vine din token JWT.
const DEMO_USER_ID = 1;

const SELECT_SYNTH = `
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

async function getSynth(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_SYNTH} WHERE s.id = ? AND s.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapSynth(rows[0]) : null;
}

async function loadSynth(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const synth = await getSynth(id, DEMO_USER_ID);
  if (!synth) {
    res.status(404).json({ error: "Sintetizatorul nu există" });
    return null;
  }
  return synth;
}

// GET /synthuri
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_SYNTH} WHERE s.user_id = ? ORDER BY s.owned ASC, s.created_at DESC, s.id DESC`,
    [DEMO_USER_ID]
  );
  res.json(rows.map(mapSynth));
});

// GET /synthuri/:id
router.get("/:id", async (req, res) => {
  const synth = await loadSynth(req, res);
  if (synth) res.json(synth);
});

// POST /synthuri
router.post("/", async (req, res) => {
  const { erori, date } = valideazaSynth(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const [result] = await pool.query(
    `INSERT INTO synthuri (user_id, categorie_id, title, owned, synthesis_type, brand, price, polyphony, year, image, youtubeId, description)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      DEMO_USER_ID,
      date.categorie_id ?? null,
      date.title,
      date.owned ?? false,
      date.synthesis_type,
      date.brand ?? null,
      date.price ?? null,
      date.polyphony ?? null,
      date.year ?? null,
      date.image ?? null,
      date.youtubeId ?? null,
      date.description ?? null,
    ]
  );

  res.status(201).json(await getSynth(result.insertId, DEMO_USER_ID));
});

// PATCH /synthuri/:id
router.patch("/:id", async (req, res) => {
  const synth = await loadSynth(req, res);
  if (!synth) return;

  const { erori, date } = valideazaSynth(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const coloane = Object.keys(date);
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE synthuri SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), synth.id, DEMO_USER_ID]
  );

  res.json(await getSynth(synth.id, DEMO_USER_ID));
});

// DELETE /synthuri/:id
router.delete("/:id", async (req, res) => {
  const synth = await loadSynth(req, res);
  if (!synth) return;

  await pool.query("DELETE FROM synthuri WHERE id = ? AND user_id = ?", [
    synth.id,
    DEMO_USER_ID,
  ]);
  res.status(204).end();
});

export default router;