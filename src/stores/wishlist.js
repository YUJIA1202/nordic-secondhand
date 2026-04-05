import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const load = (key) => { try { return JSON.parse(localStorage.getItem('nyhavn_' + key)) || [] } catch { return [] } }
const save = (key, val) => localStorage.setItem('nyhavn_' + key, JSON.stringify(val))

export const useWishlistStore = defineStore('wishlist', () => {
  const ids = ref(load('wishlist'))

  const count = computed(() => ids.value.length)

  function has(id) { return ids.value.includes(id) }

  function toggle(id) {
    const idx = ids.value.indexOf(id)
    if (idx >= 0) ids.value.splice(idx, 1)
    else ids.value.push(id)
    save('wishlist', ids.value)
    return idx < 0 // true = added
  }

  return { ids, count, has, toggle }
})
