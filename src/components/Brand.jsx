import { Link } from 'react-router-dom'
import logo from '../assets/logo-mark.png'

const Brand = () => (
  <Link className="brand" to="/">
    <span className="disc"><img src={logo} alt="" /></span>
    Sonotic
  </Link>
)

export default Brand
