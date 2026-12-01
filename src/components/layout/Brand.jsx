import { Link } from 'react-router-dom'
import { SITE } from '../../config/site'

export default function Brand() {
  return (
    <Link className="brand" to="/" aria-label={`${SITE.name} home`}>
      <b>HR</b>
      {SITE.name}
    </Link>
  )
}
