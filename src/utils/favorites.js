const key = 'book_favorites_v1'

// Récupère la liste des favoris depuis le localStorage
export function getFavorites() {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

// Sauvegarde la liste des favoris dans le localStorage
export function saveFavorites(list) {
  localStorage.setItem(key, JSON.stringify(list))
}

// Vérifie si un livre est dans les favoris
export function isFavorite(id) {
  return getFavorites().some(b => b.id === id)
}

// Ajoute un livre aux favoris
export function addFavorite(book) {
  const list = getFavorites()
  if (!list.some(b => b.id === book.id)) {
    list.push(book)
    saveFavorites(list)
  }
}

// Supprime un livre des favoris
export function removeFavorite(id) {
  const list = getFavorites().filter(b => b.id !== id)
  saveFavorites(list)
}

// Bascule l'état favori d'un livre
export function toggleFavorite(book) {
  if (isFavorite(book.id)) removeFavorite(book.id)
  else addFavorite(book)
}