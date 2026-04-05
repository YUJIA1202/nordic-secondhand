<template>
  <Transition name="modal">
    <div v-if="order" class="modal-overlay" @click.self="$emit('close')">
      <Transition name="modal-box" appear>
        <div v-if="order" class="track-box">
          <div class="track-head">
            <h3>Order Tracking</h3>
            <button class="track-close" @click="$emit('close')">✕</button>
          </div>
          <div class="track-body">
            <div class="track-meta">
              Order <strong>#{{ order.id }}</strong> ·
              Status: <strong class="status-text">{{ capitalize(order.status) }}</strong>
            </div>
            <div class="track-steps">
              <div v-for="step in order.tracking" :key="step.title" class="step-item">
                <div :class="['step-dot', { done: step.done, current: step.current }]"></div>
                <div :class="['step-title', { pending: !step.done && !step.current }]">{{ step.title }}</div>
                <div class="step-time">{{ step.time }}</div>
                <div class="step-loc">{{ step.loc }}</div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup>
defineProps({ order: { type: Object, default: null } })
defineEmits(['close'])
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1)
</script>

<style scoped>
.track-box { background: var(--cream); border-radius: 16px; width: 100%; max-width: 500px; overflow: hidden; }
.track-head {
  background: var(--blue); color: white;
  padding: 1.25rem 1.5rem; display: flex; justify-content: space-between; align-items: center;
}
.track-head h3 { font-size: 1.15rem; }
.track-close {
  background: rgba(255,255,255,.2); border: none; color: white;
  width: 30px; height: 30px; border-radius: 50%; font-size: 1rem;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
}
.track-body    { padding: 1.5rem; }
.track-meta    { font-size: .85rem; color: var(--muted); margin-bottom: 1.25rem; }
.track-meta strong { color: var(--ink); }
.status-text   { color: var(--blue) !important; }

.track-steps   { position: relative; padding-left: 2rem; }
.track-steps::before {
  content: ''; position: absolute;
  left: .65rem; top: .5rem; bottom: .5rem;
  width: 2px; background: var(--border);
}
.step-item     { position: relative; padding-bottom: 1.5rem; }
.step-item:last-child { padding-bottom: 0; }
.step-dot {
  position: absolute; left: -1.65rem; top: .2rem;
  width: 14px; height: 14px; border-radius: 50%;
  border: 2px solid var(--border); background: white;
}
.step-dot.done    { border-color: var(--sage);  background: var(--sage); }
.step-dot.current { border-color: var(--blue);  background: var(--blue); box-shadow: 0 0 0 3px var(--blue-light); }
.step-title        { font-size: .875rem; font-weight: 700; color: var(--ink); margin-bottom: .15rem; }
.step-title.pending{ color: var(--muted); }
.step-time         { font-size: .75rem; color: var(--muted); }
.step-loc          { font-size: .78rem; color: var(--muted); margin-top: .1rem; }
</style>
