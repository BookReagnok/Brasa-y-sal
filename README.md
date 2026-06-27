# Brasa & Sal — Escuela de Gastronomía

Sitio web institucional estático desarrollado con **HTML semántico**, **SASS** y **Bootstrap 5**. Proyecto final del curso de desarrollo web frontend.

🔥 **Demo:** https://brasa-y-sal.vercel.app

## Temática

Sitio de una escuela de gastronomía ficticia de Bogotá especializada en cocina al fuego. La identidad visual ("Brasa & Sal") se construye sobre una paleta de brasa, ascua, sal y oro especia, con tipografía display *Fraunces* y cuerpo *Inter*.

## Estructura del proyecto

```
escuela-gastronomia/
├── index.html              # Página principal (raíz)
├── pages/
│   ├── programas.html
│   ├── metodo.html
│   ├── equipo.html
│   └── contacto.html
├── scss/
│   ├── abstracts/          # _variables, _mixins, _placeholders
│   ├── base/               # _reset, _typography, _animations
│   ├── components/         # _navbar, _buttons, _cards
│   ├── layout/             # _hero, _sections, _footer
│   ├── pages/              # _pages
│   └── main.scss           # punto de entrada (@use)
├── css/                    # CSS compilado (style.css / style.min.css)
├── js/main.js              # scroll reveal, navbar activa, validación
├── assets/img/             # imágenes SVG optimizadas
├── robots.txt · sitemap.xml · vercel.json
```

## Características técnicas

**SASS:** arquitectura 7-1 simplificada con `@use`, variables, mixins (media queries mobile-first), placeholders con `@extend`, nesting y partials.

**SEO:** title y meta description únicos por página, Open Graph, canonical, sitemap.xml, robots.txt, HTML semántico (`header`, `nav`, `main`, `section`, `article`, `footer`) y atributos `alt`.

**Accesibilidad:** skip-link, `aria-label`, `aria-current`, foco visible, `prefers-reduced-motion` respetado, contraste alto.

**Performance:** CSS minificado, imágenes SVG ligeras, `loading="lazy"`, `preconnect` de fuentes, cache headers, recursos por CDN.

**Animaciones:** reveal on-scroll (IntersectionObserver), hero con ascuas en movimiento, timeline interactiva, hover en tarjetas.

## Cómo compilar

```bash
npm install
npm run build      # genera css/style.min.css minificado
npm run watch      # recompila al guardar (desarrollo)
```
