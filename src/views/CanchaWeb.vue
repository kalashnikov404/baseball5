<script setup lang="ts">
import '@fontsource-variable/geologica/index.css'
import '@/styles/cancha.css'
import { computed, ref, useTemplateRef } from 'vue'
import CanchaEscena from '@/components/CanchaEscena.vue'
import SedeCiudad from '@/components/SedeCiudad.vue'
import { useSonido } from '@/composables/useSonido'
import { sinMovimiento } from '@/composables/useEscena'
import { juegos, reservas, sugerencias, titulares } from '@/data/demo'
import { vCristal } from '@/engine/cristal'

const { activo, alternar, golpe } = useSonido()
const opcion = ref(0), usada = ref<number | null>(null), elegido = ref<number | null>(null)
const sugerencia = computed(() => sugerencias[opcion.value]!)
const mujeres = titulares.filter((j) => j.genero === 'F').length
const ciudad = useTemplateRef<InstanceType<typeof SedeCiudad>>('ciudad')
const luz = ref(210), cursor = ref<number | null>(null)

function elegir(n: number) { elegido.value = n; golpe(190) }
function levantar() { ciudad.value?.levantar(); golpe(120) }

// Dock con aumento por cercanía del puntero
const dock = useTemplateRef<HTMLElement>('dock')
function escala(i: number) {
  const el = dock.value?.children[i] as HTMLElement | undefined
  if (!el || cursor.value === null || sinMovimiento.matches) return undefined
  const d = Math.abs(cursor.value - (dock.value!.getBoundingClientRect().left + el.offsetLeft + el.offsetWidth / 2))
  return `scale(${1 + 0.32 * Math.max(0, 1 - d / 130)})`
}
const secciones = [
  { nombre: "Inicio", fondo: "linear-gradient(160deg,#FFB199,#FF5B33)", icono: `<path d="M16 3L29 16 16 29 3 16Z" fill="#fff" opacity=".5"/><path d="M16 10L22 16 16 22 10 16Z" fill="#fff"/>` },
  { nombre: "Calendario", fondo: "linear-gradient(160deg,#FFF,#C9B8FF)", icono: `<rect x="4" y="6" width="24" height="22" rx="6" fill="#4B3FD1" opacity=".45"/><path d="M4 12a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v2H4z" fill="#2A1FA8"/><circle cx="21" cy="21" r="3.4" fill="#FF5B33"/>` },
  { nombre: "Alineación", fondo: "linear-gradient(160deg,#8EA0FF,#1B2FD0)", icono: `<circle cx="16" cy="16" r="4"/><g opacity=".65"><circle cx="16" cy="5.5" r="3.5"/><circle cx="26.5" cy="16" r="3.5"/><circle cx="16" cy="26.5" r="3.5"/><circle cx="5.5" cy="16" r="3.5"/></g>` },
  { nombre: "Anotación", fondo: "linear-gradient(160deg,#FFE48A,#F5A400)", icono: `<rect x="5" y="4" width="22" height="24" rx="6" fill="#7A4300" opacity=".32"/><path d="M10 11l5 5m0-5l-5 5" stroke="#5B2E00" stroke-width="3" stroke-linecap="round"/><circle cx="20.5" cy="20" r="3.6" fill="none" stroke="#5B2E00" stroke-width="3"/>` },
  { nombre: "Equipo", fondo: "linear-gradient(160deg,#FFC4E0,#E63E8C)", icono: `<path d="M11 4l5 3 5-3 8 5-3 7-3-1v13H9V15l-3 1-3-7z" opacity=".6"/><path d="M14 13h6v3h-3v1.500a3.500 3.500 0 1 1-3.600 4.200h2.800a1 1 0 1 0 .8-1.700h-3z"/>` },
  { nombre: "Sedes", fondo: "linear-gradient(160deg,#A6F1E4,#0B9C8E)", icono: `<path d="M3 22l13-6 13 6-13 7z" fill="#fff" opacity=".6"/><path d="M16 3a7.500 7.500 0 0 1 7.500 7.500C23.500 16 16 22 16 22s-7.500-6-7.500-11.500A7.500 7.500 0 0 1 16 3z" fill="#fff"/><circle cx="16" cy="10.500" r="2.800" fill="#0B8074"/>` },
]
</script>

<template>
  <main class="c1" :style="{ '--ang': luz + 'deg' }" style="position: relative; overflow: hidden; background: #2440E8" @pointermove="luz = 200 + ($event.clientX / 1440) * 150">
    <div style="position: relative; min-height: 940px; padding: 26px 32px 120px; display: flex; flex-direction: column; gap: 18px">
      <header style="position: relative; z-index: 4; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px">
        <div style="display: flex; align-items: center; gap: 12px; font-size: 25px; font-weight: 700; letter-spacing: -0.03em"><svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true"><rect x="8" y="8" width="22" height="22" rx="5" transform="rotate(45 19 19)" fill="#FF6A45"/><g fill="#fff"><circle cx="19" cy="6" r="3.6"/><circle cx="32" cy="19" r="3.6"/><circle cx="19" cy="32" r="3.6"/><circle cx="6" cy="19" r="3.6"/><circle cx="19" cy="19" r="3.6"/></g></svg>Quinta</div>
        <div style="display: flex; align-items: center; gap: 10px">
          <button type="button" class="g pastilla" :aria-pressed="activo" @click="alternar">{{ activo ? 'Silenciar' : 'Activar sonido' }}</button>
          <button type="button" class="g pastilla" style="padding-right: 8px; display: flex; align-items: center; gap: 12px">Coach, Halcones <span class="iniciales">LM</span></button>
        </div>
      </header>

      <div style="position: relative; display: flex; flex-wrap: wrap; align-items: flex-start; gap: 24px">
        <div style="position: relative; z-index: 3; flex: 0 1 356px; min-width: 300px; display: flex; flex-direction: column; gap: 22px">
          <h1 class="h1" style="margin: 0; font-size: 66px; line-height: 0.96; font-weight: 700; letter-spacing: -0.055em; text-wrap: balance">Tu cinco para el sábado</h1>
          <section v-cristal class="g" aria-labelledby="orden" style="border-radius: 34px; padding: 18px 14px 14px">
            <div style="display: flex; justify-content: space-between; align-items: baseline; padding: 0 10px 10px"><h2 id="orden" class="sub">Orden al bat</h2><span style="font-size: 14px">{{ titulares.length - mujeres }} hombres, {{ mujeres }} mujeres</span></div>
            <button v-for="(j, i) in titulares" :key="j.numero" type="button" class="row" :class="{ on: elegido === j.numero }" @click="elegir(j.numero)">
              <span>{{ i + 1 }}</span><b style="font-size: 24px">{{ j.numero }}</b><span style="font-size: 17px; font-weight: 500">{{ j.nombre }}</span><span style="font-size: 14px">{{ sugerencia.posiciones[i] }}</span>
            </button>
            <div style="margin: 10px 10px 0; padding-top: 12px; border-top: 1px solid rgba(255,255,255,.3); font-size: 15px; line-height: 1.5">En reserva: {{ reservas.map((r) => `${r.nombre} ${r.numero}`).join(', ') }}</div>
          </section>
        </div>

        <CanchaEscena class="mid" :jugadores="titulares" :posiciones="sugerencia.posiciones" :elegido="elegido" style="position: relative; z-index: 1; flex: 1 1 420px; height: 700px" @elegir="elegir" @golpe="golpe" />

        <div style="position: relative; z-index: 3; flex: 0 1 318px; min-width: 290px; display: flex; flex-direction: column; gap: 18px">
          <section v-cristal class="g" style="border-radius: 34px; padding: 22px 24px 24px">
            <h2 class="sub" style="margin-bottom: 14px">{{ juegos[0]!.titulo }}</h2>
            <div style="font-size: 54px; font-weight: 700; letter-spacing: -0.05em; line-height: 1">{{ juegos[0]!.hora }}</div>
            <p style="margin: 10px 0 0; font-size: 16px; line-height: 1.5">Sábado 9 de enero, cancha {{ juegos[0]!.sede }}. Juego 4, al mejor de tres sets.</p>
          </section>
          <section v-cristal class="g" style="border-radius: 34px; padding: 22px 24px 24px">
            <h2 class="sub" style="margin-bottom: 8px">Alineación sugerida</h2>
            <p aria-live="polite" style="margin: 0 0 18px; font-size: 16px; line-height: 1.5; min-height: 96px">{{ sugerencia.razon }}</p>
            <div style="display: flex; flex-direction: column; gap: 10px">
              <button type="button" class="principal" @click="usada = opcion">{{ usada === opcion ? 'Alineación en uso' : 'Usar esta alineación' }}</button>
              <button type="button" style="height: 52px; border-radius: 26px; background: rgba(255,255,255,.16); font-size: 16px; font-weight: 500" @click="opcion = (opcion + 1) % sugerencias.length">Ver otra opción</button>
            </div>
          </section>
        </div>
      </div>

      <nav ref="dock" v-cristal class="g" aria-label="Secciones" style="position: absolute; z-index: 5; left: 50%; bottom: 30px; transform: translateX(-50%); display: flex; align-items: flex-end; gap: 10px; padding: 11px; border-radius: 31px" @pointermove="cursor = $event.clientX" @pointerleave="cursor = null">
        <button v-for="(s, i) in secciones" :key="s.nombre" type="button" class="dk" :aria-label="s.nombre" :aria-current="s.nombre === 'Alineación' ? 'page' : undefined" :style="{ background: s.fondo, transform: escala(i) }"><svg viewBox="0 0 32 32" fill="#fff" aria-hidden="true" v-html="s.icono" /></button>
      </nav>
    </div>

    <div style="position: relative; z-index: 6; background: #DCD5FF; color: #0B1240; border-radius: 48px 48px 0 0; padding: 56px clamp(24px, 4vw, 48px) 84px; display: flex; flex-wrap: wrap; gap: 48px">
      <section style="flex: 1 1 520px; min-width: 0">
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px; margin-bottom: 8px"><h2 class="titulo">Parque Norte</h2><button type="button" style="height: 48px; padding: 0 22px; border-radius: 24px; background: #0B1240; color: #fff; font-size: 16px; font-weight: 500" @click="levantar">Volver a levantar la sede</button></div>
        <SedeCiudad ref="ciudad" etiqueta="Mapa 3D de la sede con los edificios alrededor de la cancha. Arrastra para girarlo." />
      </section>
      <section style="flex: 1 1 400px; min-width: 0">
        <h2 class="titulo" style="margin-bottom: 20px">Enero</h2>
        <div v-for="j in juegos" :key="j.dia" style="display: grid; grid-template-columns: 74px 1fr auto; gap: 0 18px; align-items: center; font-size: 17px">
          <b style="font-size: 46px; letter-spacing: -0.05em; padding: 12px 0">{{ j.dia }}</b><span><b style="font-weight: 600">{{ j.titulo }}</b><br>{{ j.sede }}</span><span>{{ j.hora }}</span>
        </div>
        <div style="margin-top: 28px; background: #FF6A45; border-radius: 30px 30px 30px 8px; padding: 22px 26px; font-size: 18px; line-height: 1.5"><b>Aviso para el equipo</b><br>El sábado llegamos 40 minutos antes para calentar. Traigan el jersey claro.</div>
        <p style="margin: 24px 0 0; font-size: 14px; line-height: 1.5">Equipos, jugadores y resultados de ejemplo.</p>
      </section>
    </div>
  </main>
</template>

<style scoped>
.pastilla { height: 48px; padding: 0 18px; border-radius: 24px; font-size: 15px; font-weight: 500; }
.iniciales { width: 34px; height: 34px; border-radius: 50%; background: #FF6A45; color: #0B1240; display: grid; place-items: center; font-weight: 700; font-size: 14px; }
.sub { margin: 0; font-size: 19px; font-weight: 600; }
.titulo { margin: 0; font-size: 42px; letter-spacing: -0.045em; font-weight: 700; }
.principal { height: 52px; border-radius: 26px; background: linear-gradient(#FFF, #E3DEFF); color: #0B1240; font-size: 16px; font-weight: 600; box-shadow: inset 0 -5px 9px rgba(120, 100, 230, .35), 0 10px 20px -8px rgba(5, 10, 60, .7); }
</style>
