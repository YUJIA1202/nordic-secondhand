<template>
  <div class="orders-wrap">
    <h1 class="page-title">My Orders</h1>

    <div v-if="!ordersStore.list.length" class="empty-state">
      <div class="big">📦</div>
      <p>No orders yet.<br>Place your first order and it'll appear here.</p>
      <RouterLink to="/" class="btn-primary">Start Shopping</RouterLink>
    </div>

    <div v-else>
      <div v-for="order in ordersStore.list" :key="order.id" class="order-card">
        <!-- Head -->
        <div class="order-head">
          <div>
            <div class="order-num">Order #{{ order.id }}</div>
            <div class="order-date">{{ order.date }}</div>
          </div>
          <span :class="['order-status', 'st-' + order.status]">
            {{ capitalize(order.status) }}
          </span>
        </div>

        <!-- Items -->
        <div class="order-body">
          <div v-for="item in order.items" :key="item.id" class="order-item-row">
            <div class="oi-img">
              <img v-if="item.image" :src="item.image" :alt="item.name" class="oi-thumb" />
              <span v-else>{{ item.emoji }}</span>
            </div>
            <div class="oi-info">
              <div class="oi-name">{{ item.name }}</div>
              <div class="oi-sub">{{ item.brand }} · Qty: {{ item.qty }}</div>
            </div>
            <div class="oi-price">€{{ (item.price * item.qty).toLocaleString() }}</div>
          </div>

          <div class="order-footer">
            <button class="track-btn" @click="trackingOrder = order">
              📍 Track Shipment
            </button>
            <span class="order-total">Total: €{{ order.total.toFixed(2) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Tracking modal -->
    <TrackingModal :order="trackingOrder" @close="trackingOrder = null" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useOrdersStore } from '../stores/orders.js'
import TrackingModal from '../components/TrackingModal.vue'

const ordersStore  = useOrdersStore()
const trackingOrder = ref(null)

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1)
</script>

<style scoped>
.orders-wrap { max-width: 900px; margin: 0 auto; padding: 2rem 1.5rem; }
.page-title  { font-size: 1.9rem; color: var(--ink); margin-bottom: 1.5rem; }

.order-card  {
  background: white; border-radius: var(--radius-lg);
  border: 1.5px solid var(--border); margin-bottom: 1.25rem; overflow: hidden;
}
.order-head  {
  display: flex; align-items: center; justify-content: space-between;
  padding: 1rem 1.25rem; background: var(--sand); flex-wrap: wrap; gap: .5rem;
}
.order-num   { font-size: .78rem; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); }
.order-date  { font-size: .78rem; color: var(--muted); }
.order-status {
  font-size: .75rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .05em; padding: .25rem .75rem; border-radius: 100px;
}
.st-processing { background: var(--mustard-light); color: #8A6200; }
.st-shipped    { background: var(--blue-light);    color: var(--blue); }
.st-delivered  { background: var(--sage-light);    color: var(--sage); }
.st-cancelled  { background: var(--red-light);     color: var(--red); }

.order-body  { padding: 1.25rem; }
.order-item-row {
  display: flex; align-items: center; gap: .75rem;
  padding: .5rem 0; border-bottom: 1px solid var(--sand);
}
.order-item-row:last-of-type { border: none; }
.oi-img  {
  width: 48px; height: 48px; border-radius: 8px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.5rem; border: 1px solid var(--border);
  background: var(--sand); overflow: hidden;
}
.oi-thumb { width: 100%; height: 100%; object-fit: cover; }
.oi-info  { flex: 1; }
.oi-name  { font-size: .85rem; font-weight: 700; color: var(--ink); }
.oi-sub   { font-size: .73rem; color: var(--muted); }
.oi-price { font-size: .9rem; font-weight: 700; color: var(--terracotta); }

.order-footer {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: .75rem; flex-wrap: wrap; gap: .5rem;
}
.track-btn {
  display: inline-flex; align-items: center; gap: .4rem;
  background: none; border: 1.5px solid var(--blue); color: var(--blue);
  border-radius: 8px; padding: .4rem .9rem;
  font-family: 'Lato', sans-serif; font-size: .78rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: .04em; cursor: pointer;
  transition: all var(--transition);
}
.track-btn:hover { background: var(--blue); color: white; }
.order-total { font-size: .875rem; font-weight: 700; color: var(--ink); }
</style>
