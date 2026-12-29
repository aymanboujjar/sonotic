import { useEffect, useRef } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import PipeNetwork from './PipeNetwork'
import SEOHead from './SEOHead'

// Page shell: document head, pipe network and scroll reveals.
// Pass `contentKey` when the page swaps content without a route change.
const Page = ({ contentKey = '', children }) => {
  const { selectedLanguage } = useLanguage()
  const ref = useRef(null)
  const key = `${selectedLanguage}|${contentKey}`

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return
        target.classList.add('in')
        observer.unobserve(target)
      })
    }, { threshold: 0.12 })
    ref.current.querySelectorAll('.rv:not(.in), .words:not(.in)').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])

  return (
    <div className="page" ref={ref}>
      <SEOHead />
      <PipeNetwork redrawKey={key} />
      {children}
    </div>
  )
}

export default Page
