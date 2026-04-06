<template>
  <div>
    <!-- Hero -->
    <div class="hero">
      <h1>Scandinavian <em>craft</em><br>delivered to your door</h1>
      <p>Curated goods from Copenhagen, Stockholm &amp; Oslo； Helsinki</p>
      <div class="hero-btns">
        <button class="btn-hero primary" @click="scrollToGrid">Shop Now</button>
        <RouterLink to="/chat" class="btn-hero outline">Talk to Us</RouterLink>
      </div>
    </div>

    <!-- Category Pills -->
    <div class="cat-bar">
      <div class="cat-pills">
        <button
          v-for="cat in CATEGORIES"
          :key="cat.value"
          :class="['cat-pill', { active: activeCat === cat.value }]"
          @click="activeCat = cat.value"
        >{{ cat.label }}</button>
      </div>
    </div>

    <!-- Grid -->
    <div class="shop-layout" id="grid-anchor">
      <div class="grid-header">
        <div class="grid-count">{{ filtered.length }} product{{ filtered.length !== 1 ? 's' : '' }}</div>
        <select class="sort-sel" v-model="sortKey">
          <option value="default">Sort: Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>

      <div v-if="filtered.length" class="product-grid">
        <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
      </div>
      <div v-else class="empty-state">
        <div class="big">🔍</div>
        <p>No products found.<br>Try a different search or category.</p>
        <button class="btn-primary" @click="activeCat = 'all'">Clear filters</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import { PRODUCTS, CATEGORIES } from '../data/products.js'

const props = defineProps({ searchQuery: { type: String, default: '' } })

const route     = useRoute()
const activeCat = ref('all')
const sortKey   = ref('default')

watch(() => route.query.cat, val => { activeCat.value = val || 'all' }, { immediate: true })

const filtered = computed(() => {
  let list = [...PRODUCTS]
  if (activeCat.value !== 'all') list = list.filter(p => p.cat === activeCat.value)
  if (props.searchQuery) {
    const q = props.searchQuery.toLowerCase()
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.tags.join(' ').includes(q)
    )
  }
  if (sortKey.value === 'low')  list.sort((a, b) => a.price - b.price)
  if (sortKey.value === 'high') list.sort((a, b) => b.price - a.price)
  if (sortKey.value === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
  return list
})

const scrollToGrid = () => {
  document.getElementById('grid-anchor')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
/* Hero */
.hero {
  background: linear-gradient(135deg, #1A3A5C 0%, #2C5F8A 60%, #3A7AB5 100%);
  padding: 4rem 1.5rem; text-align: center; position: relative; overflow: hidden;
}
.hero::before {
  content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 6px;
  background: repeating-linear-gradient(
    90deg,
    var(--red) 0, var(--red) 16%,
    var(--mustard) 16%, var(--mustard) 32%,
    var(--sage) 32%, var(--sage) 48%,
    var(--blue) 48%, var(--blue) 64%,
    white 64%, white 80%,
    var(--terracotta) 80%, var(--terracotta) 100%
  );
}
.hero h1 { font-size: clamp(2.2rem, 5vw, 3.5rem); color: white; margin-bottom: .75rem; }
.hero h1 em { font-style: italic; color: #F5C842; }
.hero p  { color: rgba(255,255,255,.75); font-size: 1.05rem; margin-bottom: 2rem; font-weight: 300; }
.hero-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
.btn-hero {
  padding: .8rem 2rem; border-radius: 8px; font-family: 'Lato', sans-serif;
  font-weight: 700; font-size: .9rem; letter-spacing: .04em;
  text-transform: uppercase; border: none; cursor: pointer;
  transition: all var(--transition); text-decoration: none; display: inline-block;
}
.btn-hero.primary { background: var(--mustard); color: var(--ink); }
.btn-hero.primary:hover { background: #c8960f; }
.btn-hero.outline { background: transparent; color: white; border: 2px solid rgba(255,255,255,.5); }
.btn-hero.outline:hover { border-color: white; background: rgba(255,255,255,.1); }

/* Category bar */
.cat-bar   { padding: 1.5rem 1.5rem .75rem; max-width: 1280px; margin: 0 auto; }
.cat-pills { display: flex; gap: .6rem; flex-wrap: wrap; }
.cat-pill  {
  padding: .45rem 1.1rem; border-radius: 100px; border: 1.5px solid var(--border);
  font-size: .8rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase;
  background: white; color: var(--muted); cursor: pointer; transition: all var(--transition);
}
.cat-pill:hover { border-color: var(--blue); color: var(--blue); }
.cat-pill.active { background: var(--blue); border-color: var(--blue); color: white; }

/* Grid */
.shop-layout { max-width: 1280px; margin: 0 auto; padding: 1rem 1.5rem 3rem; }
.grid-header {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 1rem; flex-wrap: wrap; gap: .5rem;
}
.grid-count { font-size: .85rem; color: var(--muted); }
.sort-sel   {
  border: 1.5px solid var(--border); border-radius: 8px; padding: .4rem .8rem;
  font-size: .82rem; background: white; color: var(--text); outline: none; cursor: pointer;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1.25rem;
}

@media (max-width: 640px) {
  .product-grid { grid-template-columns: repeat(2, 1fr); gap: .75rem; }
}
</style>
