import { Link } from 'react-router-dom'

export default function CtaBand({ title, text, to, label }) {
  return (
    <section className="band cta">
      <div className="wrap row" style={{ justifyContent: 'space-between' }}>
        <div>
          <h2>{title}</h2>
          <p style={{ margin: 0 }}>{text}</p>
        </div>
        <Link className="btn white" to={to}>{label}</Link>
      </div>
    </section>
  )
}
