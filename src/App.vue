<script setup lang="ts">
import { useRoute } from 'vue-router'
const route = useRoute()
</script>

<template>
  <RouterView :key="route.path" />
  <RouterLink v-if="route.path !== '/'" to="/" class="volver">Ver los tres conceptos</RouterLink>
</template>

<style>
.volver { position: fixed; z-index: 50; left: 18px; bottom: 18px; padding: 13px 20px; border-radius: 24px; font: 600 15px/1.2 system-ui, sans-serif; color: #fff; background: rgba(10, 14, 40, .82); text-decoration: none; box-shadow: inset 0 1px 1px rgba(255, 255, 255, .4), 0 10px 24px -8px rgba(0, 0, 20, .6); }
.volver:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
@media (max-width: 700px) { .volver { display: none; } }
</style>
