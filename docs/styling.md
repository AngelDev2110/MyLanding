# Estilos y sistema de diseño

## Archivos

| Archivo | Contenido |
|---|---|
| `app/assets/sass/colors.sass` | Paleta derivada en OKLCH (valores base OKLCH: fondo 0.175 0.012 258, superficies 0.212/0.25 con croma 0.02–0.026, grises 0.27–0.77 con croma ~0.02, todo en hue 258). Neutros tinta fríos (hue 258, croma baja) y un solo acento cálido: cempasúchil / ámbar de fósforo (`#fab048` = oklch(0.81 0.145 72)). `$accent` apunta a `var(--accent, #fab048)` y `$accent-dim`, `$accent-glow` y la función `accent-alpha($alpha)` usan `rgb(var(--accent-rgb, 250 176 72) / ...)` para que los matices estacionales (`html[data-season="..."]` en `main.sass`) actualicen todos los tintes y sombras automáticamente. Fondo `$dark-navy` #0d1116, grises `$gray-600…900`, `$text-muted`, superficies `$surface`, `$surface-2`, `$surface-card`, `$border`. |
| `app/assets/sass/variables.sass` | Fuentes por rol (`$font-display` = Fraunces, `$font-nunito`, `$font-mono`), breakpoints (`$bp-sm` 480, `$bp-md` 768, `$bp-lg` 1024, `$bp-xl` 1280), `$section-padding(-mobile)`, z-index (`$z-navbar`, `$z-modal`), transiciones (`$transition-fast/base/slow`). |
| `app/assets/sass/main.sass` | Estilos globales: importa animate.css, reset básico, scrollbar, `::selection`, padding responsivo de `section`, y clases utilitarias compartidas. |

`colors.sass` y `variables.sass` se inyectan automáticamente en todo bloque Sass (config en `nuxt.config.ts`) — **no hacer `@use` manual** en componentes.

## Clases globales reutilizables

Usar en los encabezados de cada sección para mantener consistencia:

- `.section-heading` — título Fraunces 700, `clamp(2.25rem, 5.5vw, 4rem)`, `text-wrap: balance`. Las secciones **no** llevan etiqueta/eyebrow encima del título (se retiró `.section-label`); el título carga su propio peso.
- `.section-subheading` — subtítulo en `$text-muted`.
- `.accent` — texto en color acento.
- `.sr-only` — oculta visualmente pero se mantiene para lectores de pantalla (p. ej. aviso de "abre en pestaña nueva").

## Convenciones

- Sintaxis **Sass indentada** (sin llaves ni `;`), `<style lang="sass" scoped>`.
- Naming **BEM** con prefijo por componente (`hero__cta--primary`, `navbar__link--active`), usando `&__` / `&--` anidados.
- Mobile-first: estilos base y luego `@media (min-width: $bp-md)` / `$bp-lg`. El padding lateral de secciones escala 20px → 60px → 100px.
- Tipografía: Fraunces (variable, eje óptico `opsz`) para títulos y display, Nunito para cuerpo, JetBrains Mono para labels/UI “de código”.
- Nombre del hero: dos líneas deliberadas (nombre / apellidos, calculadas en `Hero.vue` desde `myName`), Fraunces 800, `clamp(2.75rem, 13.5vw, 6rem)` y en desktop `clamp(5rem, 7vw, 7.5rem)`; `letter-spacing: -0.025em` + `word-spacing: 0.06em` (sin eso "De La Torre" se funde) y `line-height: 1` (libra el descendente de la "g").
- Solo tema oscuro; `theme-color` en meta es `#0d1116`.
- No usar colores literales: usar `accent-alpha(0.2)` para transparencias del acento (soporta overrides estacionales vía `--accent-rgb`) y `rgba($dark-navy, 0.85)` para neutros. Los overrides de `--accent`/`--accent-rgb` por temporada viven en `html[data-season="..."]` dentro de `main.sass` y todos pasan WCAG AAA (≥ 7.0:1 sobre `$dark-navy` y `$surface`).
- Todas las combinaciones de texto pasan WCAG AA (acento 10.3:1, `$text-muted` 9.2:1, `$gray-600` 6.8:1 sobre el fondo). `$gray-700` (2.9:1) solo para separadores/decoración.
- Textura "fósforo ámbar CRT":
  - Grano: `body::after` en `main.sass`, capa fija a pantalla completa con ruido SVG `feTurbulence` en mosaico (160px, contraste subido con `feComponentTransfer` para que haya puntos claros y oscuros reales) al 5.5% de opacidad, `z-index: 50` (debajo del navbar) y `pointer-events: none`. Es estático, nunca se anima.
  - Ventanas de terminal (`TerminalWindow`, usadas en todas las secciones): scanlines con `repeating-linear-gradient` (blanco al 4.5%, cada 3px) en `.terminal__body::after` y resplandor `text-shadow` ámbar **solo** en el texto que ya es ámbar (prompt `$`, claves de `cat now.md` y del `package.json`, marcas markdown de About, `*` del `git log`, `//`). No aplicarlo a texto blanco, lo ensucia.
  - Títulos grandes dentro de la terminal (About, proyectos, puestos) van en Fraunces: el choque serif/mono es deliberado. La sintaxis (markdown, JSON, `#tags`, `-`) va en mono ámbar; la prosa en Nunito `$text-muted`.
  - Barra de título de `TerminalWindow` monocroma: tres aros ámbar (el primero relleno) sobre `rgba($accent, 0.05)`, sin los colores de macOS. La ventana es opaca (`$dark-navy`, sin `backdrop-filter`) y su única sombra es de profundidad (`0 24px 60px rgba($black, 0.5)`), sin halo de color; la foto del About usa la misma.
  - Sin brillos radiales, vidrio decorativo ni cuadrícula de fondo. La profundidad la dan el borde ámbar y la sombra de las ventanas.
- Movimiento en bucle: el único pulso vivo es el punto de disponibilidad del hero. Aparte, solo parpadean los cursores `▮` de las terminales del hero (se pausa fuera de vista) y de Contact (el final de la página). La línea del indicador de scroll es estática.
- Hover: cambian color, borde o fondo tenue, nunca se levanta la tarjeta (`translateY`) ni hay tilt 3D. Solo la flecha `arrow-up-right` se desplaza unos px.
- Transiciones con propiedades explícitas (`transition: color …, border-color …`); no usar `transition: all`. El menú móvil entra con `opacity` + `transform` + `clip-path`, no animando `max-height`.
- Logo del navbar: el prompt `angel@dev:~$` en mono (usuario en blanco, host en `$text-muted`, `$` ámbar con resplandor), con `aria-label` = `myName`.
- Viñetas de lista: dentro de las terminales, un `-` en mono ámbar (`::before` o `<span aria-hidden>`), como en markdown. No usar glifos (`▹`).
