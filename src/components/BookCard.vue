<template>
  <article class="book-card">
    <router-link :to="`/book/${book.id}`" class="thumb-link">
      <img :src="thumb" alt="cover" class="thumb" />
    </router-link>
    <div class="meta">
      <h3 class="title">{{ book.volumeInfo.title }}</h3>
      <p class="authors">{{ authorsText }}</p>
      <div class="actions">
        <button @click="toggle" :aria-pressed="fav" class="fav-btn">
          {{ fav ? '★' : '☆' }} Favorites
        </button>
        <router-link :to="`/book/${book.id}`" class="detail-link">Details</router-link>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { isFavorite, toggleFavorite } from '../utils/favorites'

// Définition des props
const props = defineProps({
  book: { type: Object, required: true }
})

// Référence réactive pour l'état favori
const fav = ref(isFavorite(props.book.id))

// Met à jour l'état favori si le livre change
watch(() => props.book.id, () => {
  fav.value = isFavorite(props.book.id)
})

// Fonction pour basculer l'état favori
function toggle() {
  toggleFavorite(normalizedBook)
  fav.value = isFavorite(props.book.id)
}

// Computed properties pour l'image de couverture et les auteurs
const thumb = computed(() => {
  return (
    props.book.volumeInfo?.imageLinks?.thumbnail ||
    props.book.volumeInfo?.imageLinks?.smallThumbnail ||
    'https://via.placeholder.com/128x192?text=No+Cover'
  )
})

// Texte des auteurs
const authorsText = computed(() => {
  return (props.book.volumeInfo?.authors || []).join(', ')
})

// Save a compact object to favorites (id + minimal info)
const normalizedBook = {
  id: props.book.id,
  volumeInfo: {
    title: props.book.volumeInfo?.title || '',
    authors: props.book.volumeInfo?.authors || [],
    imageLinks: props.book.volumeInfo?.imageLinks || {}
  }
}
</script>

