import { onBeforeUnmount, ref } from 'vue'

/** Golpe de pelota sintetizado con Web Audio. Arranca en silencio. */
export function useSonido() {
  const activo = ref(false)
  let ac: AudioContext | null = null
  function golpe(f = 170) {
    if (!activo.value || !ac) return
    const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain()
    o.frequency.setValueAtTime(f * 2.4, t)
    o.frequency.exponentialRampToValueAtTime(f, t + 0.07)
    g.gain.setValueAtTime(0.35, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.22)
    o.connect(g).connect(ac.destination)
    o.start(t); o.stop(t + 0.24)
  }
  function alternar() {
    ac ??= new AudioContext()
    void ac.resume()
    activo.value = !activo.value
    golpe()
  }
  onBeforeUnmount(() => { void ac?.close() })
  return { activo, alternar, golpe }
}
