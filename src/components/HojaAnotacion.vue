<script setup lang="ts">
import { computed } from 'vue'
import { anotacion, carrerasRayo, titulares, type Marca } from '@/data/demo'

const props = defineProps<{ papel?: boolean }>()
const carrera = (m: Marca) => m.endsWith('o')
const halcones = computed(() => [0, 1, 2, 3, 4].map((e) => anotacion.filter((f) => carrera(f[e]!)).length))
const suma = (v: number[]) => v.reduce((a, b) => a + b, 0)
const lineas = computed(() => [{ equipo: 'Halcones', v: halcones.value }, { equipo: 'Rayo', v: carrerasRayo }])
const trazo = (i: number, e: number) => ({ transform: `rotate(${[-7, 4, -3, 8, -5][(i * 2 + e * 3) % 5]}deg)` })
const clase = (m: Marca) => (!m ? 'nil' : carrera(m) ? 'run' : m.toLowerCase())
</script>

<template>
  <div :class="props.papel ? 'pp' : 'lv'" style="padding: 22px 0 24px">
    <div class="gr hd"><span /><span>Visitante: Halcones</span><span v-for="e in 5" :key="e" class="c">{{ e }}</span><span class="c">Total</span></div>
    <div v-for="(j, i) in titulares" :key="j.numero" class="gr">
      <span class="no">{{ j.numero }}</span><span class="nm">{{ j.nombre }}</span>
      <span v-for="(m, e) in anotacion[i]" :key="e" class="c cell">
        <template v-if="papel">
          <svg v-if="carrera(m)" viewBox="0 0 60 60" style="position: absolute; inset: 6px; width: calc(100% - 12px); height: calc(100% - 12px)"><path d="M31 5C15 4 5 17 7 32c2 15 16 23 29 20 13-3 20-16 17-29C50 10 40 4 25 8" fill="none" stroke="#1E3B8A" stroke-width="2.6" stroke-linecap="round" /></svg>
          <span :style="trazo(i, e)">{{ m[0] }}</span>
        </template>
        <b v-else class="tk" :class="clase(m)">{{ m[0] }}</b>
      </span>
      <span class="c tot">{{ anotacion[i]!.filter(carrera).length }}</span>
    </div>
    <div v-for="l in lineas" :key="l.equipo" class="gr ln"><span /><span class="nm">{{ l.equipo }}</span><span v-for="(n, e) in l.v" :key="e" class="c cell">{{ n }}</span><span class="c tot">{{ suma(l.v) }}</span></div>
  </div>
</template>
