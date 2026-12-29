type P2 = [number, number]
interface Bloque { x: number; y: number; w: number; h: number; retraso: number; claro: boolean }

/** Manzana isométrica en canvas 2D: bloques ordenados por profundidad y cancha al centro. */
export function crearCiudad(cv: HTMLCanvasElement) {
  const cx = cv.getContext('2d')!
  const bloques: Bloque[] = []
  let semilla = 7
  const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647
  for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) {
    const r = azar(), h = azar(), d = Math.hypot(i, j)
    if ((Math.abs(i) <= 1 && Math.abs(j) <= 1) || d > 4.7) continue
    bloques.push({ x: i * 1.12, y: j * 1.12, w: 0.36 + r * 0.1, h: (0.35 + h * h * 2.5) * (d < 3.2 ? 0.3 : 1), retraso: d * 110, claro: r > 0.86 })
  }

  return (angulo: number, transcurrido: number, t: number) => {
    const W = cv.clientWidth, H = cv.clientHeight, D = Math.min(devicePixelRatio || 1, 2)
    if (cv.width !== Math.floor(W * D)) { cv.width = Math.floor(W * D); cv.height = Math.floor(H * D) }
    cx.setTransform(D, 0, 0, D, 0, 0)
    cx.clearRect(0, 0, W, H)
    const S = Math.min(W / 11.6, H / 8.4), c = Math.cos(angulo), n = Math.sin(angulo)
    const pr = (x: number, y: number, z: number): P2 => [W / 2 + (x * c - y * n) * S, H * 0.57 + (x * n + y * c) * S * 0.56 - z * S * 0.8]
    const poli = (q: P2[], relleno: string, trazo?: string) => {
      cx.beginPath()
      q.forEach((p, i) => (i ? cx.lineTo(...p) : cx.moveTo(...p)))
      cx.closePath(); cx.fillStyle = relleno; cx.fill()
      if (trazo) { cx.strokeStyle = trazo; cx.lineWidth = 2; cx.stroke() }
    }
    const piso = (a: number, b: number, relleno: string, trazo?: string) => poli([pr(a, a, 0), pr(b, a, 0), pr(b, b, 0), pr(a, b, 0)], relleno, trazo)

    const o = pr(0, 0, 0)
    cx.beginPath(); cx.ellipse(o[0], o[1], S * 5.5, S * 5.5 * 0.56, 0, 0, 7); cx.fillStyle = '#BDB1F7'; cx.fill()
    piso(-1.55, 1.55, '#7D8BFF'); piso(-1.05, 1.05, '#FF6A45', '#fff'); piso(-0.45, 1.05, '#FF8F6D', '#fff')

    const marcador = () => {
      const q = pr(0, 0, 2.1 + (t ? Math.sin(t / 500) * 0.1 : 0)), b = pr(0, 0, 0.05)
      cx.strokeStyle = '#0B1240'; cx.lineWidth = 3
      cx.beginPath(); cx.moveTo(...b); cx.lineTo(...q); cx.stroke()
      const g = cx.createRadialGradient(q[0] - 8, q[1] - 10, 2, q[0], q[1], 26)
      g.addColorStop(0, '#fff'); g.addColorStop(0.5, '#FF8762'); g.addColorStop(1, '#E23F16')
      cx.fillStyle = g; cx.beginPath(); cx.arc(q[0], q[1], 24, 0, 7); cx.fill()
      cx.fillStyle = '#0B1240'; cx.font = "700 22px 'Geologica Variable', sans-serif"; cx.textAlign = 'center'; cx.textBaseline = 'middle'
      cx.fillText('5', q[0], q[1] + 1)
    }

    let puesto = false
    for (const { b, k } of bloques.map((b) => ({ b, k: b.x * n + b.y * c })).sort((p, q) => p.k - q.k)) {
      if (!puesto && k > 0) { puesto = true; marcador() }
      const u = Math.max(0, Math.min(1, (transcurrido - b.retraso) / 900))
      const crece = u === 1 ? 1 : 1 - (1 - u) ** 3 * Math.cos(u * 7), h = Math.max(0.02, b.h * crece)
      const v: P2[] = [[b.x - b.w, b.y - b.w], [b.x + b.w, b.y - b.w], [b.x + b.w, b.y + b.w], [b.x - b.w, b.y + b.w]]
      v.forEach((a, i) => {
        const z = v[(i + 1) % 4]!, mx = (a[0] + z[0]) / 2 - b.x, my = (a[1] + z[1]) / 2 - b.y
        if (mx * n + my * c > 0) poli([pr(...a, 0), pr(...z, 0), pr(...z, h), pr(...a, h)], mx * c - my * n > 0 ? '#3247E0' : '#1B2BA8')
      })
      poli(v.map((m) => pr(...m, h)), b.claro ? '#FFB49C' : '#F3F0FF')
    }
  }
}
