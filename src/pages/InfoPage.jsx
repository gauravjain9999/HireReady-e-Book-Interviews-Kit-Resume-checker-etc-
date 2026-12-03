import { useLocation } from 'react-router-dom'
import Seo from '../components/common/Seo'
import Breadcrumbs from '../components/common/Breadcrumbs'
import { POLICIES } from '../data/policies'

/* About, Contact, Privacy, Refund and Terms — content lives in data/policies.js. */
export default function InfoPage({ page }) {
  const { pathname } = useLocation()
  const p = POLICIES[page]
  return (
    <main id="main">
      <Seo title={p.title} description={p.description} path={pathname} />
      <section className="band">
        <div className="wrap legal" style={{ maxWidth: 820 }}>
          <Breadcrumbs items={[['Home', '/'], [p.title, pathname]]} />
          <h1>{p.title}</h1>
          {p.body.map((item, i) => {
            if (item.h) return <h2 key={i}>{item.h}</h2>
            if (item.list) return <ul key={i}>{item.list.map(li => <li key={li}>{li}</li>)}</ul>
            return <p key={i}>{item}</p>
          })}
        </div>
      </section>
    </main>
  )
}
