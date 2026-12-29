<script setup lang="ts">
import '@fontsource/gloock/400.css'
import '@fontsource-variable/hanken-grotesk/index.css'
import '@/styles/esfera.css'
import { onBeforeUnmount, ref, useTemplateRef } from 'vue'
import MarcoMovil from '@/components/MarcoMovil.vue'
import NavMetal from '@/components/NavMetal.vue'
import { sinMovimiento, useEscena } from '@/composables/useEscena'

const tarjeta = useTemplateRef<HTMLElement>('tarjeta')
const luz = ref(200), foto = ref('')

// La foto solo se muestra en este dispositivo; todavía no se sube a ningún lado
function cargar(e: Event) {
  const f = (e.target as HTMLInputElement).files?.[0]
  if (!f) return
  if (foto.value) URL.revokeObjectURL(foto.value)
  foto.value = URL.createObjectURL(f)
}
onBeforeUnmount(() => { if (foto.value) URL.revokeObjectURL(foto.value) })

useEscena((on) => {
  const c = tarjeta.value!
  let x = 0, y = 0, mx = 0, my = 0, usado = false
  on(c, 'pointermove', (e) => { const b = c.parentElement!.getBoundingClientRect(); mx = (e.clientX - b.left) / b.width - 0.5; my = (e.clientY - b.top) / b.height - 0.5; usado = true })
  on(c, 'pointerleave', () => { usado = false })
  return (t) => {
    if (sinMovimiento.matches) return
    if (!usado) { mx = Math.sin(t / 1700) * 0.32; my = Math.cos(t / 2100) * 0.2 }
    x += (mx - x) * 0.09; y += (my - y) * 0.09
    c.style.setProperty('--ty', `${x * 44}deg`); c.style.setProperty('--tx', `${-y * 28}deg`); c.style.setProperty('--sh', String(x * 95))
    luz.value = 200 + x * 320
  }
})
</script>

<template>
  <MarcoMovil>
    <main class="c2" :style="{ '--ang': luz + 'deg' }" style="position: relative; height: 100%; min-height: 844px; overflow: hidden; background: radial-gradient(ellipse 90% 50% at 50% 34%,#8A2A5C 0%,#541A52 48%,#2A0D33 100%)">
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 50px 22px 0"><h1 class="serif" style="margin: 0; font-size: 36px; letter-spacing: -0.02em">Tu tarjeta</h1><button class="m" style="height: 46px; padding: 0 20px; border-radius: 23px; font-size: 16px; font-weight: 600">Editar</button></div>
  <div style="perspective: 1100px; padding: 18px 0 0; display: grid; place-items: center">
    <article ref="tarjeta" class="pc" style="flex: none; width: 300px; height: 414px; transition: none; padding: 0; touch-action: none; cursor: grab; background: linear-gradient(158deg,#FFD8C0 0%,#F08A54 24%,#F08A54 100%); color: #2A0D33">
      <label class="foto" :style="foto ? { backgroundImage: `url(${foto})` } : undefined"><span>{{ foto ? 'Cambiar fotografía' : 'Agregar tu fotografía' }}</span><input type="file" accept="image/*" @change="cargar"></label>
      <div class="serif" style="pointer-events: none; position: absolute; left: 14px; top: 26px; font-size: 220px; line-height: 0.8; letter-spacing: -0.06em; color: #FFE9DB">9</div>
      <div style="position: absolute; left: 0; right: 0; bottom: 0; height: 122px; padding: 18px 24px 0 48px; background: linear-gradient(180deg,#F59B69,#E87A41)"><div style="font-size: 30px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.1">Mateo Ibarra</div><div style="font-size: 17px; margin-top: 6px">Halcones, mediocampo</div></div>
    </article>
  </div>
  <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); text-align: center; padding: 26px 22px 0"><div><div class="serif" style="font-size: 50px; line-height: 1; color: #FFE3B8">12</div><div style="font-size: 16px; margin-top: 4px">Juegos</div></div><div><div class="serif" style="font-size: 50px; line-height: 1; color: #FFE3B8">14</div><div style="font-size: 16px; margin-top: 4px">Hits</div></div><div><div class="serif" style="font-size: 50px; line-height: 1; color: #FFE3B8">9</div><div style="font-size: 16px; margin-top: 4px">Carreras</div></div></div>
  <p style="margin: 20px 34px 0; text-align: center; font-size: 15px; line-height: 1.45; color: #EBD9EF">Tú editas tus datos y tu foto. Tu coach asigna posición y número.</p>
      <NavMetal actual="Perfil" :secciones="['Inicio', 'Partido', 'Calendario', 'Equipo', 'Perfil']" style="gap: 14px; position: absolute; left: 50%; bottom: 22px; transform: translateX(-50%)" />
    </main>
  </MarcoMovil>
</template>

<style scoped>
.foto { position: absolute; left: 0; right: 0; top: 0; height: 292px; display: grid; place-items: end center; padding-bottom: 14px; background: #F6B48E center / cover; font-size: 15px; font-weight: 600; cursor: pointer; }
.foto span { padding: 9px 16px; border-radius: 20px; background: rgba(255, 233, 219, .9); color: #2A0D33; }
.foto input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
.foto:focus-within span { outline: 3px solid #2A0D33; }
</style>
