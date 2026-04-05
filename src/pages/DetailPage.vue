<template>
  <div class="detail-wrap" v-if="product">
    <button class="detail-back" @click="$router.back()">← Back</button>

    <div class="detail-grid">
      <!-- Image -->
      <div class="detail-img-main">
        <img v-if="product.image" :src="product.image" :alt="product.name" class="detail-photo" />
        <span v-else class="detail-emoji">{{ product.emoji }}</span>
      </div>

      <!-- Info -->
      <div>
        <div class="detail-brand">{{ product.brand }} · {{ product.cat }}</div>
        <h1 class="detail-title">{{ product.name }}</h1>
        <div class="price-row">
          <span class="detail-price">€{{ product.price }}</span>
          <span v-if="product.oldPrice" class="detail-old">€{{ product.oldPrice }}</span>
        </div>
        <p class="detail-desc">{{ product.desc }}</p>

        <!-- Sizes -->
        <div v-if="product.sizes" class="detail-opts">
          <div class="opt-label">Size</div>
          <div class="opt-btns">
            <button
              v-for="(s, i) in product.sizes" :key="s"
              :class="['opt-btn', { sel: selectedSize === s }]"
              @click="selectedSize = s"
            >{{ s }}</button>
          </div>
        </div>

        <!-- Colors -->
        <div v-if="product.colors" class="detail-opts">
          <div class="opt-label">Color</div>
          <div class="opt-btns">
            <button
              v-for="c in product.colors" :key="c"
              :class="['opt-btn', { sel: selectedColor === c }]"
              @click="selectedColor = c"
            >{{ c }}</button>
          </div>
        </div>

        <!-- Qty -->
        <div class="qty-row">
          <div class="opt-label" style="margin:0">Qty:</div>
          <button class="qty-btn" @click="qty = Math.max(1, qty - 1)">−</button>
          <span class="qty-num">{{ qty }}</span>
          <button class="qty-btn" @click="qty++">+</button>
        </div>

        <!-- Actions -->
        <div class="detail-actions">
          <button class="btn-cart-lg" @click="addToCart">Add to Cart 🛒</button>
          <button class="btn-wish-lg" @click="toggleWish">
            {{ wishStore.has(product.id) ? '♥' : '♡' }}
          </button>
        </div>

        <!-- Tags -->
        <div class="detail-tags">
          <span v-for="t in product.tags" :key="t" class="tag">{{ t }}</span>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="empty-state">
    <div class="big">🔍</div>
    <p>Product not found.</p>
    <RouterLink to="/" class="btn-primary">Back to Shop</RouterLink>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { PRODUCTS } from '../data/products.js'
import { useCartStore }     from '../stores/cart.js'
import { useWishlistStore } from '../stores/wishlist.js'
import { useToastStore }    from '../stores/toast.js'

const route       = useRoute()
const cartStore   = useCartStore()
const wishStore   = useWishlistStore()
const toastStore  = useToastStore()

const product     = computed(() => PRODUCTS.find(p => p.id === Number(route.params.id)))
const qty         = ref(1)
const selectedSize  = ref(null)
const selectedColor = ref(null)

const addToCart = () => {
  cartStore.add(product.value.id, qty.value)
  toastStore.show(`Added ${qty.value}× ${product.value.name} to cart 🛒`)
  qty.value = 1
}

const toggleWish = () => {
  const added = wishStore.toggle(product.value.id)
  toastStore.show(added ? 'Added to wishlist ♥' : 'Removed from wishlist')
}
</script>

<style scoped>
.detail-wrap  { max-width: 1100px; margin: 0 auto; padding: 2rem 1.5rem; }
.detail-back  {
  display: inline-flex; align-items: center; gap: .4rem;
  font-size: .82rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .05em; color: var(--blue); margin-bottom: 1.5rem;
  border: none; background: none; cursor: pointer;
}
.detail-back:hover { text-decoration: underline; }

.detail-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start;
}
@media (max-width: 768px) { .detail-grid { grid-template-columns: 1fr; } }

.detail-img-main {
  aspect-ratio: 1; border-radius: 16px; overflow: hidden;
  border: 2px solid var(--border); background: var(--sand);
  display: flex; align-items: center; justify-content: center;
}
.detail-photo { width: 100%; height: 100%; object-fit: cover; }
.detail-emoji { font-size: 8rem; }
.detail-brand  { font-size: .82rem; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); margin-bottom: .75rem; }
.detail-title  { font-size: 1.9rem; color: var(--ink); margin-bottom: .4rem; }
.price-row     { margin-bottom: .5rem; }
.detail-price  { font-size: 2rem; font-weight: 700; color: var(--terracotta); }
.detail-old    { font-size: 1rem; text-decoration: line-through; color: var(--muted); margin-left: .5rem; }
.detail-desc   { font-size: .9rem; color: var(--muted); line-height: 1.7; margin: 1rem 0 1.25rem; }
.detail-opts   { margin-bottom: 1.25rem; }

.qty-row       { display: flex; align-items: center; gap: .75rem; margin-bottom: 1.5rem; }
.qty-btn       {
  width: 34px; height: 34px; border: 1.5px solid var(--border);
  border-radius: 8px; background: white; font-size: 1.1rem;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: border-color var(--transition);
}
.qty-btn:hover { border-color: var(--blue); }
.qty-num       { font-size: 1rem; font-weight: 700; min-width: 28px; text-align: center; }

.detail-actions { display: flex; gap: .75rem; flex-wrap: wrap; margin-bottom: 1.5rem; }
.btn-cart-lg    {
  flex: 1; background: var(--blue); color: white; border: none;
  border-radius: 10px; padding: .85rem 2rem; font-family: 'Lato', sans-serif;
  font-size: .9rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .05em; cursor: pointer; transition: background var(--transition);
}
.btn-cart-lg:hover { background: #1e4a70; }
.btn-wish-lg    {
  background: white; color: var(--red); border: 2px solid var(--red);
  border-radius: 10px; padding: .85rem 1.2rem; font-size: 1rem; cursor: pointer;
  transition: all var(--transition);
}
.btn-wish-lg:hover { background: var(--red-light); }

.detail-tags { display: flex; flex-wrap: wrap; gap: .5rem; }
.tag {
  background: var(--sand); color: var(--muted);
  font-size: .72rem; padding: .25rem .7rem; border-radius: 100px;
  font-weight: 700; text-transform: uppercase; letter-spacing: .04em;
}
</style>
