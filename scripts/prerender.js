// Runs after `vite build`: writes one complete HTML file per page and language, so crawlers that do not
// run JavaScript (most AI engines) can read the site. Also writes 404.html, sitemap.xml and llms.txt.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'

process.env.NODE_ENV = 'production' // quiet, fast React build; must be set before the import

const { EMAIL, LANGUAGES, PATHS, SITE_URL, faq, headTags, localPath, pageSeo, products, ranges, render } =
  await import(pathToFileURL('dist-ssr/entry-server.js').href)

const write = (file, content) => {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content)
}
const template = readFileSync('dist/index.html', 'utf8')
for (const marker of ['<!--head-->', '<div id="root"></div>', '<html lang="fr">']) {
  if (!template.includes(marker)) throw new Error(`index.html lost its ${marker} marker`)
}

// Replacement functions, so a "$" in the content is never read as a pattern.
write('dist/404.html', template.replace('<!--head-->', () => headTags('/404', 'fr')))

for (const lang of LANGUAGES) {
  for (const path of PATHS) {
    const body = render(path, lang)
    if (!body.includes('<h1')) throw new Error(`Empty render for ${localPath(path, lang)}`)
    write(`dist${localPath(path, lang).replace(/\/$/, '')}/index.html`, template
      .replace('<html lang="fr">', () => `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">`)
      .replace('<!--head-->', () => headTags(path, lang))
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`))
  }
}

const alternates = (path) => LANGUAGES.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${localPath(path, l)}"/>`).join('\n')
write('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${PATHS.flatMap((path) => LANGUAGES.map((lang) => `  <url>\n    <loc>${SITE_URL}${localPath(path, lang)}</loc>\n${alternates(path)}\n    <image:image><image:loc>${pageSeo(path, lang).image}</image:loc></image:image>\n  </url>`)).join('\n')}
</urlset>
`)

write('dist/llms.txt', `# SONOTIC

> ${pageSeo('/', 'fr').description}

SONOTIC SARLAU, créée en 2016 sur la base de plus de 25 ans d'expertise.

- Adresse : 56, Rue des Gaves (Roches Noires), Casablanca 20290, Maroc
- Téléphone : +212 522 24 49 93
- Mobile : +212 662 82 33 51
- WhatsApp : +212 661 74 83 78
- Email : ${EMAIL}

## Pages

${['/', '/products', '/about', '/contact'].map((p) => `- [${pageSeo(p, 'fr').title}](${SITE_URL}${p}): ${pageSeo(p, 'fr').description}`).join('\n')}

## Gammes

${ranges.map((r) => `- [${r.name.fr}](${SITE_URL}${r.path}): ${r.desc.fr}`).join('\n')}

## Produits

${products.map((p) => `- [${p.name.fr}](${SITE_URL}/products/${p.id}): ${p.desc.fr}${p.uses ? ` Utilisations : ${p.uses.fr.join(', ')}. ${p.tip.fr}` : ''}`).join('\n')}

## Questions fréquentes

${[...faq, ...ranges.flatMap((r) => r.faq)].map(({ q, a }) => `### ${q.fr}\n\n${a.fr}`).join('\n\n')}

## Autres langues

- [English](${SITE_URL}/en)
- [العربية](${SITE_URL}/ar)
`)

rmSync('dist-ssr', { recursive: true })
console.log(`Prerendered ${PATHS.length * LANGUAGES.length} pages`)
