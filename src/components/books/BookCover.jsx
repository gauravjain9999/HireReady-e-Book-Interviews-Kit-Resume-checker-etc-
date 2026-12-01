import { SITE } from '../../config/site'

/* CSS-drawn book cover. decorative=true hides it from screen readers. */
export default function BookCover({ title, sub, color, className = '', decorative = false }) {
  const a11y = decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': `Cover of ${title}` }
  return (
    <div className={`cover ${color} ${className}`} {...a11y}>
      <div className="cs">{SITE.name}</div>
      <div>
        <div className="cl" />
        <div className="ct">{title}</div>
      </div>
      <div className="cs">{sub}</div>
    </div>
  )
}
