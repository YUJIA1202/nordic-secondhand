<template>
  <div class="cart-wrap">
    <h1 class="page-title">Wishlist ♡</h1>

    <div v-if="!products.length" class="empty-state">
      <div class="big">♡</div>
      <p>Your wishlist is empty.<br>Heart products you love to save them here.</p>
      <RouterLink to="/" class="btn-primary">Browse Products</RouterLink>
    </div>

    <div v-else class="cart-items">
      <div v-for="p in products" :key="p.id" class="cart-item">
        <div class="ci-img">
          <img v-if="p.image" :src="p.image" :alt="p.name" class="ci-thumb" />
          <span v-else>{{ p.emoji }}</span>
        </div>
        <div class="ci-info">
          <div class="ci-name">{{ p.name }}</div>
          <div class="ci-sub">{{ p.brand }}</div>
          <div class="ci-price">€{{ p.price }}</div>
        </div>
        <div class="ci-actions">
          <button class="btn-atc" @click="moveToCart(p.id)">Add to Cart</button>
          <button class="ci-del" @click="wishStore.toggle(p.id)">Remove</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { PRODUCTS }         from '../data/products.js'
import { useWishlistStore } from '../stores/wishlist.js'
import { useCartStore }     from '../stores/cart.js'
import { useToastStore }    from '../stores/toast.js'

const wishStore  = useWishlistStore()
const cartStore  = useCartStore()
const toastStore = useToastStore()

const products = computed(() =>
  wishStore.ids.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean)
)

const moveToCart = (id) => {
  cartStore.add(id, 1)
  toastStore.show('Added to cart 🛒')
}
</script>

<style scoped>
.cart-wrap  { max-width: 800px; margin: 0 auto; padding: 2rem 1.5rem; }
.page-title { font-size: 1.9rem; color: var(--ink); margin-bottom: 1.5rem; }
.cart-items { display: flex; flex-direction: column; gap: 1rem; }

.cart-item {
  background: white; border-radius: var(--radius-lg);
  border: 1.5px solid var(--border); padding: 1rem;
  display: flex; gap: 1rem; align-items: center;
}
.ci-img  {
  width: 72px; height: 72px; border-radius: 8px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 2rem; border: 1px solid var(--border);
  background: var(--sand); overflow: hidden;
}
.ci-thumb { width: 100%; height: 100%; object-fit: cover; }
.ci-info  { flex: 1; }
.ci-name  { font-size: .9rem; font-weight: 700; color: var(--ink); }
.ci-sub   { font-size: .75rem; color: var(--muted); }
.ci-price { font-size: 1rem; font-weight: 700; color: var(--terracotta); margin-top: .25rem; }

.ci-actions { display: flex; flex-direction: column; align-items: flex-end; gap: .5rem; }
.btn-atc {
  background: var(--blue); color: white; border: none;
  border-radius: 8px; padding: .45rem .9rem; font-size: .78rem;
  font-weight: 700; text-transform: uppercase; cursor: pointer;
  transition: background var(--transition);
}
.btn-atc:hover { background: #1e4a70; }
.ci-del {
  background: none; border: none; color: var(--muted);
  font-size: .75rem; text-decoration: underline; cursor: pointer;
  transition: color var(--transition);
}
.ci-del:hover { color: var(--red); }
</style>
