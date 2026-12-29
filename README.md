# Quinta (nombre provisional)

Prototipo visual del gestor de Baseball5, con tres conceptos de diseño navegables. Usa datos de ejemplo: no hay cuentas, backend ni información real.

| Concepto | Web | Móvil | Gesto principal |
|---|---|---|---|
| Cancha viva | `#/cancha` | `#/cancha/movil` | Girar la cancha 3D y cambiar la alineación |
| Esfera | `#/esfera` | `#/esfera/movil` | Abrir la pelota y ver el marcador |
| Tarjeta viva | `#/tarjeta` | `#/tarjeta/movil` | Pasar del papel al marcador; anotar jugadas |

Las vistas móviles se muestran dentro de un marco en escritorio y a pantalla completa en un teléfono.

## Correr en local

Requiere Node 22 o superior.

```bash
git clone https://github.com/kalashnikov404/baseball5.git
cd baseball5
npm install
npm run dev
```

`npm run build` revisa los tipos y genera `dist/`. Conviene clonar fuera de OneDrive para que no sincronice `node_modules`.

## Publicar

**Vercel (recomendado, funciona con repositorio privado).** En vercel.com: Add New, Project, importa `baseball5` y presiona Deploy. `vercel.json` ya tiene la configuración y cada push a `main` publica de nuevo.

**GitHub Pages.** En repositorios privados requiere un plan de pago. En Settings, Pages, elige *GitHub Actions* como Source y ejecuta el flujo "Publicar en GitHub Pages" desde la pestaña Actions.

## Tecnología

Vue 3, TypeScript, Vite y Vue Router. Las tipografías van incluidas en el build. La configuración de Capacitor está lista para Android e iOS:

```bash
npm install @capacitor/android
npm run build
npx cap add android
npx cap open android
```

Para iOS es igual con `@capacitor/ios`, desde una Mac con Xcode. Cambia el `appId` provisional de `capacitor.config.ts` antes de publicar en tiendas. Supabase se agrega en la siguiente etapa.

## Estructura

```
src/
  data/demo.ts      Datos de ejemplo y sus tipos
  engine/           Pelota WebGL, ciudad en canvas y refracción del cristal
  composables/      Ciclo de animación, sonido y lógica de una entrada
  components/       Cancha 3D, sede, hoja de anotación, marco móvil
  views/            Una vista por ruta
  styles/           Estilos de cada concepto, aislados por clase raíz
```

La refracción completa del cristal solo se ve en Chrome y Edge; Safari y Firefox muestran desenfoque. Con "reducir movimiento" activado en el sistema, las animaciones se detienen.

## Reglas de Baseball5 que guían el diseño

Fuente: [reglamento WBSC 2026](https://ffbs.fr/wp-content/uploads/2026/07/BASEBALL5-RULES-2026.pdf).

- 5 titulares y hasta 3 reservas; en competencia mixta, mínimo 2 mujeres y 2 hombres, también en la alineación.
- 5 entradas, con opción de jugar al mejor de 3 sets.
- Cancha de 18 x 18 m, bases a 13 m y zona de no bateo a 4.5 m (3 m en U-15).
- Un tiempo fuera de 30 segundos por equipo y por juego o set.
- Un titular puede reingresar una vez a su turno original; una reserva sustituida no reingresa.
- Diferencia: 15 carreras tras 3 entradas o 10 tras 4.

La captura móvil es una simplificación: los corredores avanzan una base por turno.

"Baseball5", "B5", "WBSC" y sus logotipos pertenecen a la WBSC y su reproducción requiere permiso escrito. El prototipo usa identidad propia; falta verificar que el nombre "Quinta" esté disponible.
