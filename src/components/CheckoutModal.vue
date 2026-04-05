<template>
  <Transition name="modal">
    <div v-if="modelValue" class="modal-overlay" @click.self="$emit('update:modelValue', false)">
      <Transition name="modal-box" appear>
        <div v-if="modelValue" class="checkout-box">
          <h2>Checkout</h2>

          <div class="checkout-section">
            <h3>Delivery Address</h3>
            <div class="form-row">
              <div class="fld"><label>First Name</label><input type="text" placeholder="Anders"></div>
              <div class="fld"><label>Last Name</label><input type="text" placeholder="Larsen"></div>
            </div>
            <div class="form-row full">
              <div class="fld"><label>Email</label><input type="email" placeholder="anders@example.com"></div>
            </div>
            <div class="form-row full">
              <div class="fld"><label>Address</label><input type="text" placeholder="Nyhavn 17"></div>
            </div>
            <div class="form-row">
              <div class="fld"><label>City</label><input type="text" placeholder="Copenhagen"></div>
              <div class="fld"><label>Postcode</label><input type="text" placeholder="1051"></div>
            </div>
            <div class="form-row full">
              <div class="fld"><label>Country</label>
                <select>
                  <option>Denmark</option><option>Sweden</option><option>Norway</option>
                  <option>Finland</option><option>Germany</option><option>United Kingdom</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </div>

          <div class="checkout-section">
            <h3>Payment</h3>
            <div class="form-row full">
              <div class="fld"><label>Card Number</label>
                <input type="text" placeholder="1234 5678 9012 3456" maxlength="19">
              </div>
            </div>
            <div class="form-row">
              <div class="fld"><label>Expiry</label><input type="text" placeholder="MM / YY"></div>
              <div class="fld"><label>CVV</label><input type="text" placeholder="123" maxlength="3"></div>
            </div>
          </div>

          <div class="checkout-footer">
            <button class="btn-outline" @click="$emit('update:modelValue', false)">Cancel</button>
            <button class="btn-success" style="flex:1" @click="place">Place Order →</button>
          </div>
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup>
import { useCartStore }   from '../stores/cart.js'
import { useOrdersStore } from '../stores/orders.js'
import { useToastStore }  from '../stores/toast.js'
import { useRouter }      from 'vue-router'

defineProps({ modelValue: Boolean })
const emit = defineEmits(['update:modelValue'])

const cartStore   = useCartStore()
const ordersStore = useOrdersStore()
const toastStore  = useToastStore()
const router      = useRouter()

const place = () => {
  if (!cartStore.items.length) { toastStore.show('Cart is empty!'); return }
  ordersStore.place([...cartStore.items], cartStore.total)
  cartStore.clear()
  emit('update:modelValue', false)
  toastStore.show('Order placed! 🎉 Thank you.')
  setTimeout(() => router.push('/orders'), 600)
}
</script>

<style scoped>
.checkout-box {
  background: var(--cream); border-radius: 16px;
  width: 100%; max-width: 520px; max-height: 90vh; overflow-y: auto;
}
h2 { font-size: 1.5rem; color: var(--ink); padding: 1.5rem 1.5rem .5rem; }
.checkout-section { padding: .75rem 1.5rem; }
.checkout-section + .checkout-section { border-top: 1px solid var(--border); }
.checkout-section h3 {
  font-size: .75rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .07em; color: var(--muted); margin-bottom: .75rem;
  font-family: 'Lato', sans-serif;
}
.form-row       { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; margin-bottom: .75rem; }
.form-row.full  { grid-template-columns: 1fr; }
.checkout-footer { padding: 1rem 1.5rem 1.5rem; display: flex; gap: .75rem; }
</style>
