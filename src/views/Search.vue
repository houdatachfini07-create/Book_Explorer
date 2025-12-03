<template>
  <section>
    <h1>Search</h1>
    <SearchBar v-model="q" @search="onSearch" />
    <div v-if="loading" class="loader">Loading...</div>
    <div v-else>
      <p v-if="items.length === 0">No results for "{{ q }}"</p>
      <div>
        <BookCard v-for="b in items" :key="b.id" :book="b" />
      </div>
      <div v-if="total > items.length" class="pagination" >
        <button @click="prev" :disabled="startIndex===0">Prev</button>
        <button @click="next">Next</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import SearchBar from '../components/SearchBar.vue'
import BookCard from '../components/BookCard.vue'
import { fetchVolumes } from '../services/api'

const q = ref('')
const items = ref([])
const loading = ref(false)
const startIndex = ref(0)
const maxResults = 20
const total = ref(0)

// Fonction pour effectuer la recherche
async function search(query, index = 0) {
  if (!query) {
    items.value = []
    total.value = 0
    return
  }
  loading.value = true
  try {
    const res = await fetchVolumes(query, index, maxResults)
    items.value = res
    total.value = (res.length === maxResults) ? index + maxResults + 1 : index + res.length
  } catch (e) {
    items.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

// Fonction appelée lors de la recherche
function onSearch(val) {
  startIndex.value = 0
  q.value = val
  search(q.value, startIndex.value)
}

// Fonctions de pagination
function next() {
  startIndex.value += maxResults
  search(q.value, startIndex.value)
}

//  Fonction pour aller à la page précédente
function prev() {
  startIndex.value = Math.max(0, startIndex.value - maxResults)
  search(q.value, startIndex.value)
}
</script>

