<template>
  <section>
    <h1>Recent Books</h1>
    <SearchBar v-model="query" @search="onSearch" />
    <div v-if="loading" class="loader">Loading...</div>
    <div v-else>
      <p v-if="items.length === 0">No results.</p>
      <div>
        <BookCard v-for="b in items" :key="b.id" :book="b" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import SearchBar from '../components/SearchBar.vue'
import BookCard from '../components/BookCard.vue'
import { fetchVolumes } from '../services/api'

const items = ref([])
const loading = ref(false)
const query = ref('harry potter')

// Fonction pour charger les livres en fonction de la requête
async function load(q = query.value) {
  loading.value = true
  try {
    items.value = await fetchVolumes(q, 0, 20)
  } catch (e) {
    console.error(e)
    items.value = []
  } finally {
    loading.value = false
  }
}

// Fonction appelée lors de la recherche
function onSearch(q) {
  query.value = q || 'harry potter'
  load(query.value)
}

// Charger les livres au montage du composant
onMounted(() => {
  load()
})
</script>

