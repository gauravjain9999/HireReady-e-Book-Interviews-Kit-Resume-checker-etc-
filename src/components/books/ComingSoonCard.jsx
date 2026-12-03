import { SITE } from '../../config/site'
import BookCover from './BookCover'

/* Last card on the eBooks page: announces the full editions in progress. */
export default function ComingSoonCard() {
  const notify = `mailto:${SITE.email}?subject=${encodeURIComponent('Notify me: full edition eBooks')}`
  return (
    <article className="card book soon" id="full-editions">
      <BookCover title="Exclusive Full Editions" sub="In progress · coming soon" color="cv-soon" />
      <div>
        <span className="pill red">Coming soon</span>
        <span className="pill">Full editions</span>
        <h3>Exclusive full editions are on the way</h3>
        <ul>
          <li>We are writing the complete versions of every eBook</li>
          <li>More patterns, solved problems, designs and mock papers</li>
          <li>Free samples stay free; full editions will be emailed after purchase</li>
        </ul>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span className="muted small">Want to know when they launch?</span>
          <a className="btn line sm" href={notify}>Notify me</a>
        </div>
      </div>
    </article>
  )
}
