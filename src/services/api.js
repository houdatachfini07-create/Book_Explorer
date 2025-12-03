const BASE = 'https://www.googleapis.com/books/v1/volumes'

// Recherche de livres via l'API Google Books
export async function fetchVolumes(query, startIndex = 0, maxResults = 20) {
  const q = encodeURIComponent(query || 'bestsellers')
  const url = `${BASE}?q=${q}&startIndex=${startIndex}&maxResults=${maxResults}&langRestrict=en`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Error API livres')
  const data = await res.json()
  return data.items || []
}

// Récupère les détails d'un livre par son ID via l'API Google Books
export async function fetchVolumeById(id) {
  const url = `${BASE}/${encodeURIComponent(id)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Error API volume')
  return res.json()
}