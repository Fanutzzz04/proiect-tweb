
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";


async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });

if (!res.ok) {
  const body = await res.json().catch(() => ({}));
  throw new Error(body.error || `Eroare server: ${res.status}`);
}


  return res.status === 204 ? null : res.json();
}

export function fetchSynthuri() {
  return request("/synthuri");
}

export function createSynth(synth) {
  return request("/synthuri", {
    method: "POST",
    body: JSON.stringify(synth),
  });
}

export function updateSynth(id, changes) {
  return request(`/synthuri/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteSynth(id) {
  return request(`/synthuri/${id}`, {
    method: "DELETE",
  });
}

export function fetchSynth(id) {
  return request(`/synthuri/${id}`);
}


export function fetchCategorii() {
  return request("/categorii");
}