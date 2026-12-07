export const TIPURI_SINTEZA = [
  "analog",
  "digital",
  "modular",
  "hybrid",
  "fm",
  "groovebox",
];

const TITLE_MAX = 100;

export function valideazaSynth(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || body.title.trim() === "") {
      erori.push("title este obligatoriu");
    } else if (body.title.trim().length > TITLE_MAX) {
      erori.push(`title are maximum ${TITLE_MAX} de caractere`);
    } else {
      date.title = body.title.trim();
    }
  }

  if (!partial || body.synthesis_type !== undefined) {
    const t = body.synthesis_type ?? "analog";
    if (!TIPURI_SINTEZA.includes(t)) {
      erori.push(`synthesis_type trebuie să fie una din: ${TIPURI_SINTEZA.join(", ")}`);
    } else {
      date.synthesis_type = t;
    }
  }

  if (body.owned !== undefined) {
    if (typeof body.owned !== "boolean") {
      erori.push("owned trebuie să fie true sau false");
    } else {
      date.owned = body.owned;
    }
  } else if (!partial) {
    date.owned = false;
  }

  // null sau lipsă înseamnă fără categorie
  if (!partial || body.categorie_id !== undefined) {
    const c = body.categorie_id ?? null;
    if (c !== null && (!Number.isInteger(c) || c <= 0)) {
      erori.push("categorie_id trebuie să fie un id valid sau null");
    } else {
      date.categorie_id = c;
    }
  }

  // Câmpuri opționale SyntHub
  if (body.brand !== undefined) {
    date.brand = typeof body.brand === "string" && body.brand.trim() !== "" ? body.brand.trim().slice(0, 100) : null;
  }
  if (body.price !== undefined) {
    if (body.price === null || body.price === "") {
      date.price = null;
    } else {
      const p = Number(body.price);
      if (Number.isNaN(p) || p < 0) {
        erori.push("price trebuie să fie un număr pozitiv");
      } else {
        date.price = p;
      }
    }
  }
  if (body.polyphony !== undefined) {
    date.polyphony = typeof body.polyphony === "string" && body.polyphony.trim() !== "" ? body.polyphony.trim().slice(0, 100) : null;
  }
  if (body.year !== undefined) {
    if (body.year === null || body.year === "") {
      date.year = null;
    } else {
      const y = Number(body.year);
      if (!Number.isInteger(y) || y < 1950 || y > 2100) {
        erori.push("year trebuie să fie un an valid");
      } else {
        date.year = y;
      }
    }
  }
  if (body.image !== undefined) {
    date.image = typeof body.image === "string" && body.image.trim() !== "" ? body.image.trim().slice(0, 500) : null;
  }
  if (body.youtubeId !== undefined) {
    date.youtubeId = typeof body.youtubeId === "string" && body.youtubeId.trim() !== "" ? body.youtubeId.trim().slice(0, 100) : null;
  }
  if (body.description !== undefined) {
    date.description = typeof body.description === "string" && body.description.trim() !== "" ? body.description.trim() : null;
  }

  return { erori, date };
}

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}