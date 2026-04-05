<template>
  <div>
    <!-- ── Header ── -->
    <header class="site-header">
      <div class="header-inner">
        <RouterLink to="/" class="logo">Ny<span>havn</span></RouterLink>

        <div class="search-wrap">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search products…"
            @keydown.enter="doSearch"
          />
          <svg width="16" height="16" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </div>

        <div class="header-actions">
          <RouterLink to="/wishlist" class="hbtn">
            ♡ <span class="label">Wishlist</span>
            <span class="badge mustard">{{ wishStore.count }}</span>
          </RouterLink>
          <RouterLink to="/orders" class="hbtn">
            📦 <span class="label">Orders</span>
          </RouterLink>
          <RouterLink to="/chat" class="hbtn">
            💬 <span class="label">Support</span>
          </RouterLink>
          <RouterLink to="/cart" class="hbtn accent">
            🛒 <span class="label">Cart</span>
            <span class="badge red">{{ cartStore.count }}</span>
          </RouterLink>
        </div>
      </div>
    </header>

    <!-- ── Nav Strip ── -->
    <nav class="nav-strip">
      <div class="nav-inner">
        <RouterLink
          v-for="cat in CATEGORIES"
          :key="cat.value"
          :to="cat.value === 'all' ? '/' : `/?cat=${cat.value}`"
          class="nav-link"
          :class="{ active: activeCat === cat.value }"
          @click="activeCat = cat.value"
        >{{ cat.label }}</RouterLink>
      </div>
    </nav>

    <!-- ── Page ── -->
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :search-query="searchQuery" />
      </Transition>
    </RouterView>

    <!-- ── Toast ── -->
    <Transition name="toast">
      <div v-if="toastStore.visible" class="toast">{{ toastStore.message }}</div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore }     from './stores/cart.js'
import { useWishlistStore } from './stores/wishlist.js'
import { useToastStore }    from './stores/toast.js'
import { CATEGORIES }       from './data/products.js'

const cartStore    = useCartStore()
const wishStore    = useWishlistStore()
const toastStore   = useToastStore()
const route        = useRoute()
const searchQuery  = ref('')
const activeCat    = ref('all')

watch(() => route.query.cat, (val) => { activeCat.value = val || 'all' }, { immediate: true })

const doSearch = () => { /* ShopPage reacts to prop */ }
</script>

<style scoped>
/* ── Header ── */
.site-header {
  background: var(--blue);
  position: sticky; top: 0; z-index: 200;
  box-shadow: 0 2px 12px rgba(0,0,0,.18);
}
.header-inner {
  max-width: 1280px; margin: 0 auto;
  display: flex; align-items: center; gap: 1rem;
  padding: 0 1.5rem; height: 64px;
}
.logo {
  font-family: 'Playfair Display', serif;
  font-size: 1.6rem; font-weight: 700; letter-spacing: -.02em;
  color: white; flex-shrink: 0;
}
.logo span { color: #F5C842; }
.logo:hover { opacity: .85; }

.search-wrap { flex: 1; max-width: 480px; position: relative; }
.search-wrap input {
  width: 100%;
  background: rgba(255,255,255,.15);
  border: 1.5px solid rgba(255,255,255,.3);
  border-radius: 8px; padding: .55rem 2.5rem .55rem 1rem;
  color: white; font-size: .9rem; outline: none;
  transition: all var(--transition);
}
.search-wrap input::placeholder { color: rgba(255,255,255,.6); }
.search-wrap input:focus { background: rgba(255,255,255,.22); border-color: rgba(255,255,255,.6); }
.search-wrap svg { position: absolute; right: .75rem; top: 50%; transform: translateY(-50%); opacity: .7; pointer-events: none; }

.header-actions { margin-left: auto; display: flex; gap: .5rem; align-items: center; }

.hbtn {
  background: rgba(255,255,255,.12);
  border: 1.5px solid rgba(255,255,255,.25);
  color: white; padding: .45rem .9rem; border-radius: 8px;
  font-size: .82rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase;
  display: flex; align-items: center; gap: .4rem;
  transition: background var(--transition); white-space: nowrap; text-decoration: none;
}
.hbtn:hover { background: rgba(255,255,255,.22); }
.hbtn.accent { background: var(--mustard); border-color: var(--mustard); color: var(--ink); }
.hbtn.accent:hover { background: #c8960f; }

.badge {
  border-radius: 50%; width: 18px; height: 18px;
  font-size: .65rem; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center; margin-left: 2px;
}
.badge.red    { background: var(--red);     color: white; }
.badge.mustard{ background: var(--mustard); color: var(--ink); }

/* ── Nav Strip ── */
.nav-strip { background: var(--terracotta); overflow-x: auto; scrollbar-width: none; }
.nav-strip::-webkit-scrollbar { display: none; }
.nav-inner { max-width: 1280px; margin: 0 auto; display: flex; padding: 0 1.5rem; }
.nav-link {
  color: rgba(255,255,255,.85); font-size: .82rem; font-weight: 700;
  letter-spacing: .06em; text-transform: uppercase;
  padding: .65rem 1.1rem; white-space: nowrap;
  border-bottom: 3px solid transparent;
  transition: all var(--transition); text-decoration: none;
}
.nav-link:hover, .nav-link.active { color: white; border-bottom-color: #F5C842; }

/* ── Toast ── */
.toast {
  position: fixed; bottom: 2rem; left: 50%;
  transform: translateX(-50%);
  background: var(--ink); color: white;
  padding: .65rem 1.5rem; border-radius: 100px;
  font-size: .875rem; z-index: 500; white-space: nowrap;
  pointer-events: none;
}
.toast-enter-active, .toast-leave-active { transition: opacity .3s, transform .3s; }
.toast-enter-from { opacity: 0; transform: translateX(-50%) translateY(12px); }
.toast-leave-to   { opacity: 0; transform: translateX(-50%) translateY(12px); }

@media (max-width: 640px) {
  .logo { font-size: 1.3rem; }
  .hbtn .label { display: none; }
}
</style>
