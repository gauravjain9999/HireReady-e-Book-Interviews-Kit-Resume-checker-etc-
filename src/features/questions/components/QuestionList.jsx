import { useDispatch, useSelector } from 'react-redux'
import { selectPractised, togglePractised } from '../../../store/slices/questionsSlice'
import { companyById } from '../../../data/companies'

function QuestionItem({ q, done, onToggle }) {
  return (
    <details className={done ? 'q done' : 'q'}>
      <summary>
        {q.q}
        <div className="qmeta">
          <span className="pill">{companyById(q.co)?.name}</span>
          <span className="pill">{q.type}</span>
          <span className={`pill${q.diff === 'Hard' ? ' red' : ''}`}>{q.diff}</span>
          {done && <span className="pill ok">✓ Practised</span>}
        </div>
      </summary>
      <div className="ans">
        <p><strong>Approach:</strong> {q.a}</p>
        <label className="check">
          <input type="checkbox" checked={done} onChange={onToggle} /> Mark as practised
        </label>
      </div>
    </details>
  )
}

export default function QuestionList({ questions }) {
  const practised = useSelector(selectPractised)
  const dispatch = useDispatch()
  if (!questions.length) return <div className="empty">No questions match. Clear a filter or try another search.</div>
  return (
    <div>
      {questions.map(q => (
        <QuestionItem key={q.id} q={q} done={practised.includes(q.id)} onToggle={() => dispatch(togglePractised(q.id))} />
      ))}
    </div>
  )
}
