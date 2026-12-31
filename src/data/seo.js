import { EMAIL, OPENING, SITE_URL } from './company'
import { faq } from './faq'
import products from './products.json'
import { ranges } from './ranges'
import { translations } from './translations'

// One source for the <head> of every page: used by SEOHead in the browser and by the build-time prerender.
export const LANGUAGES = ['fr', 'en', 'ar']
const LOCALES = { fr: 'fr_MA', en: 'en_US', ar: 'ar_MA' }
const SHOP_PHOTO = '/assets/magasin-sonotic-casablanca.jpg'
const STORE_ID = `${SITE_URL}/#store`

export const basename = (lang) => (lang === 'fr' ? '' : `/${lang}`)
export const languageOf = (pathname) => LANGUAGES.find((l) => l !== 'fr' && (pathname === `/${l}` || pathname.startsWith(`/${l}/`))) ?? 'fr'
// '/en' and '/en/products' for English, no trailing slash except the French home page.
export const localPath = (path, lang) => (path === '/' ? basename(lang) || '/' : basename(lang) + path)

export const PATHS = ['/', '/products', '/about', '/contact', ...ranges.map((r) => r.path), ...products.map((p) => `/products/${p.id}`)]

const meta = {
  '/': {
    title: { fr: 'Tuyaux industriels, raccords, caoutchouc à Casablanca', en: 'Industrial hoses, couplings and rubber in Casablanca', ar: 'أنابيب صناعية ووصلات ومطاط بالدار البيضاء' },
    desc: { fr: 'SONOTIC importe et distribue tuyaux industriels, raccords, colliers et tapis en caoutchouc. Magasin à Casablanca, livraison dans tout le Maroc.', en: 'SONOTIC imports and distributes industrial hoses, couplings, clamps and rubber mats. Shop in Casablanca, delivery across Morocco.', ar: 'سونوتيك: استيراد وتوزيع الأنابيب الصناعية والوصلات والأطواق والبسط المطاطية. متجر بالدار البيضاء وتوصيل إلى كل المغرب.' },
  },
  '/products': {
    title: { fr: 'Catalogue : tuyaux, raccords et caoutchouc au Maroc', en: 'Catalogue: hoses, couplings and rubber in Morocco', ar: 'الكتالوج: أنابيب ووصلات ومطاط بالمغرب' },
    desc: { fr: `Les ${products.length} produits SONOTIC : tuyaux air comprimé, d’arrosage et d’aspiration, raccords, colliers de serrage, tapis et mousses en caoutchouc.`, en: `The ${products.length} SONOTIC products: compressed air, garden and suction hoses, couplings, hose clamps, rubber mats and foam.`, ar: `منتجات سونوتيك وعددها ${products.length}: أنابيب الهواء المضغوط والري والشفط، ووصلات وأطواق شدّ وبسط ورغوة مطاطية.` },
  },
  '/about': {
    title: { fr: 'L’entreprise : 25 ans d’expertise du tuyau', en: 'The company: 25 years of hose expertise', ar: 'الشركة: 25 سنة من الخبرة في الأنابيب' },
    desc: { fr: 'Créée en 2016 sur plus de 25 ans d’expertise, SONOTIC SARLAU importe et distribue tuyaux industriels et tapis en caoutchouc au Maroc.', en: 'Founded in 2016 on more than 25 years of expertise, SONOTIC SARLAU imports and distributes industrial hoses and rubber mats in Morocco.', ar: 'تأسست سونوتيك SARLAU سنة 2016 بخبرة تفوق 25 سنة، وهي متخصصة في استيراد وتوزيع الأنابيب الصناعية والبسط المطاطية بالمغرب.' },
  },
  '/contact': {
    title: { fr: 'Contact, adresse et horaires à Casablanca', en: 'Contact, address and opening hours in Casablanca', ar: 'الاتصال والعنوان وساعات العمل بالدار البيضاء' },
    desc: { fr: 'SONOTIC, 56 rue des Gaves, Roches Noires, Casablanca. Tél. 05 22 24 49 93, WhatsApp 06 61 74 83 78. Du lundi au vendredi et le samedi matin.', en: 'SONOTIC, 56 rue des Gaves, Roches Noires, Casablanca. Phone +212 522 24 49 93, WhatsApp +212 661 74 83 78. Monday to Friday and Saturday morning.', ar: 'سونوتيك، 56 Rue des Gaves، روش نوار، الدار البيضاء. الهاتف 0522244993، واتساب 0661748378. من الاثنين إلى الجمعة وصباح السبت.' },
  },
}
const productTitle = { fr: ' à Casablanca, Maroc', en: ' in Casablanca, Morocco', ar: ' بالدار البيضاء، المغرب' }
const productDesc = { fr: ' Chez SONOTIC à Casablanca, livraison dans tout le Maroc.', en: ' At SONOTIC in Casablanca, delivery across Morocco.', ar: ' لدى سونوتيك بالدار البيضاء، مع التوصيل إلى كل المغرب.' }

const clock = (minutes) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
const DAYS = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' }

const store = {
  '@type': 'Store',
  '@id': STORE_ID,
  name: 'SONOTIC',
  legalName: 'SONOTIC SARLAU',
  alternateName: 'سونوتيك',
  description: meta['/'].desc.fr,
  url: `${SITE_URL}/`,
  image: SITE_URL + SHOP_PHOTO,
  logo: `${SITE_URL}/assets/logo.jpeg`,
  foundingDate: '2016',
  telephone: '+212522244993',
  faxNumber: '+212522244994',
  email: EMAIL,
  address: { '@type': 'PostalAddress', streetAddress: '56, Rue des Gaves (Roches Noires)', addressLocality: 'Casablanca', postalCode: '20290', addressCountry: 'MA' },
  geo: { '@type': 'GeoCoordinates', latitude: 33.6000409, longitude: -7.5838764 },
  areaServed: { '@type': 'Country', name: 'Maroc' },
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+212522244993' },
    { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+212662823351' },
    { '@type': 'ContactPoint', contactType: 'WhatsApp', telephone: '+212661748378', url: 'https://wa.me/212661748378' },
  ],
  openingHoursSpecification: OPENING.flatMap(({ days, hours }) => hours.map(([opens, closes]) => (
    { '@type': 'OpeningHoursSpecification', dayOfWeek: days.map((d) => DAYS[d]), opens: clock(opens), closes: clock(closes) }
  ))),
  knowsAbout: ['Tuyaux industriels', 'Tuyaux air comprimé', 'Tuyaux d’aspiration', 'Raccords', 'Colliers de serrage', 'Tapis en caoutchouc'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Catalogue SONOTIC',
    url: `${SITE_URL}/products`,
    itemListElement: ranges.map((r) => ({ '@type': 'OfferCatalog', name: r.name.fr, url: SITE_URL + r.path })),
  },
}

export const pageSeo = (path, lang) => {
  const product = products.find((p) => path === `/products/${p.id}`)
  const range = ranges.find((r) => path === r.path)
  const page = range ? { title: range.name, desc: range.desc } : meta[path]
  if (!product && !page) return null
  return {
    title: `${product || range ? (product ?? range).name[lang] + productTitle[lang] : page.title[lang]} | SONOTIC`,
    description: product ? product.desc[lang] + productDesc[lang] : page.desc[lang],
    image: SITE_URL + ((product ?? range?.products[0])?.image ?? SHOP_PHOTO),
    imageAlt: (product ?? range?.products[0])?.alt[lang] ?? translations.about.photo[lang],
    product,
    range,
  }
}

const structuredData = (path, lang, seo) => {
  const url = SITE_URL + localPath(path, lang)
  const crumb = (position, p, name) => ({ '@type': 'ListItem', position, name, item: SITE_URL + localPath(p, lang) })
  const { nav } = translations
  const crumbs = [crumb(1, '/', nav.home[lang])]
  if (seo.product) crumbs.push(crumb(2, '/products', nav.products[lang]), crumb(3, path, seo.product.name[lang]))
  else if (seo.range) crumbs.push(crumb(2, '/products', nav.products[lang]), crumb(3, path, seo.range.name[lang]))
  else if (path !== '/') crumbs.push(crumb(2, path, nav[path.slice(1)][lang]))

  // No Product type: without a price or reviews Search Console reports it as invalid.
  const page = {
    '@type': { '/products': 'CollectionPage', '/about': 'AboutPage', '/contact': 'ContactPage' }[path] ?? (seo.product ? 'ItemPage' : seo.range ? 'CollectionPage' : 'WebPage'),
    '@id': url,
    url,
    name: seo.title,
    description: seo.description,
    inLanguage: lang,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': STORE_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: seo.image, contentUrl: seo.image, caption: seo.imageAlt },
  }
  const graph = [store, { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'SONOTIC', inLanguage: LANGUAGES, publisher: { '@id': STORE_ID } }, page]
  if (crumbs.length > 1) graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs })
  const listed = path === '/products' ? products : seo.range?.products
  if (listed) {
    graph.push({ '@type': 'ItemList', numberOfItems: listed.length, itemListElement: listed.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name[lang], url: SITE_URL + localPath(`/products/${p.id}`, lang) })) })
  }
  const questions = path === '/contact' ? faq : seo.range?.faq
  if (questions) {
    graph.push({ '@type': 'FAQPage', inLanguage: lang, mainEntity: questions.map(({ q, a }) => ({ '@type': 'Question', name: q[lang], acceptedAnswer: { '@type': 'Answer', text: a[lang] } })) })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export const headTags = (path, lang) => {
  const seo = pageSeo(path, lang)
  if (!seo) return '<title data-seo>SONOTIC</title><meta data-seo name="robots" content="noindex">'
  const url = SITE_URL + localPath(path, lang)
  const tag = (name, attributes) => `<${name} data-seo ${Object.entries(attributes).map(([k, v]) => `${k}="${escape(v)}"`).join(' ')}>`
  const og = { type: 'website', site_name: 'SONOTIC', title: seo.title, description: seo.description, url, image: seo.image, 'image:alt': seo.imageAlt, locale: LOCALES[lang] }
  return [
    `<title data-seo>${escape(seo.title)}</title>`,
    tag('meta', { name: 'description', content: seo.description }),
    tag('meta', { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' }),
    tag('link', { rel: 'canonical', href: url }),
    ...LANGUAGES.map((l) => tag('link', { rel: 'alternate', hreflang: l, href: SITE_URL + localPath(path, l) })),
    tag('link', { rel: 'alternate', hreflang: 'x-default', href: SITE_URL + localPath(path, 'fr') }),
    ...Object.entries(og).map(([k, content]) => tag('meta', { property: `og:${k}`, content })),
    tag('meta', { name: 'twitter:card', content: 'summary_large_image' }),
    `<script data-seo type="application/ld+json">${JSON.stringify(structuredData(path, lang, seo)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}
