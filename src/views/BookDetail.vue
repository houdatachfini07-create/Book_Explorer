<template>
  <section>
    <div v-if="loading" class="loader">Loading...</div>
    <div v-else-if="book">
      <div class="detail">
        <img :src="thumb" alt="cover" class="cover" />
        <div class="info">
          <h1>{{ book.volumeInfo.title }}</h1>
          <p class="authors">{{ authors }}</p>
          <button @click="toggleFav" class="fav-btn">{{ fav ? 'Remove from favorites' : 'Add to favorites' }}</button>
          <div class="desc" v-html="book.volumeInfo.description || '<p>No description.</p>'"></div>
        </div>
      </div>
    </div>
    <div v-else>
      <p>The book was not found.</p>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { fetchVolumeById } from '../services/api'
import { isFavorite, toggleFavorite } from '../utils/favorites'

const route = useRoute()
const id = route.params.id

const book = ref(null)
const loading = ref(true)
const fav = ref(false)

// Fonction pour charger les détails du livre
async function load() {
  loading.value = true
  try {
    book.value = await fetchVolumeById(id)
    fav.value = isFavorite(book.value.id)
  } catch (e) {
    console.error(e)
    book.value = null
  } finally {
    loading.value = false
  }
}

// Fonction pour ajouter/supprimer des favoris
function toggleFav() {
  if (!book.value) return
  const minimal = {
    id: book.value.id,
    volumeInfo: {
      title: book.value.volumeInfo?.title || '',
      authors: book.value.volumeInfo?.authors || [],
      imageLinks: book.value.volumeInfo?.imageLinks || {}
    }
  }
  toggleFavorite(minimal)
  fav.value = isFavorite(book.value.id)
}

// Charger les détails au montage du composant
onMounted(load)

// Propriétés calculées pour l'affichage
const thumb = computed(() => {
  return book.value?.volumeInfo?.imageLinks?.thumbnail || 'https://via.placeholder.com/128x192?text=No+Cover'
})
const authors = computed(() => (book.value?.volumeInfo?.authors || []).join(', '))
</script>

