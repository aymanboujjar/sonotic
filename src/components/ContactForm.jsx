import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { trackContact } from '../analytics'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { EMAIL, whatsappUrl } from '../data/company'
import products from '../data/products.json'
import PipeButton from './PipeButton'

// No backend: the message is handed to WhatsApp or the visitor's mail app.
const ContactForm = () => {
  const { t } = useLanguage()
  const { contact } = translations
  const [params] = useSearchParams()
  const [fields, setFields] = useState(() => {
    const product = products.find((p) => p.id === params.get('p'))
    return { name: '', tel: '', msg: product ? `${t(contact.about)} ${t(product.name)}` : '' }
  })
  const [errors, setErrors] = useState({})

  const message = () => {
    const found = {}
    if (!fields.name.trim()) found.name = contact.errName
    if (fields.tel.replace(/\D/g, '').length < 9) found.tel = contact.errTel
    if (!fields.msg.trim()) found.msg = contact.errMsg
    setErrors(found)
    const [first] = Object.keys(found)
    if (first) {
      document.getElementById(`c-${first}`).focus()
      return
    }
    return ['Bonjour SONOTIC,', '', fields.msg.trim(), '', `Nom : ${fields.name.trim()}`, `Téléphone : ${fields.tel.trim()}`].join('\n')
  }

  const sendWhatsApp = () => {
    const text = message()
    if (!text) return
    trackContact('whatsapp')
    window.open(whatsappUrl(text), '_blank', 'noopener')
  }
  const sendMail = () => {
    const text = message()
    if (!text) return
    trackContact('email')
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Message depuis sonotic.ma')}&body=${encodeURIComponent(text)}`
  }

  const field = (name, { area, ...props } = {}) => {
    const Input = area ? 'textarea' : 'input'
    const onChange = (e) => {
      setErrors(({ [name]: _, ...rest }) => rest)
      setFields({ ...fields, [name]: e.target.value })
    }
    return (
      <div className="fl">
        <label className="mono" htmlFor={`c-${name}`}>{t(contact.fields[name])}</label>
        <Input id={`c-${name}`} value={fields[name]} onChange={onChange} required
          aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `e-${name}` : undefined} {...props} />
        {errors[name] && <span className="qerr" id={`e-${name}`}>{t(errors[name])}</span>}
      </div>
    )
  }

  return (
    <form className="qf" noValidate onSubmit={(e) => { e.preventDefault(); sendWhatsApp() }}>
      <h2 className="serif rv">{t(contact.formTitle)}</h2>
      <div className="fls">
        {field('name', { autoComplete: 'name' })}
        {field('tel', { type: 'tel', autoComplete: 'tel' })}
        {field('msg', { area: true })}
      </div>
      <div className="pbs">
        <button type="submit" className="pb"><span>{t(contact.whatsapp)}</span><span className="ar" aria-hidden="true">↗</span></button>
        <PipeButton ghost onClick={sendMail}>{t(contact.mail)}</PipeButton>
      </div>
    </form>
  )
}

export default ContactForm
