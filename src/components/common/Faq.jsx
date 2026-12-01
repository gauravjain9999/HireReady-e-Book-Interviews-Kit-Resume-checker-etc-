export default function Faq({ items }) {
  return items.map(f => (
    <details key={f.q}>
      <summary>{f.q}</summary>
      <div className="ans">
        <p>{f.a}</p>
      </div>
    </details>
  ))
}
