import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { pad } from '../data/company'
import ProductPhoto from './ProductPhoto'
import PipeButton from './PipeButton'

// Horizontal product strip: scroll, buttons, or mouse drag.
const ProductRack = ({ products }) => {
  const { t, selectedLanguage } = useLanguage()
  const { home, products: text, common } = translations
  const rackRef = useRef(null)
  const barRef = useRef(null)
  const drag = useRef(null)
  const dragged = useRef(false)

  const updateBar = () => {
    const rack = rackRef.current
    const max = rack.scrollWidth - rack.clientWidth
    barRef.current.style.transform = `scaleX(${0.2 + 0.8 * (max > 0 ? Math.abs(rack.scrollLeft) / max : 1)})`
  }

  useEffect(() => {
    rackRef.current.scrollLeft = 0
    updateBar()
  }, [selectedLanguage])

  useEffect(() => {
    const move = (e) => {
      if (!drag.current) return
      const dx = e.clientX - drag.current.x
      if (Math.abs(dx) > 4) dragged.current = true
      rackRef.current.scrollLeft = drag.current.scroll - dx
    }
    const release = () => {
      drag.current = null
      rackRef.current?.classList.remove('drag')
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', release)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', release)
    }
  }, [])

  const grab = (e) => {
    if (e.pointerType !== 'mouse') return
    dragged.current = false
    drag.current = { x: e.clientX, scroll: rackRef.current.scrollLeft }
    rackRef.current.classList.add('drag')
  }

  // A drag that ends on a card must not open it.
  const cancelClickAfterDrag = (e) => {
    if (!dragged.current) return
    e.preventDefault()
    e.stopPropagation()
    dragged.current = false
  }

  const step = (direction) => {
    const forward = selectedLanguage === 'ar' ? -1 : 1
    rackRef.current.scrollBy({ left: direction * forward * (rackRef.current.firstElementChild.offsetWidth + 48), behavior: 'smooth' })
  }

  return (
    <>
      <div className="wrap">
        <div className="rack-h">
          <div>
            <span className="mono rv">— {t(home.catalogue)}</span>
            <h2 className="serif rv d1" style={{ marginTop: 12 }}>{t(home.products)}</h2>
          </div>
          <div className="rack-ctrl rv d2">
            <span className="mono">{t(home.drag)}</span>
            <button type="button" className="rbtn" aria-label={t(common.prev)} onClick={() => step(-1)}><span className="ar">←</span></button>
            <button type="button" className="rbtn" aria-label={t(common.next)} onClick={() => step(1)}><span className="ar">→</span></button>
          </div>
        </div>
      </div>
      <div className="rack" ref={rackRef} onScroll={updateBar} onPointerDown={grab} onClickCapture={cancelClickAfterDrag}>
        {products.map((p, i) => (
          <Link key={p.id} className="it" to={`/products/${p.id}`} draggable="false">
            <ProductPhoto product={p} />
            <div className="meta">
              <div><span className="mono">{t(text.cats[p.cat])}</span><h3>{t(p.name)}</h3></div>
              <span className="no">{pad(i + 1)}</span>
            </div>
          </Link>
        ))}
      </div>
      <div className="wrap"><div className="rbar"><i ref={barRef} /></div><div className="pbs rack-all"><PipeButton to="/products" ghost>{t(common.catalogue)}</PipeButton></div></div>
    </>
  )
}

export default ProductRack
