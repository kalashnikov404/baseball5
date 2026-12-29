import { onBeforeUnmount, onMounted } from 'vue'

export const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)')

export type Escuchar = <K extends keyof HTMLElementEventMap>(el: EventTarget, tipo: K, fn: (e: HTMLElementEventMap[K]) => void) => void

/**
 * Ciclo de vida de una escena animada: un solo requestAnimationFrame y listeners
 * que se liberan juntos al desmontar la vista.
 */
export function useEscena(iniciar: (on: Escuchar) => ((t: number) => void) | void) {
  const ac = new AbortController()
  let raf = 0
  onMounted(() => {
    const cuadro = iniciar((el, tipo, fn) => el.addEventListener(tipo, fn as EventListener, { signal: ac.signal }))
    if (!cuadro) return
    const ciclo = (t: number) => { cuadro(t); raf = requestAnimationFrame(ciclo) }
    raf = requestAnimationFrame(ciclo)
  })
  onBeforeUnmount(() => { cancelAnimationFrame(raf); ac.abort() })
}
