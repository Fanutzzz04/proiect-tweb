export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

const TOKEN_KEY = "synthub_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}


let onUnauthorized = () => {};
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}


async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    // Token expirat sau invalid pe o rută protejată: ieșire din cont
    if (res.status === 401 && token && !path.startsWith("/auth/")) {
      onUnauthorized();
    }
    throw new Error(body.error || `Eroare server: ${res.status}`);
  }

  // 204 No Content nu are corp
  return res.status === 204 ? null : res.json();
}

// Autentificare
export function login(email, parola) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, parola }),
  });
}

export function register(nume, email, parola) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nume, email, parola }),
  });
}

export function fetchMe() {
  return request("/auth/me");
}

// Catalog public (fără autentificare — doar citire)
export function fetchCatalog() {
  return request("/catalog");
}

export function fetchCatalogSynth(id) {
  return request(`/catalog/${id}`);
}

// Sintetizatoare (rute protejate cu JWT — administrare stoc)
export function fetchSynthuri() {
  return request("/synthuri");
}

export function fetchSynth(id) {
  return request(`/synthuri/${id}`);
}

export function createSynth(date) {
  return request("/synthuri", {
    method: "POST",
    body: JSON.stringify(date),
  });
}

export function updateSynth(id, date) {
  return request(`/synthuri/${id}`, {
    method: "PATCH",
    body: JSON.stringify(date),
  });
}

export function deleteSynth(id) {
  return request(`/synthuri/${id}`, {
    method: "DELETE",
  });
}

// Categorii
export function fetchCategorii() {
  return request("/categorii");
}