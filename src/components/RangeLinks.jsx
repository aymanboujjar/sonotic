import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { ranges } from '../data/ranges'

const RangeLinks = ({ except }) => {
  const { t } = useLanguage()
  return (
    <nav className="ranges rv" aria-label={t(translations.products.ranges)}>
      <span className="mono">{t(translations.products.ranges)}</span>
      {ranges.filter((range) => range !== except).map((range) => <Link key={range.slug} to={range.path}>{t(range.name)}</Link>)}
    </nav>
  )
}

export default RangeLinks
