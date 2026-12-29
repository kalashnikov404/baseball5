import { createRouter, createWebHashHistory } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta { title?: string; bg?: string }
}

// Historial con hash: funciona en cualquier hosting estático y dentro de Capacitor
export const router = createRouter({
  history: createWebHashHistory(),
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    { path: '/', component: () => import('@/views/InicioView.vue'), meta: { title: 'Conceptos', bg: '#ECEEF6' } },
    { path: '/cancha', component: () => import('@/views/CanchaWeb.vue'), meta: { title: 'Cancha viva', bg: '#2440E8' } },
    { path: '/cancha/movil', component: () => import('@/views/CanchaMovil.vue'), meta: { title: 'Cancha viva, móvil', bg: '#DCD5FF' } },
    { path: '/esfera', component: () => import('@/views/EsferaWeb.vue'), meta: { title: 'Esfera', bg: '#2A0D33' } },
    { path: '/esfera/movil', component: () => import('@/views/EsferaMovil.vue'), meta: { title: 'Esfera, móvil', bg: '#DDD3E6' } },
    { path: '/tarjeta', component: () => import('@/views/TarjetaWeb.vue'), meta: { title: 'Tarjeta viva', bg: '#BFE4FF' } },
    { path: '/tarjeta/movil', component: () => import('@/views/TarjetaMovil.vue'), meta: { title: 'Tarjeta viva, móvil', bg: '#FFC530' } },
    { path: '/:resto(.*)*', redirect: '/' },
  ],
})

router.afterEach((to) => {
  document.title = `${to.meta.title} | Quinta`
  document.body.style.background = to.meta.bg ?? ''
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', to.meta.bg ?? '#2440E8')
})
