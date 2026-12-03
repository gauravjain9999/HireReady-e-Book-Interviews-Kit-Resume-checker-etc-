import { SITE } from '../../config/site'
import BookCover from './BookCover'

export default function BookCard({ book }) {
  const { id, title, sub, color, badge, pages, level, points, price, was, buyUrl, pdfUrl } = book
  const isFree = price === 0
  return (
    <article className="card book" id={id}>
      <BookCover title={title} sub={sub} color={color} />
      <div>
        {badge && <span className="pill red">{badge}</span>}
        <span className="pill">{pages} pages</span>
        <span className="pill">{level}</span>
        <h3>{title}</h3>
        <ul>
          {points.map(p => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <span className="price">{isFree ? 'Free' : `${SITE.currency}${price}`}</span>
            {was && <span className="was"><span className="sr-only">Was </span>{SITE.currency}{was}</span>}
          </div>
          {pdfUrl ? (
            <a className="btn red sm" href={pdfUrl} rel="noopener" target="_blank" aria-label={`Read ${title} PDF (opens in a new tab)`}>
              Read PDF
            </a>
          ) : (
            <a className="btn red sm" href={buyUrl} rel="noopener" target="_blank" aria-label={`Buy ${title} for ${SITE.currency}${price}`}>
              Buy now
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
