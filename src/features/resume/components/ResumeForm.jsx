import { useDispatch, useSelector } from 'react-redux'
import { selectResumeFields, setField } from '../../../store/slices/resumeSlice'

const PAIRS = [
  [
    { name: 'name', label: 'Full name', autoComplete: 'name' },
    { name: 'title', label: 'Target title', placeholder: 'Software Engineer' },
  ],
  [
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
    { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  ],
  [
    { name: 'location', label: 'Location', placeholder: 'Bengaluru, India' },
    { name: 'links', label: 'Links', hint: '(comma separated)', placeholder: 'linkedin.com/in/you, github.com/you' },
  ],
]

const AREAS = [
  { name: 'summary', label: 'Summary', rows: 3 },
  { name: 'skills', label: 'Skills', hint: '(comma separated)', rows: 2 },
  { name: 'experience', label: 'Experience', hint: 'First line: Role | Company | Dates. Then one bullet per line starting with “-”. Blank line between jobs.', rows: 9 },
  { name: 'projects', label: 'Projects', hint: 'Same format as experience', rows: 5 },
  { name: 'education', label: 'Education', hint: 'Degree | College | Year', rows: 3 },
  { name: 'certs', label: 'Certifications and achievements', hint: 'One per line', rows: 3 },
]

const Label = ({ f }) => (
  <label htmlFor={f.name}>
    {f.label} {f.hint && <span className="hint">{f.hint}</span>}
  </label>
)

export default function ResumeForm() {
  const fields = useSelector(selectResumeFields)
  const dispatch = useDispatch()
  const bind = name => ({ id: name, name, value: fields[name], onChange: e => dispatch(setField({ name, value: e.target.value })) })

  return (
    <form className="fields" onSubmit={e => e.preventDefault()} aria-label="Resume details">
      <div>
        <label htmlFor="jd">Job description <span className="hint">(optional, for keyword match)</span></label>
        <textarea rows={5} placeholder="Paste the job description you are applying for" {...bind('jd')} />
      </div>
      {PAIRS.map(pair => (
        <div className="two" key={pair[0].name}>
          {pair.map(f => (
            <div key={f.name}>
              <Label f={f} />
              <input type={f.type} autoComplete={f.autoComplete} placeholder={f.placeholder} {...bind(f.name)} />
            </div>
          ))}
        </div>
      ))}
      {AREAS.map(f => (
        <div key={f.name}>
          <Label f={f} />
          <textarea rows={f.rows} {...bind(f.name)} />
        </div>
      ))}
    </form>
  )
}
