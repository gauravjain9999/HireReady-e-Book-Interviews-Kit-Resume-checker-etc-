import { Fragment } from 'react'
import { Link } from 'react-router-dom'

/* items: [[label, path], …]; the last item is the current page. */
export default function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map(([label, path], i) => (
        <Fragment key={path}>
          {i > 0 && ' / '}
          {i < items.length - 1 ? <Link to={path}>{label}</Link> : <span aria-current="page">{label}</span>}
        </Fragment>
      ))}
    </nav>
  )
}
