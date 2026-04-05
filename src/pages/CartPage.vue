<template>
  <div class="cart-wrap">
    <h1 class="page-title">Your Cart</h1>

    <!-- Empty -->
    <div v-if="!cartStore.items.length" class="empty-state">
      <div class="big">🛍️</div>
      <p>Your cart is empty.<br>Discover something lovely from our shop.</p>
      <RouterLink to="/" class="btn-primary">Browse Products</RouterLink>
    </div>

    <!-- Filled -->
    <div v-else class="cart-layout">
      <!-- Items -->
      <div class="cart-items">
        <CartItem v-for="item in cartStore.items" :key="item.id" :item="item" />
      </div>

      <!-- Summary -->
      <div class="cart-summary">
        <div class="summary-title">Order Summary</div>

        <div class="sum-row"><span>Subtotal</span><span>€{{ cartStore.subtotal.toLocaleString() }}</span></div>
        <div class="sum-row">
          <span>Shipping</span>
          <span v-if="cartStore.shipping === 0" class="free">Free</span>
          <span v-else>€{{ cartStore.shipping.toFixed(2) }}</span>
        </div>
        <div class="sum-row hint"><span>Free shipping over €100</span></div>

        <div class="coupon-row">
          <input v-model="couponCode" type="text" placeholder="Coupon code" @keydown.enter="applyCoupon" />
          <button @click="applyCoupon">Apply</button>
        </div>

        <div class="sum-row total">
          <span>Total</span>
          <span>€{{ cartStore.total.toFixed(2) }}</span>
        </div>

        <button class="btn-checkout" @click="showCheckout = true">Checkout →</button>
        <div class="secure-note">🔒 Secure checkout · 30-day returns</div>
      </div>
    </div>

    <!-- Checkout modal -->
    <CheckoutModal v-model="showCheckout" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore }  from '../stores/cart.js'
import { useToastStore } from '../stores/toast.js'
import CartItem       from '../components/CartItem.vue'
import CheckoutModal  from '../components/CheckoutModal.vue'

const cartStore   = useCartStore()
const toastStore  = useToastStore()
const showCheckout = ref(false)
const couponCode   = ref('')

const applyCoupon = () => {
  if (couponCode.value.trim().toUpperCase() === 'NORDIC10')
    toastStore.show('10% discount applied! 🎉')
  else
    toastStore.show('Invalid coupon code. Try: NORDIC10')
}
</script>

<style scoped>
.cart-wrap    { max-width: 1000px; margin: 0 auto; padding: 2rem 1.5rem; }
.page-title   { font-size: 1.9rem; color: var(--ink); margin-bottom: 1.5rem; }

.cart-layout  { display: grid; grid-template-columns: 1fr 340px; gap: 2rem; align-items: start; }
@media (max-width: 768px) { .cart-layout { grid-template-columns: 1fr; } }

.cart-items   { display: flex; flex-direction: column; gap: 1rem; }

.cart-summary {
  background: white; border-radius: var(--radius-lg);
  border: 1.5px solid var(--border); padding: 1.5rem;
  position: sticky; top: 80px;
}
.summary-title { font-size: 1.15rem; font-weight: 700; margin-bottom: 1.25rem; color: var(--ink); }

.sum-row {
  display: flex; justify-content: space-between;
  font-size: .875rem; color: var(--muted); padding: .35rem 0;
}
.sum-row.total {
  font-size: 1.1rem; font-weight: 700; color: var(--ink);
  border-top: 1.5px solid var(--border); padding-top: .75rem; margin-top: .5rem;
}
.sum-row.hint span { font-size: .72rem; }
.free { color: var(--sage); }

.coupon-row  { display: flex; gap: .5rem; margin: 1rem 0; }
.coupon-row input {
  flex: 1; border: 1.5px solid var(--border); border-radius: 8px;
  padding: .5rem .75rem; font-size: .82rem; outline: none; font-family: 'Lato', sans-serif;
}
.coupon-row input:focus { border-color: var(--blue); }
.coupon-row button {
  background: var(--sage); color: white; border: none;
  border-radius: 8px; padding: .5rem 1rem;
  font-family: 'Lato', sans-serif; font-size: .8rem; font-weight: 700; cursor: pointer;
}

.btn-checkout {
  width: 100%; background: var(--red); color: white; border: none;
  border-radius: 10px; padding: 1rem; font-family: 'Lato', sans-serif;
  font-size: .95rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .06em; margin-top: 1rem; cursor: pointer;
  transition: background var(--transition);
}
.btn-checkout:hover { background: #a02820; }

.secure-note {
  display: flex; align-items: center; gap: .35rem;
  font-size: .72rem; color: var(--muted);
  margin-top: .75rem; justify-content: center;
}
</style>
