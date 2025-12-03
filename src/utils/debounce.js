// Implémente une fonction de debounce pour limiter la fréquence d'exécution d'une fonction
export function debounce(fn, wait = 300) {
  let t
  return (...args) => {
    clearTimeout(t)
    t = setTimeout(() => fn(...args), wait)
  }
}