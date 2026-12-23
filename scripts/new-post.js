#!/usr/bin/env node
/**
 * Script interactivo para crear una nueva publicación Markdown en src/content/posts/
 * a partir de un post de LinkedIn.
 *
 * Uso:
 *   npm run new-post
 *   (o directamente: node scripts/new-post.js)
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const POSTS_DIR = path.resolve(process.cwd(), 'src', 'content', 'posts');
const VALID_CATEGORIES = ['Ciencia', 'Tecnología', 'Innovación'];

function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function escapeYaml(str) {
  return str.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function todayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

async function main() {
  const rl = readline.createInterface({ input, output });

  try {
    console.log('\n📝 Nueva publicación para el archivo CTI (LinkedIn -> Astro)\n');

    const title = (await rl.question('1. Título del artículo: ')).trim();
    if (!title || title.length < 5) {
      throw new Error('El título es obligatorio (mínimo 5 caracteres).');
    }

    console.log('\n2. Categoría:');
    VALID_CATEGORIES.forEach((cat, idx) => console.log(`   [${idx + 1}] ${cat}`));
    const catAnswer = (await rl.question('Elige 1, 2 o 3 [default: 2]: ')).trim() || '2';
    const category =
      VALID_CATEGORIES[Number(catAnswer) - 1] ||
      (VALID_CATEGORIES.includes(catAnswer) ? catAnswer : null);

    if (!category) {
      throw new Error(`Categoría inválida. Debe ser una de: ${VALID_CATEGORIES.join(', ')}`);
    }

    const summary = (await rl.question('\n3. Resumen breve (1-2 líneas para la tarjeta): ')).trim();
    if (!summary || summary.length < 10) {
      throw new Error('El resumen es obligatorio (mínimo 10 caracteres).');
    }

    const linkedinUrl =
      (
        await rl.question(
          '\n4. URL del post original en LinkedIn [Enter para perfil por defecto]: '
        )
      ).trim() || 'https://www.linkedin.com/in/franklinfv83/';

    try {
      new URL(linkedinUrl);
    } catch {
      throw new Error('La URL de LinkedIn no es válida. Debe empezar con https://');
    }

    const featuredAnswer = (await rl.question('\n5. ¿Marcar como destacado? (s/N): '))
      .trim()
      .toLowerCase();
    const featured = featuredAnswer === 's' || featuredAnswer === 'si' || featuredAnswer === 'y';

    const dateInput = (await rl.question(`\n6. Fecha YYYY-MM-DD [default: ${todayISO()}]: `)).trim();
    const date = dateInput || todayISO();

    const coverImage = (
      await rl.question('\n7. Ruta de imagen de portada opcional (ej. /images/posts/mi-post.jpg) [Enter para omitir]: ')
    ).trim();

    const defaultSlug = slugify(title);
    const customSlug = (await rl.question(`\n8. Slug del archivo [default: ${defaultSlug}]: `)).trim();
    const slug = slugify(customSlug || defaultSlug);

    if (!slug) {
      throw new Error('No se pudo generar un slug válido.');
    }

    await fs.mkdir(POSTS_DIR, { recursive: true });
    const filePath = path.join(POSTS_DIR, `${slug}.md`);

    try {
      await fs.access(filePath);
      throw new Error(`Ya existe un archivo en ${filePath}. Elige otro slug.`);
    } catch (err) {
      if (err.code !== 'ENOENT') throw err;
    }

    const coverLine = coverImage ? `\ncoverImage: "${escapeYaml(coverImage)}"` : '';

    const template = `---
title: "${escapeYaml(title)}"
date: ${date}
category: "${category}"
summary: "${escapeYaml(summary)}"
linkedinUrl: "${escapeYaml(linkedinUrl)}"
featured: ${featured}${coverLine}
---

Pega aquí el contenido desarrollado de tu publicación de LinkedIn.

## Idea principal

Desarrolla el argumento central con claridad ejecutiva y datos o ejemplos concretos.

## Puntos clave

- Primer aprendizaje o implicación práctica.
- Segundo punto relevante para el ecosistema CTI.
- Tercer punto accionable.

> Destaca aquí una frase memorable o conclusión central de tu publicación.
`;

    await fs.writeFile(filePath, template, 'utf8');

    console.log('\n✅ Publicación creada con éxito:');
    console.log(`   Archivo: ${filePath}`);
    console.log(`   Ruta web: /posts/${slug}/`);
    console.log('\nSiguiente paso: edita el cuerpo Markdown del archivo y haz commit/push a main.\n');
  } catch (error) {
    console.error(`\n❌ Error: ${error.message}\n`);
    process.exitCode = 1;
  } finally {
    rl.close();
  }
}

main();
