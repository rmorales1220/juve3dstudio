# juve3dstudio

Sitio web oficial de **juve3dstudio** (Diego de Leon) — creador de contenido de
arquitectura y construccion. _Construccion y arquitectura, sin rodeos._

Landing de una sola pagina construida con **Next.js (App Router) + TypeScript +
Tailwind CSS**. Estetica de minimalismo arquitectonico, mobile-first, modo oscuro
con acento calido madera/terracota, tipografia serif para titulos y sans-serif
para el cuerpo.

## Secciones

1. **Hero** — nombre, tagline y CTA a contacto.
2. **Sobre Diego** — bio corta y cifras (3.2M seguidores, 656 publicaciones).
3. **Proyectos** — galeria grid editorial con placeholders.
4. **Contenido** — series _El Arqui_ y divulgacion con enlace a Instagram.
5. **Servicios** — asesoria, proyecto arquitectonico y colaboraciones de marca.
6. **Contacto** — formulario (mailto) + correo + Instagram.
7. **Footer** — navegacion y redes sociales.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produccion
npm run start    # servir el build
npm run lint
```

Los placeholders SVG se generan con:

```bash
node scripts/gen-placeholders.mjs
```

## Stack

- Next.js 15 (App Router, componentes de servidor y cliente)
- TypeScript
- Tailwind CSS 3
- `next/font` (Fraunces + Inter), `next/image`
- Metadata SEO + Open Graph, `robots.txt` y `sitemap.xml`

## Despliegue en Vercel

El proyecto esta listo para Vercel sin configuracion adicional: importa el repo
y Vercel detecta Next.js automaticamente. Para produccion, actualiza el dominio
en `app/layout.tsx`, `app/robots.ts` y `app/sitemap.ts`.

## Contacto

- Email: juve3dstudio@gmail.com
- Instagram: [@juve3dstudio](https://www.instagram.com/juve3dstudio/)
