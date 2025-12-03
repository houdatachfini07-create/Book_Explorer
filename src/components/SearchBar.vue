<template>
  <div class="searchbar">
    <input
      v-model="q"
      @input="onInput"
      :placeholder="placeholder"
      type="search"
      class="search-input"
    />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { debounce } from '../utils/debounce'

// Définition des props et des événements émis
const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Search (title, author, ISBN)...' }
})
const emit = defineEmits(['update:modelValue', 'search'])

// Référence réactive pour la valeur de l'input
const q = ref(props.modelValue)
watch(() => props.modelValue, (v) => q.value = v)

// Fonction debounce pour limiter la fréquence des appels lors de la saisie
const debounced = debounce((val) => {
  emit('search', val)
  emit('update:modelValue', val)
}, 350)

// Fonction appelée à chaque saisie dans l'input
function onInput() {
  debounced(q.value)
}
</script>

