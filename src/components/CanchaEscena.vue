<script setup lang="ts">
import { computed, ref, shallowRef, useTemplateRef, watch } from 'vue'
import { lugares, type Jugador, type Posicion } from '@/data/demo'
import { sinMovimiento, useEscena } from '@/composables/useEscena'

const props = defineProps<{
  jugadores: Jugador[]
  posiciones: Posicion[]
  elegido?: number | null
  propio?: number // número del jugador que se resalta (vista de jugador)
}>()
const emit = defineEmits<{ elegir: [numero: number]; golpe: [frecuencia: number] }>()

const escena = useTemplateRef<HTMLElement>('escena')
const pelota = useTemplateRef<HTMLElement>('pelota')
const sombra = useTemplateRef<HTMLElement>('sombra')
const anillo = shallowRef<HTMLElement | null>(null)
const giro = ref(45), inclinacion = ref(56)
const fichas = computed(() => props.jugadores.map((j, i) => ({ ...j, corto: j.nombre.split(' ')[0], lugar: lugares[props.posiciones[i]!] })))
watch(() => props.posiciones, () => emit('golpe', 220))

// Jugada en bucle: contacto, fildeo del corto, tiro a primera y regreso
const HOME = { x: 670, y: 670 }
const tramos = [
  { fin: 1.0, de: HOME, a: lugares.Corto, alto: 70, tono: 240 },
  { fin: 1.35, de: lugares.Corto, a: lugares.Corto, alto: 0, tono: 130 },
  { fin: 2.05, de: lugares.Corto, a: lugares.Primera, alto: 110, tono: 0 },
  { fin: 2.9, de: lugares.Primera, a: lugares.Primera, alto: 0, tono: 150 },
  { fin: 3.8, de: lugares.Primera, a: HOME, alto: 140, tono: 0 },
  { fin: 4.2, de: HOME, a: HOME, alto: 0, tono: 0 },
]

useEscena((on) => {
  let arrastre: { x: number; y: number; g: number; i: number } | null = null, tocada = false, previo = -1
  on(escena.value!, 'pointerdown', (e) => { arrastre = { x: e.clientX, y: e.clientY, g: giro.value, i: inclinacion.value }; tocada = true })
  on(window, 'pointermove', (e) => {
    if (!arrastre) return
    giro.value = arrastre.g - (e.clientX - arrastre.x) * 0.3
    if (e.pointerType === 'mouse') inclinacion.value = Math.max(22, Math.min(70, arrastre.i - (e.clientY - arrastre.y) * 0.18))
  })
  on(window, 'pointerup', () => { arrastre = null })
  on(window, 'pointercancel', () => { arrastre = null })
  return (t) => {
    if (sinMovimiento.matches) return
    if (!tocada) giro.value = 45 + Math.sin(t / 3200) * 9
    if (anillo.value) {
      const u = (t % 2400) / 2400
      anillo.value.style.transform = `scale(${0.6 + u * 0.9})`
      anillo.value.style.opacity = String(1 - u)
    }
    if (!pelota.value || !sombra.value) return
    const s = (t % 4200) / 1000, n = tramos.findIndex((x) => s < x.fin), k = tramos[n]!, ini = n ? tramos[n - 1]!.fin : 0
    const u = (s - ini) / (k.fin - ini), x = k.de.x + (k.a.x - k.de.x) * u, y = k.de.y + (k.a.y - k.de.y) * u, z = 18 + 4 * k.alto * u * (1 - u)
    pelota.value.style.transform = `translate3d(${x}px,${y}px,${z}px)`
    sombra.value.style.transform = `translate3d(${x}px,${y}px,1px) scale(${1 - z / 320})`
    if (n !== previo) { previo = n; if (k.tono) emit('golpe', k.tono) }
  }
})
</script>

<template>
  <div ref="escena" class="scene" :class="{ mini: propio }" role="group" aria-label="Cancha de Baseball5 en 3D con los cinco defensores. Arrastra para girarla." :style="{ '--rz': giro + 'deg', '--rx': inclinacion + 'deg' }">
    <div class="plane">
      <svg viewBox="-420 -420 1560 1560" width="1560" height="1560" aria-hidden="true" style="position: absolute; left: -420px; top: -420px; transform: translateZ(-30px)"><circle cx="360" cy="360" r="720" fill="#1C33CC"/><circle cx="360" cy="360" r="600" fill="#5B6BF5"/><path d="M360-240A600 600 0 0 1 960 360L360 360Z" fill="#C9B8FF"/><path d="M-240 360A600 600 0 0 1 360-240L360 360Z" fill="#8F9BFF"/><circle cx="360" cy="360" r="600" fill="none" stroke="#fff" stroke-width="5"/><rect x="720" y="720" width="120" height="120" fill="none" stroke="#fff" stroke-width="5"/><ellipse cx="380" cy="380" rx="400" ry="400" fill="#0B1240" opacity=".28"/></svg>
        <div style="position: absolute; left: 0; top: 720px; width: 720px; height: 30px; background: #B93A1C; transform-origin: 0 0; transform: rotateX(-90deg)"></div>
        <div style="position: absolute; left: 720px; top: 0; width: 30px; height: 720px; background: #D94A28; transform-origin: 0 0; transform: rotateY(90deg)"></div>
        <svg viewBox="0 0 720 720" width="720" height="720" aria-hidden="true" style="position: absolute; left: 0; top: 0"><rect width="720" height="720" fill="#FF6A45"/><rect x="200" y="200" width="520" height="520" fill="#FF8762"/><path d="M720 540A180 180 0 0 0 540 720H720Z" fill="#FFD0BF" stroke="#fff" stroke-width="4"/><path d="M200 720V200H720" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 0"/><rect x="3" y="3" width="714" height="714" fill="none" stroke="#fff" stroke-width="7"/><g fill="#fff"><rect x="696" y="188" width="24" height="24"/><rect x="188" y="188" width="24" height="24"/><rect x="188" y="696" width="24" height="24"/><path d="M720 720h-30v-18l18-12h12z"/></g></svg>
        <div style="position: absolute; left: 0; top: 0; width: 720px; height: 46px; transform-origin: 0 0; transform: rotateX(90deg); background: linear-gradient(rgba(255,255,255,.18),rgba(255,255,255,.6)); border: 2px solid #fff"></div>
        <div style="position: absolute; left: 0; top: 0; width: 46px; height: 720px; transform-origin: 0 0; transform: rotateY(-90deg); background: linear-gradient(90deg,rgba(255,255,255,.12),rgba(255,255,255,.5)); border: 2px solid #fff"></div>
        
      <template v-if="!propio">
        <div ref="sombra" style="position: absolute; left: -11px; top: -11px; width: 22px; height: 22px; border-radius: 50%; background: rgba(60,10,20,.45); transform: translate3d(640px,640px,1px)" />
        <div ref="pelota" style="position: absolute; left: 0; top: 0; width: 0; height: 0; transform: translate3d(640px,640px,30px)"><div class="bill"><div style="position: absolute; left: -13px; top: -13px; width: 26px; height: 26px; border-radius: 50%; background: radial-gradient(circle at 34% 28%,#fff,#FFE27A 40%,#E8A100)" /></div></div>
        <div v-for="f in fichas" :key="f.numero" class="tok" :style="{ left: f.lugar.x + 'px', top: f.lugar.y + 'px' }">
          <div class="bill">
            <button type="button" class="pin" :class="{ on: elegido === f.numero }" :aria-label="`${f.nombre}, ${f.numero}`" @click="emit('elegir', f.numero)">
              <span class="orb">{{ f.numero }}</span><span class="nombre">{{ f.corto }}</span><span class="palo" />
            </button>
          </div>
        </div>
      </template>
      <template v-else>
        <div v-for="f in fichas" :key="f.numero" class="tok" :class="f.numero === propio ? 'propia' : 'fantasma'" :style="{ left: f.lugar.x + 'px', top: f.lugar.y + 'px' }">
          <div v-if="f.numero === propio" :ref="(el) => { anillo = el as HTMLElement | null }" class="anillo" />
          <div class="bill"><div class="pin"><span class="orb">{{ f.numero }}</span><span v-if="f.numero === propio" class="palo" /></div></div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.nombre { margin-top: 4px; font-size: 19px; font-weight: 600; color: #fff; background: #0B1240; border-radius: 12px; padding: 3px 11px; }
.palo { width: 3px; height: 26px; background: #0B1240; }
.anillo { position: absolute; left: -90px; top: -90px; width: 180px; height: 180px; border-radius: 50%; border: 8px solid #fff; }
</style>
