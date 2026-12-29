<script setup lang="ts">
import '@fontsource-variable/geologica/index.css'
import '@/styles/cancha.css'
import { ref } from 'vue'
import CanchaEscena from '@/components/CanchaEscena.vue'
import MarcoMovil from '@/components/MarcoMovil.vue'
import { juegos, sugerencias, titulares } from '@/data/demo'

const confirmado = ref(false), activa = ref(0)
const pestanas = [
  { nombre: "Inicio", icono: `<path d="M13 3l10 10-10 10L3 13z" fill="#fff" opacity=".4"/><path d="M13 8l5 5-5 5-5-5z" fill="#fff"/>` },
  { nombre: "Juegos", icono: `<rect x="3" y="4" width="20" height="19" rx="6" fill="#fff" opacity=".4"/><path d="M3 10a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6z" fill="#fff"/>` },
  { nombre: "Equipo", icono: `<path d="M9 3l4 2 4-2 7 4-3 6-2-1v11H7V12l-2 1-3-6z" fill="#fff" opacity=".85"/>` },
  { nombre: "Perfil", icono: `<circle cx="13" cy="8" r="5.500" fill="#fff"/><path d="M3 24a10 8 0 0 1 20 0z" fill="#fff" opacity=".45"/>` },
]
</script>

<template>
  <MarcoMovil>
    <main class="c1" style="position: relative; height: 100%; min-height: 660px; overflow: hidden; background: #2440E8">
      <CanchaEscena :jugadores="titulares" :posiciones="sugerencias[0]!.posiciones" :propio="9" style="position: absolute; left: 0; right: 0; top: 150px; height: 420px" />
      <div style="position: relative; padding: 58px 24px 0; pointer-events: none"><p style="margin: 0 0 8px; font-size: 18px">Hola, Mateo</p><h1 style="margin: 0; font-size: 48px; line-height: 0.98; letter-spacing: -0.05em; font-weight: 700">Juegas en el mediocampo</h1></div>
      <section class="g" style="position: absolute; left: 14px; right: 14px; bottom: 100px; border-radius: 36px; padding: 22px">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 12px"><div><h2 style="margin: 0 0 6px; font-size: 21px; font-weight: 600">{{ juegos[0]!.titulo }}</h2><p style="margin: 0; font-size: 16px; line-height: 1.45">Sábado 9 de enero<br>{{ juegos[0]!.sede }}</p></div><b style="font-size: 44px; letter-spacing: -0.05em; line-height: 1">{{ juegos[0]!.hora }}</b></div>
        <button type="button" :aria-pressed="confirmado" :style="{ background: confirmado ? '#FF6A45' : 'linear-gradient(#FFF,#E3DEFF)' }" style="width: 100%; height: 58px; margin-top: 18px; border-radius: 29px; color: #0B1240; font-size: 18px; font-weight: 600; box-shadow: inset 0 -5px 9px rgba(120,100,230,.35)" @click="confirmado = !confirmado">{{ confirmado ? 'Asistencia confirmada' : 'Ahí estaré' }}</button>
      </section>
      <nav class="g" aria-label="Secciones" :style="{ '--i': activa }" style="position: absolute; left: 14px; right: 14px; bottom: 20px; height: 68px; border-radius: 34px; padding: 7px; display: flex">
        <span class="gota" aria-hidden="true" />
        <button v-for="(p, i) in pestanas" :key="p.nombre" type="button" class="tab" :aria-label="p.nombre" :aria-current="activa === i ? 'page' : undefined" @click="activa = i"><svg viewBox="0 0 26 26" aria-hidden="true" v-html="p.icono" /></button>
      </nav>
    </main>
  </MarcoMovil>
</template>
