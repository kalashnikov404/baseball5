<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { sinMovimiento, useEscena } from '@/composables/useEscena'
import { crearCiudad } from '@/engine/ciudad'

defineProps<{ etiqueta: string }>()
const lienzo = useTemplateRef<HTMLCanvasElement>('lienzo')
let inicio = performance.now()
defineExpose({ levantar: () => { inicio = performance.now() } })

useEscena((on) => {
  const cv = lienzo.value!, dibujar = crearCiudad(cv)
  let angulo = 0.62, arrastre: { x: number; a: number } | null = null
  on(cv, 'pointerdown', (e) => { arrastre = { x: e.clientX, a: angulo } })
  on(window, 'pointermove', (e) => { if (arrastre) angulo = arrastre.a + (e.clientX - arrastre.x) * 0.007 })
  on(window, 'pointerup', () => { arrastre = null })
  on(window, 'pointercancel', () => { arrastre = null })
  return (t) => dibujar(angulo, sinMovimiento.matches ? Infinity : t - inicio, sinMovimiento.matches ? 0 : t)
})
</script>

<template>
  <canvas ref="lienzo" role="img" :aria-label="etiqueta" style="display: block; width: 100%; height: 520px; cursor: grab; touch-action: pan-y" />
</template>
