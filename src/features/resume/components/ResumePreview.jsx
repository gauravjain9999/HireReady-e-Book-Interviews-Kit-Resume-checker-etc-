const Entry = ({ e }) => (
  <>
    <div className="job">
      <span>{e.title}</span>
      {e.date && <span>{e.date}</span>}
    </div>
    {e.extra?.map(x => <p key={x}>{x}</p>)}
    {e.bullets?.length > 0 && (
      <ul>
        {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
    )}
  </>
)

const Section = ({ title, show, children }) =>
  show ? (
    <>
      <h2>{title}</h2>
      {children}
    </>
  ) : null

/* Single-column, parser-safe layout. The ref (React 19 ref-as-prop) is used for the Word export. */
export default function ResumePreview({ model: m, ref }) {
  const contact = [m.email, m.phone, m.location, ...m.links].filter(Boolean).join(' | ')
  return (
    <article className="paper" id="paper" aria-label="Resume preview" ref={ref}>
      {m.name || contact ? (
        <>
          <h1>{m.name || 'Your Name'}</h1>
          {m.title && <div className="rt">{m.title}</div>}
          <div className="rc">{contact}</div>
          <Section title="Summary" show={!!m.summary}><p>{m.summary}</p></Section>
          <Section title="Skills" show={m.skills.length > 0}><p>{m.skills.join(', ')}</p></Section>
          <Section title="Experience" show={m.exp.length > 0}>{m.exp.map((e, i) => <Entry key={i} e={e} />)}</Section>
          <Section title="Projects" show={m.proj.length > 0}>{m.proj.map((e, i) => <Entry key={i} e={e} />)}</Section>
          <Section title="Education" show={m.edu.length > 0}>{m.edu.map((e, i) => <Entry key={i} e={e} />)}</Section>
          <Section title="Certifications & Achievements" show={m.certs.length > 0}>
            <ul>{m.certs.map((c, i) => <li key={i}>{c}</li>)}</ul>
          </Section>
        </>
      ) : (
        <p style={{ color: '#666' }}>Upload a resume or fill in the form to see your ATS-friendly resume here.</p>
      )}
    </article>
  )
}
