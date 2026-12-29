import { Link } from 'react-router-dom'

// Flanged "pipe segment" button. `to` = internal route, `href` = external link, neither = <button>.
const PipeButton = ({ to, href, ghost, children, ...props }) => {
  const className = ghost ? 'pb ghost' : 'pb'
  const content = <><span>{children}</span><span className="ar" aria-hidden="true">{href ? '↗' : '→'}</span></>
  if (to) return <Link to={to} className={className} {...props}>{content}</Link>
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>{content}</a>
  return <button type="button" className={className} {...props}>{content}</button>
}

export default PipeButton
