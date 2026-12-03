import BookCard from './BookCard'

/* children render after the books, e.g. a "coming soon" card. */
export default function BookGrid({ books, children }) {
  return (
    <div className="grid g3">
      {books.map(b => (
        <BookCard key={b.id} book={b} />
      ))}
      {children}
    </div>
  )
}
