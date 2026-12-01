import { Link } from 'react-router-dom'
import { CATEGORIES } from '../../../data/companies'

const CHIPS = [['all', 'All companies'], ...Object.entries(CATEGORIES).map(([k, v]) => [k, v.label])]

/* Real links (not buttons) so search engines can crawl every category page. */
export default function CategoryChips({ active }) {
  return (
    <nav className="chips" aria-label="Company type" style={{ marginBottom: 12 }}>
      {CHIPS.map(([k, label]) => (
        <Link
          key={k}
          className={`chip${active === k ? ' active' : ''}`}
          to={k === 'all' ? '/interview-questions' : `/interview-questions/${k}`}
          aria-current={active === k ? 'page' : undefined}
          state={{ keepScroll: true }}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
