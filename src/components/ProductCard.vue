<template>
  <div class="pcard" @click="$router.push(`/product/${product.id}`)">
    <div class="pcard-img">
      <img v-if="product.image" :src="product.image" :alt="product.name" class="pcard-photo" />
      <span v-else class="pcard-emoji">{{ product.emoji }}</span>
      <span v-if="product.badge" :class="['pcard-badge', 'badge-' + product.badge]">
        {{ product.badge }}
      </span>
      <button
        :class="['pcard-fav', { on: wishStore.has(product.id) }]"
        @click.stop="onWish"
      >{{ wishStore.has(product.id) ? '♥' : '♡' }}</button>
    </div>
    <div class="pcard-body">
      <div class="pcard-name">{{ product.name }}</div>
      <div class="pcard-sub">{{ product.brand }}</div>
      <div class="pcard-bottom">
        <div>
          <span class="pcard-price">€{{ product.price }}</span>
          <span v-if="product.oldPrice" class="pcard-old">€{{ product.oldPrice }}</span>
        </div>
        <button class="btn-atc" @click.stop="onAdd">Add</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore }     from '../stores/cart.js'
import { useWishlistStore } from '../stores/wishlist.js'
import { useToastStore }    from '../stores/toast.js'

const props = defineProps({ product: { type: Object, required: true } })

const cartStore  = useCartStore()
const wishStore  = useWishlistStore()
const toastStore = useToastStore()

const onAdd  = () => { cartStore.add(props.product.id); toastStore.show(`${props.product.name} added to cart 🛒`) }
const onWish = () => { const added = wishStore.toggle(props.product.id); toastStore.show(added ? 'Added to wishlist ♥' : 'Removed from wishlist') }
</script>

<style scoped>
.pcard {
  background: white; border-radius: var(--radius-lg);
  border: 1.5px solid var(--border); overflow: hidden; cursor: pointer;
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}
.pcard:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); border-color: var(--blue); }

.pcard-img {
  aspect-ratio: 1; display: flex; align-items: center;
  justify-content: center; position: relative;
  background: var(--sand); overflow: hidden;
}
.pcard-photo {
  width: 100%; height: 100%; object-fit: cover;
  transition: transform .35s ease;
}
.pcard:hover .pcard-photo { transform: scale(1.04); }
.pcard-emoji { font-size: 3.5rem; }
.pcard-badge {
  position: absolute; top: .6rem; left: .6rem;
  font-size: .65rem; font-weight: 700; letter-spacing: .06em;
  text-transform: uppercase; padding: .25rem .65rem; border-radius: 4px;
}
.badge-new  { background: var(--sage);    color: white; }
.badge-sale { background: var(--red);     color: white; }
.badge-hot  { background: var(--mustard); color: var(--ink); }

.pcard-fav {
  position: absolute; top: .5rem; right: .5rem;
  background: rgba(255,255,255,.88); border: none; border-radius: 50%;
  width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;
  font-size: .9rem; transition: all var(--transition); color: var(--muted);
}
.pcard-fav:hover, .pcard-fav.on { color: var(--red); }

.pcard-body { padding: .9rem; }
.pcard-name {
  font-size: .9rem; font-weight: 700; color: var(--ink);
  margin-bottom: .25rem; line-height: 1.35;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.pcard-sub  { font-size: .75rem; color: var(--muted); margin-bottom: .6rem; }
.pcard-bottom { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }
.pcard-price  { font-size: 1.05rem; font-weight: 700; color: var(--terracotta); }
.pcard-old    { font-size: .78rem; text-decoration: line-through; color: var(--muted); margin-left: .3rem; }

.btn-atc {
  background: var(--blue); color: white; border: none;
  border-radius: 8px; padding: .45rem .9rem;
  font-size: .78rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .04em; transition: background var(--transition);
}
.btn-atc:hover { background: #1e4a70; }
</style>
