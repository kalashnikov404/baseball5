import type { Directive } from 'vue'

const NS = 'http://www.w3.org/2000/svg'
let serie = 0

export interface OpcionesCristal { radio?: number; borde?: number; fuerza?: number; desenfoque?: number; lente?: boolean }
const vivos = new WeakMap<HTMLElement, { filtro: Element; obs: ResizeObserver }>()

function contenedor() {
  let svg = document.getElementById('q-filtros') as Element | null
  if (!svg) {
    svg = document.createElementNS(NS, 'svg')
    Object.entries({ id: 'q-filtros', width: 0, height: 0, 'aria-hidden': true, style: 'position:absolute' }).forEach(([k, v]) => svg!.setAttribute(k, String(v)))
    document.body.appendChild(svg)
  }
  return svg
}

/** Mapa de desplazamiento: R mueve en X, G en Y; 128 es neutro. */
function mapa(w: number, h: number, o: Required<OpcionesCristal>) {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  const x = c.getContext('2d')!, im = x.createImageData(w, h), r = Math.min(o.radio, h / 2, w / 2)
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
    const k = (py * w + px) * 4
    let dx = 0, dy = 0
    if (o.lente) {
      const u = (px - w / 2) / (w / 2)
      dx = Math.sign(u) * Math.abs(u) ** 2.4
    } else {
      const qx = Math.abs(px - w / 2) - w / 2 + r, qy = Math.abs(py - h / 2) - h / 2 + r
      const l = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)), d = -(l + Math.min(Math.max(qx, qy), 0) - r)
      const nx = l > 0 ? Math.max(qx, 0) / l : qx > qy ? 1 : 0, ny = l > 0 ? Math.max(qy, 0) / l : qx > qy ? 0 : 1
      const f = d < o.borde ? (1 - Math.max(d, 0) / o.borde) ** 2.2 : 0
      dx = Math.sign(px - w / 2) * nx * f; dy = Math.sign(py - h / 2) * ny * f
    }
    im.data[k] = 128 - dx * 127; im.data[k + 1] = 128 - dy * 127; im.data[k + 2] = 128; im.data[k + 3] = 255
  }
  x.putImageData(im, 0, 0)
  return c.toDataURL()
}

/**
 * v-cristal: refracción real en Chromium con backdrop-filter + SVG.
 * Safari y Firefox conservan el desenfoque definido en CSS.
 */
export const vCristal: Directive<HTMLElement, OpcionesCristal | undefined> = {
  mounted(el, { value }) {
    if (!('userAgentData' in navigator)) return
    const o = { radio: 34, borde: 26, fuerza: 95, desenfoque: 3.5, lente: false, ...value }
    const poner = (e: Element, a: Record<string, string | number>) => Object.entries(a).forEach(([k, v]) => e.setAttribute(k, String(v)))
    const filtro = document.createElementNS(NS, 'filter'), id = `q-cristal-${serie++}`
    filtro.id = id
    contenedor().appendChild(filtro)
    const nodo = (n: string, a: Record<string, string | number>) => { const e = document.createElementNS(NS, n); poner(e, a); filtro.appendChild(e) }
    let previo = ''
    const pintar = () => {
      const w = el.offsetWidth, h = el.offsetHeight
      if (!w || !h || previo === `${w}x${h}`) return
      previo = `${w}x${h}`
      filtro.replaceChildren()
      poner(filtro, { x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' })
      nodo('feImage', { href: mapa(w, h, o), x: 0, y: 0, width: w, height: h, result: 'm' })
      nodo('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: o.desenfoque, result: 'b' })
      nodo('feDisplacementMap', { in: 'b', in2: 'm', scale: o.fuerza, xChannelSelector: 'R', yChannelSelector: 'G' })
      el.style.backdropFilter = `url(#${id}) saturate(1.7)`
    }
    pintar()
    const obs = new ResizeObserver(pintar)
    obs.observe(el)
    vivos.set(el, { filtro, obs })
  },
  beforeUnmount(el) {
    const v = vivos.get(el)
    v?.obs.disconnect()
    v?.filtro.remove()
    vivos.delete(el)
  },
}
