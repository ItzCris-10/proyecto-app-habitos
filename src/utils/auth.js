export const KEY = "brotito_db_v1";
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const estadoInicial = () => ({
  users: [],
  session: null,
  habits: [],
  logs: [],
  blocks: [],
});

export function cargarDb() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || estadoInicial();
  } catch {
    return estadoInicial();
  }
}

export function guardarDb(db) {
  localStorage.setItem(KEY, JSON.stringify(db));
}

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export async function hashPassword(texto) {
  try {
    const buffer = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode("brotito:" + texto)
    );
    return [...new Uint8Array(buffer)]
      .map((x) => x.toString(16).padStart(2, "0"))
      .join("");
  } catch {
    return "p:" + btoa(unescape(encodeURIComponent(texto)));
  }
}