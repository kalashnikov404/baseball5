<script setup lang="ts">
import '@fontsource-variable/geologica/index.css'
import '@fontsource/gloock/400.css'
import '@fontsource-variable/anybody/standard.css'
import cancha from '@/assets/cancha.webp'
import esfera from '@/assets/esfera.webp'
import tarjeta from '@/assets/tarjeta.webp'

const conceptos = [
  { ruta: '/cancha', nombre: 'Cancha viva', texto: 'Alinea a tus cinco sobre una cancha 3D que gira con el dedo.', img: cancha, fondo: '#2440E8', tinta: '#fff', boton: '#fff', letra: '#0B1240', fuente: "700 clamp(38px, 3.6vw, 54px)/1 'Geologica Variable', sans-serif" },
  { ruta: '/esfera', nombre: 'Esfera', texto: 'Abre la pelota de metal y encuentra el marcador adentro.', img: esfera, fondo: '#2A0D33', tinta: '#FFE3B8', boton: '#FFB13D', letra: '#2A0D33', fuente: '400 clamp(44px, 4.2vw, 62px)/1 Gloock, serif' },
  { ruta: '/tarjeta', nombre: 'Tarjeta viva', texto: 'Pasa el cristal sobre el papel y vuélvelo marcador digital.', img: tarjeta, fondo: '#FFC530', tinta: '#0B3B36', boton: '#0B3B36', letra: '#fff', fuente: "800 clamp(32px, 3vw, 44px)/1 'Anybody Variable', sans-serif" },
]
</script>

<template>
  <main class="inicio">
    <h1>Quinta, tres conceptos para el gestor de Baseball5</h1>
    <div class="paneles">
      <article v-for="c in conceptos" :key="c.ruta" class="panel" :style="{ background: c.fondo, color: c.tinta }">
        <RouterLink :to="c.ruta" tabindex="-1" aria-hidden="true" class="vista"><img :src="c.img" alt="" width="1100" height="700"></RouterLink>
        <h2 :style="{ font: c.fuente, fontStretch: c.ruta === '/tarjeta' ? '150%' : undefined }">{{ c.nombre }}</h2>
        <p>{{ c.texto }}</p>
        <div class="acciones">
          <RouterLink :to="c.ruta" :style="{ background: c.boton, color: c.letra }">Ver en web</RouterLink>
          <RouterLink :to="`${c.ruta}/movil`" :style="{ color: c.tinta, boxShadow: 'inset 0 0 0 2px currentColor' }">Ver en móvil</RouterLink>
        </div>
      </article>
    </div>
    <p class="nota">Prototipo visual con equipos, jugadores y resultados de ejemplo.</p>
  </main>
</template>

<style scoped>
.inicio { min-height: 100dvh; padding: 24px; display: flex; flex-direction: column; gap: 20px; font-family: 'Geologica Variable', system-ui, sans-serif; color: #0B1240; }
h1 { margin: 6px 8px; font-size: 20px; font-weight: 600; letter-spacing: -.02em; }
.paneles { flex: 1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.panel { display: flex; flex-direction: column; border-radius: 44px; padding: 0 32px 34px; overflow: hidden; }
.vista { flex: 1; min-height: 250px; margin: 0 -32px 30px; overflow: hidden; }
.vista img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; display: block; transition: transform .9s cubic-bezier(.2, .9, .3, 1); }
.panel:hover .vista img { transform: scale(1.05); }
h2 { margin: 0; letter-spacing: -.045em; }
.panel p { margin: 14px 0 26px; font-size: 18px; line-height: 1.45; max-width: 30ch; }
.acciones { display: flex; flex-wrap: wrap; gap: 10px; }
.acciones a { padding: 16px 24px; border-radius: 28px; font-size: 16px; font-weight: 600; text-decoration: none; }
.acciones a:focus-visible { outline: 3px solid currentColor; outline-offset: 3px; }
.nota { margin: 0 8px; font-size: 14px; }
@media (max-width: 900px) { .inicio { padding: 14px; } .paneles { grid-template-columns: 1fr; } .panel { border-radius: 36px; padding: 0 24px 28px; } .vista { margin: 0 -24px 24px; height: 250px; flex: none; } }
@media (prefers-reduced-motion: reduce) { .vista img { transition: none; } }
</style>
