import { computed, ref } from 'vue'

export type Jugada = 'H' | 'S' | 'X' | 'R' // hit, a salvo, eliminado, carrera
interface Turno { marca: 'H' | 'S' | 'X'; carrera: boolean }

/**
 * Media entrada a partir de la lista de jugadas. El estado se deriva siempre del
 * historial, así deshacer es quitar la última jugada. Modelo simplificado para la
 * demo: los corredores avanzan una base por turno.
 */
export function useEntrada(iniciales: Jugada[] = []) {
  const jugadas = ref<Jugada[]>([...iniciales])
  const estado = computed(() => {
    const turnos: Turno[] = []
    const enBase: Turno[] = []
    let outs = 0
    const anotar = () => { const c = enBase.shift(); if (c) c.carrera = true }
    for (const j of jugadas.value) {
      if (j === 'R') { anotar(); continue }
      const t: Turno = { marca: j, carrera: false }
      turnos.push(t)
      if (j === 'X') { outs++; continue }
      if (enBase.length === 3) anotar()
      enBase.push(t)
    }
    return { turnos, outs, bases: enBase.length, carreras: turnos.filter((t) => t.carrera).length, terminada: outs >= 3 }
  })
  const puede = (j: Jugada) => !estado.value.terminada && (j !== 'R' || estado.value.bases > 0)
  return {
    jugadas, estado, puede,
    registrar(j: Jugada) { if (puede(j)) jugadas.value.push(j) },
    deshacer() { jugadas.value.pop() },
  }
}
