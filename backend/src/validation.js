export const TIPURI_SINTEZA = [
  "analog",
  "digital",
  "modular",
  "hybrid",
  "fm",
  "groovebox",
];

const TITLU_MAX = 100;

// partial = true pentru PATCH (se verifică doar câmpurile trimise)
export function valideazaSynth(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || body.title.trim() === "") {
      erori.push("title este obligatoriu");
    } else if (body.title.trim().length > TITLU_MAX) {
      erori.push(`title are maximum ${TITLU_MAX} de caractere`);
    } else {
      date.title = body.title.trim();
    }
  }

  if (!partial || body.synthesis_type !== undefined) {
    const tip = body.synthesis_type ?? "analog";
    if (!TIPURI_SINTEZA.includes(tip)) {
      erori.push(`synthesis_type trebuie să fie una din: ${TIPURI_SINTEZA.join(", ")}`);
    } else {
      date.synthesis_type = tip;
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

  // Câmpuri opționale de showroom (listă albă)
  if (body.brand !== undefined) {
    if (typeof body.brand !== "string") {
      erori.push("brand trebuie să fie text");
    } else {
      date.brand = body.brand.trim() || "Boutique Audio";
    }
  }

  if (body.price !== undefined) {
    const pret = Number(body.price);
    if (Number.isNaN(pret) || pret < 0) {
      erori.push("price trebuie să fie un număr pozitiv");
    } else {
      date.price = pret;
    }
  }

  if (body.polyphony !== undefined) {
    if (typeof body.polyphony !== "string") {
      erori.push("polyphony trebuie să fie text");
    } else {
      date.polyphony = body.polyphony.trim();
    }
  }

  if (body.year !== undefined) {
    const an = Number(body.year);
    if (!Number.isInteger(an) || an < 1950 || an > 2100) {
      erori.push("year trebuie să fie un an valid");
    } else {
      date.year = an;
    }
  }

  if (body.inStock !== undefined) {
    if (typeof body.inStock !== "boolean") {
      erori.push("inStock trebuie să fie true sau false");
    } else {
      date.inStock = body.inStock;
    }
  }

  if (body.image !== undefined) {
    if (typeof body.image !== "string") {
      erori.push("image trebuie să fie text");
    } else if (body.image.trim() !== "") {
      date.image = body.image.trim();
    }
  }

  if (body.youtubeId !== undefined) {
    if (typeof body.youtubeId !== "string") {
      erori.push("youtubeId trebuie să fie text");
    } else if (body.youtubeId.trim() !== "") {
      date.youtubeId = body.youtubeId.trim();
    }
  }

  if (body.description !== undefined) {
    if (typeof body.description !== "string") {
      erori.push("description trebuie să fie text");
    } else if (body.description.trim() !== "") {
      date.description = body.description.trim();
    }
  }

  if (body.specs !== undefined) {
    if (!Array.isArray(body.specs) || !body.specs.every((s) => typeof s === "string")) {
      erori.push("specs trebuie să fie o listă de texte");
    } else {
      date.specs = body.specs;
    }
  }

  return { erori, date };
}

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive
export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}