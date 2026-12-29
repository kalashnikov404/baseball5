<template>
  <div class="marco"><div class="pantalla"><slot /></div></div>
</template>

<style scoped>
/* En escritorio se ve como teléfono; en un teléfono ocupa toda la pantalla */
.marco { min-height: 100dvh; display: grid; place-items: center; padding: 24px; }
.pantalla { position: relative; width: 390px; height: 844px; border-radius: 54px; overflow: hidden auto; scrollbar-width: none; box-shadow: 0 0 0 9px #14161f, 0 0 0 11px #6d7180, 0 50px 80px -30px rgba(10, 10, 40, .6); }
@media (max-width: 700px) {
  .marco { padding: 0; display: block; }
  .pantalla { width: 100%; height: 100dvh; border-radius: 0; box-shadow: none; }
}
</style>
