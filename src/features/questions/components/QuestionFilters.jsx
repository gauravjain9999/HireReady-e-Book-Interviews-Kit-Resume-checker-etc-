import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { clearFilters, selectFilters, setFilter } from '../../../store/slices/questionsSlice'
import { DIFFICULTIES, QUESTION_TYPES } from '../../../data/questions'

export default function QuestionFilters({ count }) {
  const filters = useSelector(selectFilters)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const set = key => e => dispatch(setFilter({ key, value: e.target.value }))

  return (
    <div className="toolbar" role="search">
      <input className="search" type="search" placeholder="Search questions, e.g. LRU cache" aria-label="Search questions" value={filters.text} onChange={set('text')} />
      <select aria-label="Round type" style={{ width: 'auto' }} value={filters.type} onChange={set('type')}>
        <option value="">All round types</option>
        {QUESTION_TYPES.map(t => <option key={t}>{t}</option>)}
      </select>
      <select aria-label="Difficulty" style={{ width: 'auto' }} value={filters.diff} onChange={set('diff')}>
        <option value="">Any difficulty</option>
        {DIFFICULTIES.map(d => <option key={d}>{d}</option>)}
      </select>
      <button
        className="btn line sm"
        type="button"
        onClick={() => {
          dispatch(clearFilters())
          navigate('/interview-questions', { state: { keepScroll: true } })
        }}
      >
        Clear filters
      </button>
      <span className="muted small" aria-live="polite" style={{ marginLeft: 'auto' }}>
        {count} question{count === 1 ? '' : 's'}
      </span>
    </div>
  )
}
