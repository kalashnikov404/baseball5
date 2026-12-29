<script setup lang="ts">
import '@fontsource-variable/anybody/standard.css'
import '@fontsource-variable/caveat/index.css'
import '@/styles/tarjeta.css'
import { computed, ref } from 'vue'
import HojaAnotacion from '@/components/HojaAnotacion.vue'
import { sinMovimiento, useEscena } from '@/composables/useEscena'
import { entrenamientos, juegos, permisos, roles } from '@/data/demo'
import { vCristal } from '@/engine/cristal'

// Cristal que separa el papel del marcador
const corte = ref(100), control = ref(100)
let usado = false
function mover(e: Event) { usado = true; control.value = Number((e.target as HTMLInputElement).value) }
useEscena(() => {
  const t0 = performance.now()
  let vel = 0
  return (t) => {
    const meta = usado ? control.value : sinMovimiento.matches || t - t0 > 900 ? 63 : 100
    if (sinMovimiento.matches) corte.value = meta
    else { vel = (vel + (meta - corte.value) * (usado ? 0.2 : 0.012)) * (usado ? 0.55 : 0.86); corte.value = Math.max(0, Math.min(100, corte.value + vel)) }
    if (!usado) control.value = Math.round(corte.value)
  }
})

const dia = ref(9)
const evento = computed(() => {
  const j = juegos.find((x) => x.dia === dia.value)
  return j ? { titulo: j.titulo, detalle: `${j.semana} ${j.dia}, ${j.hora}, ${j.sede}`, accion: 'Abrir juego' } : { titulo: 'Entrenamiento', detalle: `Miércoles ${dia.value}, 19:00, Parque Norte`, accion: 'Ver detalle' }
})
const dias = Array.from({ length: 31 }, (_, i) => {
  const n = i + 1, j = juegos.find((x) => x.dia === n)
  return { n, clase: j ? 'gm' : entrenamientos.includes(n) ? 'tr' : '', etiqueta: `${n} de enero, ${j ? j.titulo : 'entrenamiento'}` }
})
const rol = ref(0)
</script>

<template>
  <main class="c3" :style="{ '--v': corte }" style="overflow: hidden; background: #BFE4FF">
    <svg width="0" height="0" aria-hidden="true" style="position: absolute"><filter id="gota-roles"><feGaussianBlur in="SourceGraphic" stdDeviation="8" result="b" /><feColorMatrix in="b" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9" /></filter></svg>
    <section class="sec" style="position: relative; padding: 28px 64px 84px">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%"><circle cx="1230" cy="150" r="330" fill="#FFC530"/><path d="M930 150a300 300 0 0 0 190 280M1530 150a300 300 0 0 1-190 280" fill="none" stroke="#FF5C7A" stroke-width="9" stroke-dasharray="3 26" stroke-linecap="round"/><path d="M-160 900L330 410 820 900 330 1390Z" fill="#8FD0FF"/></svg>
      <header style="position: relative; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px">
        <div class="w" style="display: flex; align-items: center; gap: 12px; font-size: 24px"><svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="19" fill="#0B3B36"/><g fill="#FFC530"><circle cx="19" cy="8.500" r="3.300"/><circle cx="29.500" cy="19" r="3.300"/><circle cx="19" cy="29.500" r="3.300"/><circle cx="8.500" cy="19" r="3.300"/><circle cx="19" cy="19" r="3.300"/></g></svg>Quinta</div>
        <nav class="gl" aria-label="Secciones" style="display: flex; flex-wrap: wrap; border-radius: 30px; padding: 6px; font-size: 16px; font-weight: 600">
          <button v-for="(s, i) in ['Anotación', 'Calendario', 'Equipo', 'Sedes']" :key="s" type="button" :aria-current="i ? undefined : 'page'" :style="i ? 'background: none' : 'background: #0B3B36; color: #fff'" style="height: 46px; padding: 0 18px; border-radius: 23px">{{ s }}</button>
        </nav>
      </header>
      <h1 class="w h1" style="position: relative; margin: 44px 0 10px; font-size: 84px; line-height: 0.94; max-width: 960px; text-wrap: balance">La tarjeta de papel cobra vida</h1>
      <p style="position: relative; margin: 0 0 34px; font-size: 20px; line-height: 1.45; max-width: 520px">Halcones contra Rayo, primer set. Arrastra el cristal sobre la tarjeta.</p>
      <div style="position: relative; max-width: 1312px; margin: 0 auto">
        <div style="position: relative; border-radius: 40px; overflow: hidden; box-shadow: 0 44px 70px -34px rgba(11,59,54,.75)">
          <HojaAnotacion style="background: #0B3B36; color: #fff" />
          <HojaAnotacion papel aria-hidden="true" style="position: absolute; inset: 0; background: #FFF3C9; color: #3A3320; clip-path: inset(0 calc(100% - var(--v)*1%) 0 0)" />
        </div>
        <div v-cristal="{ lente: true, fuerza: 88, desenfoque: 0 }" class="lens" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#0B3B36" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l-6 7 6 7M17 6l6 7-6 7" /></svg></div>
        <input class="cmp" type="range" min="0" max="100" :value="control" aria-label="Comparar tarjeta de papel y marcador digital" @input="mover">
      </div>
      <div style="position: relative; display: flex; flex-wrap: wrap; gap: 14px 34px; margin-top: 34px; font-size: 17px; font-weight: 600"><span style="display: flex; align-items: center; gap: 10px"><b class="tk run" style="width: 34px; height: 34px; font-size: 16px; box-shadow: none">H</b>Hit y carrera</span><span style="display: flex; align-items: center; gap: 10px"><b class="tk h" style="width: 34px; height: 34px; font-size: 16px">H</b>Hit</span><span style="display: flex; align-items: center; gap: 10px"><b class="tk s" style="width: 34px; height: 34px; font-size: 16px">S</b>A salvo por error o elección</span><span style="display: flex; align-items: center; gap: 10px"><b class="tk" style="width: 34px; height: 34px; font-size: 16px; background: #0B3B36; color: #fff">X</b>Eliminado</span></div>
    </section>
    <div style="display: flex; flex-wrap: wrap">
      <section class="sec" style="flex: 1 1 520px; min-width: 0; background: #FFC530; padding: 64px 64px 84px">
        <h2 class="w" style="margin: 0 0 26px; font-size: 48px; line-height: 1">Enero 2027</h2>
        <div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; text-align: center; font-size: 18px">
          <b v-for="(d, i) in 'LMMJVSD'" :key="i">{{ d }}</b><span style="grid-column: span 4" />
          <template v-for="d in dias" :key="d.n">
            <button v-if="d.clase" type="button" class="day" :class="[d.clase, { sel: dia === d.n }]" :aria-label="d.etiqueta" :aria-pressed="dia === d.n" @click="dia = d.n">{{ d.n }}</button>
            <span v-else class="day">{{ d.n }}</span>
          </template>
        </div>
        <div class="gl" aria-live="polite" style="margin-top: 26px; border-radius: 28px; padding: 20px 26px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; font-size: 18px; line-height: 1.4">
          <span><b style="font-size: 22px">{{ evento.titulo }}</b><br>{{ evento.detalle }}</span><button type="button" style="height: 50px; padding: 0 22px; border-radius: 25px; background: #0B3B36; color: #fff; font-weight: 600; font-size: 16px">{{ evento.accion }}</button>
        </div>
      </section>
      <section class="sec" style="flex: 1 1 520px; min-width: 0; background: #0B3B36; color: #fff; padding: 64px 64px 84px">
        <h2 class="w" style="margin: 0 0 26px; font-size: 48px; line-height: 1">Qué puede hacer cada quien</h2>
        <div style="overflow-x: auto; border-radius: 29px">
          <div style="position: relative; min-width: 560px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); height: 58px; border-radius: 29px; background: rgba(255,255,255,.12); box-shadow: inset 0 2px 8px rgba(0,0,0,.35)">
            <div aria-hidden="true" style="position: absolute; inset: 0; filter: url(#gota-roles)"><i v-for="n in 2" :key="n" class="blob" :class="`b${n}`" :style="{ left: `calc(${rol * 25}% + 4px)` }" /></div>
            <button v-for="(r, i) in roles" :key="r.nombre" type="button" class="rl" :class="{ on: rol === i }" :aria-pressed="rol === i" @click="rol = i">{{ r.nombre }}</button>
          </div>
        </div>
        <ul style="list-style: none; margin: 22px 0 0; padding: 0">
          <li v-for="(p, i) in permisos" :key="p" style="display: flex; justify-content: space-between; align-items: center; gap: 14px; min-height: 54px; font-size: 18px; border-top: 1px solid rgba(255,255,255,.22)"><span>{{ p }}</span><span class="sw" :class="{ off: !roles[rol]!.puede[i] }" role="img" :aria-label="roles[rol]!.puede[i] ? 'permitido' : 'sin permiso'"><i /></span></li>
        </ul>
        <p style="margin: 24px 0 0; font-size: 14px; color: #CBE4DF">Equipos, jugadores y resultados de ejemplo.</p>
      </section>
    </div>
  </main>
</template>
