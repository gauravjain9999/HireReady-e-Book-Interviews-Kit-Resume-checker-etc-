export default function ScoreCard({ result }) {
  const { pct, checks, keywords } = result
  const color = pct >= 80 ? 'var(--ok)' : pct >= 60 ? 'var(--warn)' : 'var(--red)'
  const verdict =
    pct >= 80 ? 'Strong. This resume should parse and rank well.' : pct >= 60 ? 'Good start. Fix the items below to rank higher.' : 'Needs work. Start with the unchecked items below.'

  return (
    <div className="card" style={{ marginBottom: 18 }}>
      <div className="score">
        <div className="ring" style={{ '--p': pct, '--c': color }} role="img" aria-label={`ATS score ${pct} out of 100`}>
          <span style={{ color }}>{pct}</span>
        </div>
        <div>
          <h2 style={{ fontSize: 22, marginBottom: 4 }}>ATS score</h2>
          <p className="small muted" style={{ margin: 0 }}>{verdict}</p>
        </div>
      </div>
      <details style={{ border: 0, marginTop: 8 }} open>
        <summary>Checklist</summary>
        <ul className="checks">
          {checks.map(c => (
            <li key={c.yes}>
              <span className={c.ok ? 'y' : 'n'} aria-hidden="true">{c.ok ? '✓' : '!'}</span>
              <span><span className="sr-only">{c.ok ? 'Passed: ' : 'To fix: '}</span>{c.ok ? c.yes : c.no}</span>
            </li>
          ))}
        </ul>
      </details>
      <details style={{ border: 0 }}>
        <summary>
          {keywords
            ? `Job description keywords: ${keywords.pct}% matched (${keywords.hit.size}/${keywords.all.length})`
            : 'Job description keywords: paste a JD to compare'}
        </summary>
        {keywords && (
          <div className="kw">
            {keywords.all.map(k => {
              const hit = keywords.hit.has(k)
              return (
                <span key={k} className={hit ? 'hit' : 'miss'} title={hit ? 'Found in resume' : 'Missing'}>
                  <span className="sr-only">{hit ? 'Found: ' : 'Missing: '}</span>{k}
                </span>
              )
            })}
          </div>
        )}
      </details>
    </div>
  )
}
