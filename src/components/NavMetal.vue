<script setup lang="ts">
withDefaults(defineProps<{ actual?: string; secciones?: string[] }>(), { actual: 'Partido', secciones: () => ['Inicio', 'Partido', 'Calendario', 'Equipo', 'Sedes'] })
const iconos = [
  { nombre: 'Inicio', trazo: false, icono: `<path d="M13 2l11 11-11 11L2 13z" opacity=".35"/><path d="M13 8l5 5-5 5-5-5z"/>` },
  { nombre: 'Partido', trazo: true, icono: `<circle cx="13" cy="13" r="10" fill="currentColor" fill-opacity=".18"/><path d="M6 6c5 4 5 10 0 14M20 6c-5 4-5 10 0 14"/>` },
  { nombre: 'Calendario', trazo: false, icono: `<rect x="3" y="4" width="20" height="19" rx="5" opacity=".3"/><path d="M3 10V9a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v1z"/><circle cx="17" cy="17" r="2.500"/>` },
  { nombre: 'Equipo', trazo: false, icono: `<path d="M9 3l4 2 4-2 7 4-3 6-2-1v11H7V12l-2 1-3-6z" opacity=".35"/><path d="M9 3l4 2 4-2-1 4a4 4 0 0 1-6 0z"/>` },
  { nombre: 'Sedes', trazo: false, icono: `<path d="M2 18l11-5 11 5-11 6z" opacity=".35"/><path d="M13 2a6 6 0 0 1 6 6c0 4-6 10-6 10S7 12 7 8a6 6 0 0 1 6-6z"/>` },
  { nombre: 'Perfil', trazo: false, icono: `<circle cx="13" cy="8" r="5"/><path d="M3 24a10 8 0 0 1 20 0z" opacity=".5"/>` },
]
</script>

<template>
  <nav class="m" aria-label="Secciones" style="display: flex; padding: 8px; border-radius: 36px">
    <button v-for="i in iconos.filter((x) => secciones.includes(x.nombre))" :key="i.nombre" type="button" class="ic" :aria-label="i.nombre" :aria-current="i.nombre === actual ? 'page' : undefined">
      <svg viewBox="0 0 26 26" aria-hidden="true" :fill="i.trazo ? 'none' : 'currentColor'" :stroke="i.trazo ? 'currentColor' : 'none'" stroke-width="2.2" stroke-linecap="round" v-html="i.icono" />
    </button>
  </nav>
</template>
