import { Fragment } from 'react'
import { Link } from 'react-router-dom'

export const Crumbs = ({ links, current }) => (
  <nav className="crumb" aria-label="Breadcrumb">
    {links.map(({ to, label }) => (
      <Fragment key={to}><Link className="mono" to={to}>{label}</Link><span className="mono" aria-hidden="true">/</span></Fragment>
    ))}
    <span className="mono" style={{ color: '#fff' }} aria-current="page">{current}</span>
  </nav>
)

const PageHeader = ({ links, current, title: [plain, accent], lead }) => (
  <section className="ph dark">
    <div className="wrap">
      <Crumbs links={links} current={current} />
      <h1 className="serif rv">{plain} <span className="sky">{accent}</span></h1>
      <p className="lead rv d1">{lead}</p>
    </div>
  </section>
)

export default PageHeader
