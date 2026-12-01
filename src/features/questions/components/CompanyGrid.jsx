import { Link } from 'react-router-dom'
import { CATEGORIES, COMPANIES } from '../../../data/companies'
import { QUESTIONS } from '../../../data/questions'

const countByCompany = QUESTIONS.reduce((m, q) => ({ ...m, [q.co]: (m[q.co] || 0) + 1 }), {})

/* Clicking the selected company again goes back to its category. */
export default function CompanyGrid({ cat, co }) {
  const list = COMPANIES.filter(c => cat === 'all' || c.cat === cat)
  return (
    <div className="co-list">
      {list.map(c => {
        const n = countByCompany[c.id] || 0
        const active = co === c.id
        return (
          <Link
            key={c.id}
            className={`co${active ? ' active' : ''}`}
            to={active ? `/interview-questions/${c.cat}` : `/interview-questions/${c.id}`}
            aria-current={active ? 'page' : undefined}
            title={`${c.name} interview questions`}
            state={{ keepScroll: true }}
          >
            <strong>{c.name}</strong>
            <span>
              {n} question{n === 1 ? '' : 's'} · {CATEGORIES[c.cat].label}
            </span>
          </Link>
        )
      })}
    </div>
  )
}
