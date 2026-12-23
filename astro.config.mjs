// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Reemplaza con tu dominio real o URL de GitHub Pages (ej. https://tu-usuario.github.io)
  site: process.env.SITE_URL || 'https://ffloresvelarde-hub.github.io',
  // Si publicas en un subdirectorio (ej. https://tu-usuario.github.io/mi-web),
  // descomenta y ajusta `base` o configúralo automáticamente desde GitHub Actions.
  base: process.env.BASE_PATH || '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
