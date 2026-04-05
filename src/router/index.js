import { createRouter, createWebHashHistory } from 'vue-router'
import ShopPage     from '../pages/ShopPage.vue'
import DetailPage   from '../pages/DetailPage.vue'
import CartPage     from '../pages/CartPage.vue'
import WishlistPage from '../pages/WishlistPage.vue'
import OrdersPage   from '../pages/OrdersPage.vue'
import ChatPage     from '../pages/ChatPage.vue'

const routes = [
  { path: '/',           name: 'shop',     component: ShopPage },
  { path: '/product/:id',name: 'detail',   component: DetailPage },
  { path: '/cart',       name: 'cart',     component: CartPage },
  { path: '/wishlist',   name: 'wishlist', component: WishlistPage },
  { path: '/orders',     name: 'orders',   component: OrdersPage },
  { path: '/chat',       name: 'chat',     component: ChatPage },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
