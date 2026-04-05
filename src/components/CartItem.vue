<template>
  <div class="cart-item">
    <div class="ci-img">
      <img v-if="product.image" :src="product.image" :alt="product.name" class="ci-thumb" />
      <span v-else>{{ product.emoji }}</span>
    </div>
    <div class="ci-info">
      <div class="ci-name">{{ product.name }}</div>
      <div class="ci-sub">{{ product.brand }}</div>
      <div class="ci-price">€{{ (product.price * item.qty).toLocaleString() }}</div>
    </div>
    <div class="ci-actions">
      <div class="ci-qty">
        <button class="ci-qbtn" @click="cartStore.updateQty(item.id, -1)">−</button>
        <span class="ci-qnum">{{ item.qty }}</span>
        <button class="ci-qbtn" @click="cartStore.updateQty(item.id, 1)">+</button>
      </div>
      <button class="ci-del" @click="cartStore.remove(item.id)">Remove</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '../stores/cart.js'
import { PRODUCTS } from '../data/products.js'

const props = defineProps({ item: { type: Object, required: true } })
const cartStore = useCartStore()
const product   = computed(() => PRODUCTS.find(p => p.id === props.item.id))
</script>

<style scoped>
.cart-item {
  background: white; border-radius: var(--radius-lg);
  border: 1.5px solid var(--border); padding: 1rem;
  display: flex; gap: 1rem; align-items: flex-start;
}
.ci-img {
  width: 72px; height: 72px; border-radius: 8px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 2rem; border: 1px solid var(--border);
  background: var(--sand); overflow: hidden;
}
.ci-thumb { width: 100%; height: 100%; object-fit: cover; }
.ci-info   { flex: 1; }
.ci-name   { font-size: .9rem; font-weight: 700; color: var(--ink); margin-bottom: .2rem; }
.ci-sub    { font-size: .75rem; color: var(--muted); }
.ci-price  { font-size: 1rem; font-weight: 700; color: var(--terracotta); margin-top: .3rem; }
.ci-actions { margin-left: auto; display: flex; flex-direction: column; align-items: flex-end; gap: .5rem; }
.ci-qty    { display: flex; align-items: center; gap: .4rem; }
.ci-qbtn   {
  width: 26px; height: 26px; border: 1px solid var(--border);
  border-radius: 6px; background: white; font-size: .9rem;
  display: flex; align-items: center; justify-content: center;
  transition: border-color var(--transition);
}
.ci-qbtn:hover { border-color: var(--blue); }
.ci-qnum   { font-size: .85rem; font-weight: 700; min-width: 22px; text-align: center; }
.ci-del    {
  background: none; border: none; color: var(--muted);
  font-size: .75rem; text-decoration: underline;
  transition: color var(--transition); cursor: pointer;
}
.ci-del:hover { color: var(--red); }
</style>
