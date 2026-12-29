// Datos de ejemplo. En la siguiente etapa vendrán de Supabase con estas mismas formas.
export type Genero = 'F' | 'M'
export type Posicion = 'Primera' | 'Segunda' | 'Tercera' | 'Corto' | 'Mediocampo'
export type Marca = '' | 'H' | 'S' | 'X' | 'Ho' | 'So' // la "o" indica carrera anotada

export interface Jugador { numero: number; nombre: string; genero: Genero; posicion: Posicion | 'Reserva' }
export interface Juego { dia: number; semana: string; hora: string; titulo: string; sede: string }

export const plantilla: Jugador[] = [
  { numero: 7, nombre: 'Ximena Rojas', genero: 'F', posicion: 'Corto' },
  { numero: 22, nombre: 'Diego Luna', genero: 'M', posicion: 'Primera' },
  { numero: 11, nombre: 'Valeria Soto', genero: 'F', posicion: 'Tercera' },
  { numero: 5, nombre: 'Emiliano Cruz', genero: 'M', posicion: 'Segunda' },
  { numero: 9, nombre: 'Mateo Ibarra', genero: 'M', posicion: 'Mediocampo' },
  { numero: 14, nombre: 'Regina Paz', genero: 'F', posicion: 'Reserva' },
  { numero: 3, nombre: 'Iker Solís', genero: 'M', posicion: 'Reserva' },
  { numero: 18, nombre: 'Camila Ortega', genero: 'F', posicion: 'Reserva' },
]
export const titulares = plantilla.slice(0, 5)
export const reservas = plantilla.slice(5)

// Posición en la cancha, en px del plano de 720 x 720 (40 px = 1 m)
export const lugares: Record<Posicion, { x: number; y: number }> = {
  Corto: { x: 180, y: 340 }, Primera: { x: 592, y: 232 }, Tercera: { x: 232, y: 592 },
  Segunda: { x: 340, y: 180 }, Mediocampo: { x: 430, y: 430 },
}

export const sugerencias: { posiciones: Posicion[]; razon: string }[] = [
  { posiciones: ['Corto', 'Primera', 'Tercera', 'Segunda', 'Mediocampo'], razon: 'Ximena cubre el corto: no cometió errores en sus últimos cuatro juegos. Cumple el mínimo de dos mujeres y dos hombres.' },
  { posiciones: ['Mediocampo', 'Primera', 'Corto', 'Tercera', 'Segunda'], razon: 'Defensa adelantada: Ximena al mediocampo para cortar rodados y Valeria al corto. Conviene contra bateadores de contacto.' },
  { posiciones: ['Segunda', 'Corto', 'Tercera', 'Primera', 'Mediocampo'], razon: 'Brazo fuerte atrás: Diego al corto y Emiliano a primera para completar más tiros largos.' },
]

export const juegos: Juego[] = [
  { dia: 9, semana: 'Sábado', hora: '10:00', titulo: 'Halcones contra Rayo', sede: 'Parque Norte' },
  { dia: 17, semana: 'Domingo', hora: '12:30', titulo: 'Lobos contra Halcones', sede: 'Deportivo Sur' },
  { dia: 23, semana: 'Sábado', hora: '09:00', titulo: 'Halcones contra Brisa', sede: 'Parque Norte' },
]
export const entrenamientos = [6, 13, 20, 27]

export const historial = [
  { fecha: '12 dic', rival: 'Rayo', sets: '6–4, 3–5, 7–2', sede: 'Parque Norte' },
  { fecha: '5 dic', rival: 'Brisa', sets: '4–3, 8–6', sede: 'Deportivo Sur' },
  { fecha: '28 nov', rival: 'Lobos', sets: '2–5, 1–4', sede: 'Parque Norte' },
]

export const anotacion: Marca[][] = [
  ['Ho', 'X', 'X', 'X', 'X'],
  ['X', 'X', 'H', 'X', 'X'],
  ['Ho', 'S', 'X', 'X', 'X'],
  ['X', 'X', 'X', '', 'Ho'],
  ['X', '', 'Ho', 'Ho', 'Ho'],
]
export const carrerasRayo = [1, 0, 2, 0, 1]

export const permisos = ['Crear usuarios y asignar roles', 'Programar juegos y sedes', 'Editar alineaciones', 'Capturar la anotación', 'Publicar avisos', 'Editar su perfil y fotografía', 'Consultar historial y estadísticas']
const matriz: [string, string][] = [['Administrador', '1111111'], ['Mantenimiento', '1100111'], ['Coach', '0011111'], ['Jugador', '0000011']]
export const roles = matriz.map(([nombre, m]) => ({ nombre, puede: [...m].map((c) => c === '1') }))
