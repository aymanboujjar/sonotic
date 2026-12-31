import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
import { LanguageProvider } from './contexts/LanguageContext'
import { basename, localPath } from './data/seo'

export { faq } from './data/faq'
export { EMAIL, SITE_URL } from './data/company'
export { default as products } from './data/products.json'
export { ranges } from './data/ranges'
export { LANGUAGES, PATHS, headTags, localPath, pageSeo } from './data/seo'

export const render = (path, lang) => renderToString(
  <LanguageProvider language={lang}>
    <StaticRouter basename={basename(lang) || '/'} location={localPath(path, lang)}><App /></StaticRouter>
  </LanguageProvider>,
)
