import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { PRODUCTS } from '../data/products.js'

// ── helpers ──
const load = (key) => { try { return JSON.parse(localStorage.getItem('nyhavn_' + key)) || [] } catch { return [] } }
const save = (key, val) => localStorage.setItem('nyhavn_' + key, JSON.stringify(val))

export const useCartStore = defineStore('cart', () => {
  const items = ref(load('cart'))

  const count = computed(() => items.value.reduce((s, i) => s + i.qty, 0))

  const subtotal = computed(() =>
    items.value.reduce((s, i) => {
      const p = PRODUCTS.find(x => x.id === i.id)
      return s + (p ? p.price * i.qty : 0)
    }, 0)
  )

  const shipping = computed(() => subtotal.value > 100 ? 0 : 8.5)
  const total    = computed(() => subtotal.value + shipping.value)

  function add(id, qty = 1) {
    const existing = items.value.find(i => i.id === id)
    if (existing) existing.qty += qty
    else items.value.push({ id, qty })
    save('cart', items.value)
  }

  function remove(id) {
    items.value = items.value.filter(i => i.id !== id)
    save('cart', items.value)
  }

  function updateQty(id, delta) {
    const item = items.value.find(i => i.id === id)
    if (!item) return
    item.qty = Math.max(1, item.qty + delta)
    save('cart', items.value)
  }

  function clear() {
    items.value = []
    save('cart', [])
  }

  return { items, count, subtotal, shipping, total, add, remove, updateQty, clear }
})
