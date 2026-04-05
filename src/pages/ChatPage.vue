<template>
  <div class="chat-wrap">
    <h1 class="page-title">Customer Support</h1>

    <div class="chat-container">
      <!-- Header -->
      <div class="chat-header">
        <div class="chat-avatar">M</div>
        <div>
          <div class="agent-name">Maja — Nyhavn Support</div>
          <div class="agent-status">
            <span class="online-dot"></span> Online now · Usually replies in minutes
          </div>
        </div>
      </div>

      <!-- Messages -->
      <div class="chat-messages" ref="messagesEl">
        <div
          v-for="(msg, i) in messages"
          :key="i"
          :class="['msg', msg.type]"
        >
          <div class="msg-bubble" v-html="msg.text"></div>
          <div class="msg-time">{{ msg.time }}</div>
        </div>

        <!-- Typing indicator -->
        <div v-if="typing" class="msg bot">
          <div class="msg-bubble typing">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>

      <!-- Quick replies -->
      <div class="chat-quick">
        <button
          v-for="q in quickReplies"
          :key="q"
          class="qbtn"
          @click="sendMessage(q)"
        >{{ q }}</button>
      </div>

      <!-- Input -->
      <div class="chat-input-row">
        <input
          v-model="inputText"
          type="text"
          placeholder="Type a message…"
          @keydown.enter="sendMessage()"
        />
        <button class="chat-send" @click="sendMessage()">
          <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4z"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted } from 'vue'
import { useOrdersStore } from '../stores/orders.js'

const ordersStore = useOrdersStore()
const messagesEl  = ref(null)
const inputText   = ref('')
const typing      = ref(false)
const messages    = ref([])

const quickReplies = [
  'Where is my order?',
  'How do I return an item?',
  'What payment methods do you accept?',
  'How long does shipping take?',
  'How do I track my order?',
]

const BOT_ANSWERS = {
  'where is my order': () => {
    const o = ordersStore.list[0]
    return o
      ? `Your most recent order <strong>#${o.id}</strong> is currently <strong>${o.status}</strong>. Head to the Orders page to view full tracking details!`
      : "I don't see any recent orders on your account yet. Have you placed an order with us? 😊"
  },
  'return': () => 'We offer a hassle-free <strong>30-day return policy</strong>. Contact us within 30 days of delivery and we\'ll arrange a free return label. Refunds are processed within 3–5 business days.',
  'payment': () => 'We accept all major credit and debit cards (Visa, Mastercard, Amex), as well as MobilePay and bank transfer. All transactions are secured with 256-bit encryption. 🔒',
  'shipping': () => 'Standard shipping within Denmark: <strong>2–3 business days</strong>. Nordic countries: 3–5 days. Europe: 5–8 days. Express overnight available within Denmark for €45.',
  'track': () => ordersStore.list.length
    ? 'Go to the <strong>Orders</strong> page and click "Track Shipment" on any order for a full step-by-step shipping timeline!'
    : "You don't have any orders yet — place one and you'll be able to track it in real time!",
  'cancel': () => 'Orders can be cancelled within <strong>1 hour</strong> of being placed. After that, please wait for delivery and use our return process.',
  'hello': () => 'Hej! 👋 How can I help you today?',
  'hi': () => 'Hi there! 👋 Great to hear from you — how can I help?',
}

const FALLBACKS = [
  'Thanks for your message! I\'ve noted your query and will pass it to our team. Typical response time is under 2 hours.',
  'That\'s a great question — let me check on that for you. Is there anything else I can help with in the meantime?',
  'Thanks for reaching out! Our support team will follow up shortly. 😊',
]

const now = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

const addMessage = async (type, text) => {
  messages.value.push({ type, text, time: now() })
  await nextTick()
  if (messagesEl.value) messagesEl.value.scrollTop = messagesEl.value.scrollHeight
}

const getBotReply = (text) => {
  const lower = text.toLowerCase()
  for (const [key, fn] of Object.entries(BOT_ANSWERS)) {
    if (lower.includes(key)) return fn()
  }
  return FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)]
}

const sendMessage = async (preset = null) => {
  const text = (preset || inputText.value).trim()
  if (!text) return
  inputText.value = ''
  await addMessage('user', text)
  typing.value = true
  await nextTick()
  if (messagesEl.value) messagesEl.value.scrollTop = messagesEl.value.scrollHeight
  setTimeout(async () => {
    typing.value = false
    await addMessage('bot', getBotReply(text))
  }, 700 + Math.random() * 600)
}

onMounted(async () => {
  await addMessage('bot', "Hej! 👋 Welcome to Nyhavn Support. I'm Maja — how can I help you today?")
  setTimeout(() => addMessage('bot', 'Ask me about your orders, shipping, returns, or anything else!'), 900)
})
</script>

<style scoped>
.chat-wrap   { max-width: 820px; margin: 0 auto; padding: 2rem 1.5rem; }
.page-title  { font-size: 1.9rem; color: var(--ink); margin-bottom: 1.25rem; }

.chat-container {
  background: white; border-radius: 16px; border: 1.5px solid var(--border);
  overflow: hidden; display: flex; flex-direction: column;
  height: 70vh; min-height: 420px;
}

.chat-header {
  background: var(--terracotta); color: white;
  padding: 1rem 1.25rem; display: flex; align-items: center; gap: .75rem;
}
.chat-avatar {
  width: 38px; height: 38px; border-radius: 50%;
  background: rgba(255,255,255,.3);
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem; font-weight: 700; flex-shrink: 0;
}
.agent-name   { font-weight: 700; font-size: .9rem; }
.agent-status { font-size: .72rem; opacity: .85; display: flex; align-items: center; gap: .3rem; }
.online-dot   { width: 7px; height: 7px; border-radius: 50%; background: #4ade80; }

.chat-messages {
  flex: 1; overflow-y: auto; padding: 1.25rem;
  display: flex; flex-direction: column; gap: .85rem;
  background: var(--cream);
}
.msg        { max-width: 75%; display: flex; flex-direction: column; gap: .2rem; }
.msg.bot    { align-self: flex-start; }
.msg.user   { align-self: flex-end; }
.msg-bubble {
  padding: .7rem 1rem; border-radius: 12px;
  font-size: .875rem; line-height: 1.5;
}
.msg.bot  .msg-bubble { background: white; border: 1px solid var(--border); border-bottom-left-radius: 4px; }
.msg.user .msg-bubble { background: var(--blue); color: white; border-bottom-right-radius: 4px; }
.msg-time { font-size: .68rem; color: var(--muted); padding: 0 .25rem; }
.msg.user .msg-time { text-align: right; }

/* Typing dots */
.typing { display: flex; gap: 5px; align-items: center; padding: .75rem 1rem; }
.typing span {
  width: 7px; height: 7px; border-radius: 50%; background: var(--muted);
  animation: bounce .9s infinite;
}
.typing span:nth-child(2) { animation-delay: .15s; }
.typing span:nth-child(3) { animation-delay: .3s; }
@keyframes bounce {
  0%, 60%, 100% { transform: translateY(0); }
  30%            { transform: translateY(-6px); }
}

.chat-quick {
  display: flex; gap: .5rem; flex-wrap: wrap;
  padding: .75rem 1.25rem;
  background: var(--cream); border-top: 1px solid var(--border);
}
.qbtn {
  background: white; border: 1.5px solid var(--border); border-radius: 100px;
  padding: .35rem .85rem; font-size: .75rem; font-weight: 700; color: var(--blue);
  cursor: pointer; transition: all var(--transition); white-space: nowrap;
  font-family: 'Lato', sans-serif;
}
.qbtn:hover { background: var(--blue); border-color: var(--blue); color: white; }

.chat-input-row {
  display: flex; gap: .5rem; padding: 1rem 1.25rem;
  border-top: 1.5px solid var(--border); background: white;
}
.chat-input-row input {
  flex: 1; border: 1.5px solid var(--border); border-radius: 10px;
  padding: .6rem 1rem; font-size: .875rem; outline: none;
  transition: border-color var(--transition); font-family: 'Lato', sans-serif;
}
.chat-input-row input:focus { border-color: var(--blue); }
.chat-send {
  background: var(--blue); color: white; border: none;
  border-radius: 10px; padding: .6rem 1.1rem; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background var(--transition);
}
.chat-send:hover { background: #1e4a70; }
</style>
