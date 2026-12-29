<script setup lang="ts">
import '@fontsource-variable/anybody/standard.css'
import '@/styles/tarjeta.css'
import { computed } from 'vue'
import MarcoMovil from '@/components/MarcoMovil.vue'
import { useEntrada, type Jugada } from '@/composables/useEntrada'
import { titulares } from '@/data/demo'

const PRIMER_BATE = 3, ANTERIORES = 4 // la entrada abre con Emiliano y Halcones lleva 4 carreras
const { jugadas, estado, puede, registrar, deshacer } = useEntrada(['H', 'S', 'X'])
const alBat = computed(() => titulares[(PRIMER_BATE + estado.value.turnos.length) % 5]!)
const visibles = computed(() => {
  const desde = Math.max(0, estado.value.turnos.length - 5)
  return Array.from({ length: 5 }, (_, i) => ({ id: desde + i, t: estado.value.turnos[desde + i] }))
})
const bases = [{ n: 2, d: 'M60 6l20 20-20 20-20-20z' }, { n: 3, d: 'M26 40l20 20-20 20L6 60z' }, { n: 1, d: 'M94 40l20 20-20 20-20-20z' }]
const teclas: { j: Jugada; signo: string; nombre: string; tinta?: string }[] = [
  { j: 'H', signo: 'H', nombre: 'Hit', tinta: '#B5113A' }, { j: 'S', signo: 'S', nombre: 'A salvo', tinta: '#0A5A94' },
  { j: 'X', signo: 'X', nombre: 'Eliminado' }, { j: 'R', signo: '1', nombre: 'Carrera' },
]
</script>

<template>
  <MarcoMovil>
    <main class="c3" style="position: relative; min-height: 100%; overflow: hidden; background: #BFE4FF; padding: 48px 18px 20px; display: flex; flex-direction: column; gap: 14px">
      <svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%"><circle cx="330" cy="90" r="170" fill="#FFC530"/><path d="M-90 640L130 420 350 640 130 860Z" fill="#8FD0FF"/></svg>
      <h1 aria-live="polite" style="position: relative; margin: 0; font-size: 20px; font-weight: 700">{{ estado.terminada ? 'Fin de la entrada, batea Rayo' : 'Quinta entrada, batea Halcones' }}</h1>
      <div style="position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center">
        <div><div class="w" style="font-size: 96px; line-height: 0.85">{{ ANTERIORES + estado.carreras }}</div><div class="equipo">Halcones</div></div>
        <svg width="120" height="112" viewBox="0 0 120 112" role="img" :aria-label="`${estado.bases} corredores en base`"><g stroke="#0B3B36" stroke-width="3.5"><path v-for="b in bases" :key="b.n" class="bs" :d="b.d" :fill="estado.bases >= b.n ? '#FF5C7A' : '#fff'" /></g><path d="M50 84h20v10L60 104 50 94z" fill="#0B3B36" /></svg>
        <div style="text-align: right"><div class="w" style="font-size: 96px; line-height: 0.85">3</div><div class="equipo">Rayo</div></div>
      </div>
      <section class="gl" aria-label="Turno actual" style="border-radius: 34px; padding: 18px 20px; display: grid; gap: 14px">
        <div style="display: flex; align-items: center; gap: 14px">
          <b class="tk run" style="width: 64px; height: 64px; font-size: 30px">{{ alBat.numero }}</b>
          <div style="flex: 1"><div style="font-size: 24px; font-weight: 700; line-height: 1.1">{{ estado.terminada ? 'Cambio de lado' : alBat.nombre }}</div><div style="font-size: 16px; margin-top: 4px">{{ estado.terminada ? 'Abre la próxima entrada' : 'Al bat' }}</div></div>
          <div role="img" :aria-label="`${estado.outs} eliminados`" style="display: flex; gap: 6px"><i v-for="n in 3" :key="n" class="out" :class="{ lleno: n <= estado.outs }" /></div>
        </div>
        <div style="background: #0B3B36; border-radius: 24px; padding: 12px; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); place-items: center; min-height: 78px">
          <b v-for="v in visibles" :key="`${v.id}${v.t?.marca}`" class="tk" :class="v.t ? ['pop', v.t.carrera ? 'run' : v.t.marca.toLowerCase()] : 'nil'">{{ v.t?.marca }}</b>
        </div>
      </section>
      <div style="position: relative; flex: 1; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; align-content: end">
        <button v-for="k in teclas" :key="k.j" type="button" class="key" :class="k.j === 'R' ? 'oro' : 'gl'" :disabled="!puede(k.j)" @click="registrar(k.j)"><b :style="{ color: k.tinta }">{{ k.signo }}</b><span>{{ k.nombre }}</span></button>
        <button type="button" :disabled="!jugadas.length" style="grid-column: 1 / -1; height: 56px; border-radius: 28px; background: #0B3B36; color: #fff; font-size: 17px; font-weight: 600" @click="deshacer">Deshacer última jugada</button>
      </div>
    </main>
  </MarcoMovil>
</template>

<style scoped>
.equipo { font-size: 17px; font-weight: 600; margin-top: 8px; }
.out { width: 16px; height: 16px; border-radius: 50%; border: 3px solid #0B3B36; transition: background .3s; }
.out.lleno { background: #0B3B36; }
.oro { background: radial-gradient(circle at 24% 12%, #fff 0, transparent 26%), linear-gradient(#FFDC75, #FFB400); box-shadow: inset 0 1.5px 1px #fff, 0 18px 30px -14px rgba(120, 70, 0, .8); }
</style>
