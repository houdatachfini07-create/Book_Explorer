<template>
  <section>
    <h1>My favorites</h1>
    <p v-if="items.length === 0">No favorites. Add books from the list or the detail page.</p>
    <div v-else>
      <div v-for="b in items" :key="b.id" class="fav-item">
        <img :src="b.volumeInfo.imageLinks?.thumbnail || placeholder" class="thumb" />
        <div class="meta">
          <router-link :to="`/book/${b.id}`">{{ b.volumeInfo.title }}</router-link>
          <p class="authors">{{ (b.volumeInfo.authors || []).join(', ') }}</p>
        </div>
        <button @click="remove(b.id)" class="remove">Delete</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getFavorites, removeFavorite } from '../utils/favorites'

const items = ref([])
const placeholder = 'https://via.placeholder.com/80x120?text=No+Cover'

// Fonction pour charger les favoris
function load() {
  items.value = getFavorites()
}

// Fonction pour supprimer un favori
function remove(id) {
  removeFavorite(id)
  load()
}

// Charger les favoris au montage du composant
onMounted(load)
</script>

