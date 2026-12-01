/* Convert form fields into a structured resume model, and into plain text. */

const list = s => s.split(/\s*,\s*/).map(x => x.trim()).filter(Boolean)

/* "Role | Company | Dates" header lines, "- bullet" lines, blank line between entries. */
function entries(s) {
  return s
    .split(/\n\s*\n/)
    .map(b => b.split('\n').map(x => x.trim()).filter(Boolean))
    .filter(b => b.length)
    .map(b => {
      const head = b.filter(x => !x.startsWith('-'))
      const bullets = b.filter(x => x.startsWith('-')).map(x => x.replace(/^-\s*/, ''))
      const parts = (head[0] || '').split('|').map(x => x.trim()).filter(Boolean)
      let date = ''
      if (parts.length > 1 && /\d|present|current/i.test(parts[parts.length - 1])) date = parts.pop()
      return { title: parts.join(' — '), date, extra: head.slice(1), bullets }
    })
}

export function toModel(f) {
  const v = k => (f[k] || '').trim()
  return {
    name: v('name'),
    title: v('title'),
    email: v('email'),
    phone: v('phone'),
    location: v('location'),
    links: list(v('links')),
    summary: v('summary'),
    skills: list(v('skills')),
    exp: entries(v('experience')),
    proj: entries(v('projects')),
    edu: v('education').split('\n').map(x => x.trim()).filter(Boolean).map(line => {
      const p = line.split('|').map(x => x.trim())
      const date = p.length > 1 && /\d/.test(p[p.length - 1]) ? p.pop() : ''
      return { title: p.join(' — '), date }
    }),
    certs: v('certs').split('\n').map(x => x.replace(/^-\s*/, '').trim()).filter(Boolean),
  }
}

export function toPlainText(m) {
  const L = [m.name.toUpperCase(), m.title, [m.email, m.phone, m.location, ...m.links].filter(Boolean).join(' | '), '']
  const sec = (h, arr) => {
    if (arr.length) L.push(h.toUpperCase(), ...arr, '')
  }
  const ent = es => es.flatMap(e => [e.title + (e.date ? '  (' + e.date + ')' : ''), ...e.extra, ...e.bullets.map(b => '• ' + b), ''])
  sec('Summary', m.summary ? [m.summary] : [])
  sec('Skills', m.skills.length ? [m.skills.join(', ')] : [])
  sec('Experience', ent(m.exp))
  sec('Projects', ent(m.proj))
  sec('Education', m.edu.map(e => e.title + (e.date ? ' — ' + e.date : '')))
  sec('Certifications & Achievements', m.certs.map(c => '• ' + c))
  return L.filter((x, i, a) => !(x === '' && a[i - 1] === '')).join('\n').trim()
}
