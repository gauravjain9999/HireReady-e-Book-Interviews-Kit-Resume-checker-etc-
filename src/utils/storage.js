/* Safe wrappers around Web Storage (private mode and embedded previews can throw). */
export function readJSON(key, fallback = null, store = localStorage) {
  try {
    const raw = store.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function writeJSON(key, value, store = localStorage) {
  try {
    store.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or blocked: ignore */
  }
}

export function remove(key) {
  try {
    localStorage.removeItem(key)
    sessionStorage.removeItem(key)
  } catch {
    /* ignore */
  }
}
