import { Link } from 'react-router-dom'
import Seo from '../components/common/Seo'

export default function NotFound() {
  return (
    <main id="main">
      <Seo title="Page not found" description="The page you were looking for doesn't exist." path="/404" noindex />
      <section className="band">
        <div className="wrap">
          <h1>Page not found</h1>
          <p className="lede">The page you were looking for doesn't exist or has moved.</p>
          <div className="row">
            <Link className="btn red" to="/">Go home</Link>
            <Link className="btn line" to="/interview-questions">Browse interview questions</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
