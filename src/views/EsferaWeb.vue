<script setup lang="ts">
import '@fontsource/gloock/400.css'
import '@fontsource-variable/hanken-grotesk/index.css'
import '@/styles/esfera.css'
import { computed, onBeforeUnmount, ref, useTemplateRef } from 'vue'
import NavMetal from '@/components/NavMetal.vue'
import { sinMovimiento, useEscena } from '@/composables/useEscena'
import { historial, plantilla } from '@/data/demo'
import { crearPelota } from '@/engine/pelota'

const lienzo = useTemplateRef<HTMLCanvasElement>('lienzo')
const riel = useTemplateRef<HTMLElement>('riel')
const apertura = ref(0), control = ref(0), sinGl = ref(false), luz = ref(200)
const abierta = computed(() => apertura.value > 0.7)
let usado = false, soltar: (() => void) | undefined

function mover(e: Event) { usado = true; control.value = Number((e.target as HTMLInputElement).value) }

useEscena((on) => {
  const cv = lienzo.value!, pelota = crearPelota(cv), t0 = performance.now()
  sinGl.value = !pelota
  soltar = pelota?.liberar
  let giro = 0.4, inclinacion = 0.35, vel = 0, arrastre: { x: number; y: number; g: number; i: number } | null = null
  on(cv, 'pointerdown', (e) => { arrastre = { x: e.clientX, y: e.clientY, g: giro, i: inclinacion } })
  on(window, 'pointermove', (e) => { if (arrastre) { giro = arrastre.g + (e.clientX - arrastre.x) * 0.008; inclinacion = arrastre.i + (e.clientY - arrastre.y) * 0.006 } })
  let rielX: { x: number; s: number } | null = null
  const rl = riel.value!
  on(rl, 'pointerdown', (e) => { if (e.pointerType === 'mouse') { rielX = { x: e.clientX, s: rl.scrollLeft }; rl.style.scrollSnapType = 'none' } })
  on(window, 'pointermove', (e) => { if (rielX) rl.scrollLeft = rielX.s - (e.clientX - rielX.x) })
  const fin = () => { arrastre = null; rielX = null; rl.style.scrollSnapType = '' }
  on(window, 'pointerup', fin); on(window, 'pointercancel', fin)

  return (t) => {
    const quieto = sinMovimiento.matches, meta = usado ? control.value / 100 : quieto || t - t0 > 900 ? 0.86 : 0
    if (quieto) apertura.value = meta
    else { vel = (vel + (meta - apertura.value) * 0.02) * 0.84; apertura.value = Math.max(0, Math.min(1.04, apertura.value + vel)) }
    if (!usado) control.value = Math.round(apertura.value * 100)
    if (cv.getBoundingClientRect().bottom < 0) return
    if (!quieto && !arrastre) giro += 0.0035
    pelota?.dibujar({ tiempo: quieto ? 0 : (t - t0) / 1000, apertura: apertura.value, giro, inclinacion })
  }
})
onBeforeUnmount(() => soltar?.())

function inclinar(e: PointerEvent) {
  if (sinMovimiento.matches) return
  const c = e.currentTarget as HTMLElement, b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5
  c.style.setProperty('--ty', `${x * 24}deg`); c.style.setProperty('--tx', `${-y * 18}deg`); c.style.setProperty('--sh', String(x * 70))
}
function enderezar(e: PointerEvent) { ['--tx', '--ty', '--sh'].forEach((k) => (e.currentTarget as HTMLElement).style.removeProperty(k)) }

const metales = [
  { fondo: 'linear-gradient(158deg,#FFE3B8 0%,#FFB13D 24%,#FFB13D 58%,#FFB13D 100%)', tinta: '#2A0D33' },
  { fondo: 'linear-gradient(158deg,#FFFFFF 0%,#D9D2E2 24%,#D9D2E2 58%,#D9D2E2 100%)', tinta: '#2A0D33' },
  { fondo: 'linear-gradient(158deg,#D9688A 0%,#C22E5C 24%,#C22E5C 58%,#A81F4C 100%)', tinta: '#FFFFFF' },
  { fondo: 'linear-gradient(158deg,#9A6BC6 0%,#7A3FB0 24%,#7A3FB0 58%,#4E1C77 100%)', tinta: '#FFFFFF' },
  { fondo: 'linear-gradient(158deg,#FFD8C0 0%,#F08A54 24%,#F08A54 58%,#F08A54 100%)', tinta: '#2A0D33' },
  { fondo: 'linear-gradient(158deg,#FFFFFF 0%,#C9BDD4 24%,#C9BDD4 58%,#C9BDD4 100%)', tinta: '#2A0D33' },
  { fondo: 'linear-gradient(158deg,#FFECCB 0%,#E0A24A 24%,#E0A24A 58%,#E0A24A 100%)', tinta: '#2A0D33' },
  { fondo: 'linear-gradient(158deg,#C45F8C 0%,#A62C63 24%,#A62C63 58%,#6E123F 100%)', tinta: '#FFFFFF' },
]
const jugadores = plantilla.map((j, i) => ({ ...j, ...metales[i]! }))
</script>

<template>
  <main class="c2" :style="{ '--o': apertura, '--ang': luz + 'deg' }" style="overflow: hidden; background: #2A0D33" @pointermove="luz = 190 + ($event.clientX / 1440) * 200">
    <section class="stage" style="position: relative; height: 920px; background: radial-gradient(ellipse 60% 55% at 50% 52%,#8A2A5C 0%,#541A52 42%,#2A0D33 100%)">
      <h1 aria-label="Halcones contra Rayo" style="margin: 0"><span class="serif big nl equipo" style="left: 3.5%; top: 92px; color: #FFE3B8">Halcones</span><span class="serif big nr equipo" style="z-index: 1; right: 4%; bottom: 104px; color: #FF9DB0">Rayo</span></h1>
      <canvas ref="lienzo" role="img" aria-label="Pelota de metal líquido que se abre en dos mitades y deja ver el marcador" :class="{ respaldo: sinGl }" style="position: absolute; inset: 0; width: 100%; height: 100%; cursor: grab; touch-action: pan-y" />
      <div class="core" style="position: absolute; left: 50%; top: 52.5%; width: 260px; text-align: center; pointer-events: none">
        <div style="font-size: 18px; font-weight: 600">Final en tres sets</div>
        <div class="serif" style="font-size: 148px; line-height: 1; letter-spacing: -0.04em; margin: 4px 0 10px; color: #fff">2 a 1</div>
        <div style="display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; font-size: 24px; font-weight: 600"><span>6–4</span><span style="color: #FFB9C6">3–5</span><span>7–2</span></div>
      </div>
      <header style="position: relative; z-index: 3; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; padding: 26px clamp(24px, 3vw, 40px)">
        <div style="display: flex; align-items: center; gap: 12px; font-size: 24px; font-weight: 700"><svg width="36" height="36" viewBox="0 0 38 38" aria-hidden="true"><defs><linearGradient id="mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#A394B0"/><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#FFB13D"/></linearGradient></defs><g fill="url(#mt)"><circle cx="19" cy="5" r="5"/><circle cx="33" cy="19" r="5"/><circle cx="19" cy="33" r="5"/><circle cx="5" cy="19" r="5"/><circle cx="19" cy="19" r="5"/></g></svg>Quinta</div>
        <NavMetal style="gap: 8px" />
      </header>
      <div class="m" style="position: absolute; z-index: 3; left: 50%; bottom: 40px; width: min(480px,88%); transform: translateX(-50%); border-radius: 38px; padding: 5px 8px; display: grid">
        <span aria-hidden="true" class="pista" :style="{ justifySelf: abierta ? 'start' : 'center', opacity: apertura > 0.3 && !abierta ? 0 : 1 }">{{ abierta ? 'Desliza para cerrarla' : 'Desliza para abrir la pelota' }}</span>
        <input class="rg" type="range" min="0" max="100" :value="control" aria-label="Abrir la pelota" style="grid-area: 1/1" @input="mover">
      </div>
    </section>

    <section style="background: #DDD3E6; color: #2A0D33; padding: 56px 0 0">
      <h2 class="serif sc titulo" style="padding: 0 56px">Los ocho Halcones</h2>
      <div ref="riel" class="rail" tabindex="0" role="group" aria-label="Plantilla, desliza para ver a todos">
        <article v-for="j in jugadores" :key="j.numero" class="pc" :style="{ background: j.fondo, color: j.tinta }" @pointermove="inclinar" @pointerleave="enderezar">
          <div style="display: flex; justify-content: space-between; font-size: 16px; font-weight: 600"><span>{{ j.posicion }}</span><span>{{ j.genero === 'F' ? 'Mujer' : 'Hombre' }}</span></div>
          <div class="serif" style="font-size: 210px; line-height: 0.8; letter-spacing: -0.06em; margin-left: -8px">{{ j.numero }}</div>
          <div style="padding-left: 34px; font-size: 25px; font-weight: 700; line-height: 1.1; white-space: pre-line">{{ j.nombre.replace(' ', '\n') }}</div>
        </article>
      </div>
    </section>

    <section class="sc" style="background: #FFB13D; color: #2A0D33; padding: 60px 56px 90px; display: flex; flex-wrap: wrap; gap: 48px 72px">
      <div style="flex: 1 1 560px; min-width: 0">
        <h2 class="serif titulo" style="margin-bottom: 22px">Historial</h2>
        <div style="overflow-x: auto"><table style="min-width: 480px">
          <thead><tr><th v-for="t in ['Fecha', 'Rival', 'Sets', 'Sede']" :key="t" scope="col" style="border: 0">{{ t }}</th></tr></thead>
          <tbody><tr v-for="h in historial" :key="h.fecha"><td>{{ h.fecha }}</td><td style="font-weight: 700">{{ h.rival }}</td><td>{{ h.sets }}</td><td>{{ h.sede }}</td></tr></tbody>
        </table></div>
      </div>
      <div style="flex: 1 1 320px; min-width: 0; align-self: end">
        <h3 style="margin: 0 0 10px; font-size: 22px; font-weight: 700">Próximo: Halcones contra Rayo</h3>
        <p style="margin: 0 0 22px; font-size: 19px; line-height: 1.5">Sábado 9 de enero a las 10:00 en Parque Norte. Faltan dos jugadores por confirmar.</p>
        <button type="button" style="height: 58px; padding: 0 28px; border-radius: 29px; background: #2A0D33; color: #FFE3B8; font-size: 17px; font-weight: 600; box-shadow: inset 0 1.5px 1px rgba(255,255,255,.55), 0 14px 22px -10px rgba(42,13,51,.8)">Avisar a quienes faltan</button>
        <p style="margin: 26px 0 0; font-size: 14px">Equipos, jugadores y resultados de ejemplo.</p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.equipo { position: absolute; font-size: min(15vw, 212px); line-height: 0.9; letter-spacing: -0.035em; }
.titulo { margin: 0; font-size: 64px; line-height: 1.05; letter-spacing: -0.025em; }
.pista { grid-area: 1/1; align-self: center; padding: 0 26px; font-size: 16px; font-weight: 500; white-space: nowrap; transition: opacity .25s; }
.respaldo { background: radial-gradient(circle at 50% 51%, #5E1A4E 0 170px, #FFB13D 173px, #E8662A 196px, #F7F2FA 200px, #9C8FA8 214px, #fff 222px, transparent 224px); }
td { border-color: #A8660A !important; }
</style>
