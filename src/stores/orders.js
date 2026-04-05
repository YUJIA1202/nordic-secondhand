import { defineStore } from 'pinia'
import { ref } from 'vue'
import { PRODUCTS } from '../data/products.js'

const load = (key) => { try { return JSON.parse(localStorage.getItem('nyhavn_' + key)) || [] } catch { return [] } }
const save = (key, val) => localStorage.setItem('nyhavn_' + key, JSON.stringify(val))

const fmtDateTime = (ts) => new Date(ts).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
const fmtDate     = (ts) => new Date(ts).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })

function generateTracking() {
  const now = Date.now()
  return [
    { title: 'Order Placed', time: fmtDateTime(now),             loc: 'Nyhavn Market, Copenhagen', done: true,  current: false },
    { title: 'Processing',   time: fmtDateTime(now + 3_600_000), loc: 'Warehouse, Aarhus',         done: true,  current: false },
    { title: 'Dispatched',   time: fmtDateTime(now + 86_400_000),loc: 'PostNord Logistics Hub',    done: false, current: true  },
    { title: 'In Transit',   time: 'Est. ' + fmtDate(now + 172_800_000), loc: 'En route to destination', done: false, current: false },
    { title: 'Delivered',    time: 'Est. ' + fmtDate(now + 259_200_000), loc: 'Your address',             done: false, current: false },
  ]
}

export const useOrdersStore = defineStore('orders', () => {
  const list = ref(load('orders'))

  function place(cartItems, total) {
    const order = {
      id:       'NYH-' + Date.now().toString(36).toUpperCase(),
      date:     new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      items:    cartItems.map(i => {
        const p = PRODUCTS.find(x => x.id === i.id)
        return { id: i.id, name: p.name, brand: p.brand, emoji: p.emoji, image: p.image, bg: '#E8DDD0', qty: i.qty, price: p.price }
      }),
      total,
      status:   'processing',
      tracking: generateTracking(),
    }
    list.value.unshift(order)
    save('orders', list.value)
    return order
  }

  return { list, place }
})
