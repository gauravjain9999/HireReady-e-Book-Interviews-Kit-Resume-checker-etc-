import BookCard from './BookCard'

export default function BookGrid({ books }) {
  return (
    <div className="grid g3">
      {books.map(b => (
        <BookCard key={b.id} book={b} />
      ))}
    </div>
  )
}
