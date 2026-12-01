/* Turn raw resume text into form fields with heuristics for headings, contact details and bullets. */

const HEADS = {
  summary: /^(professional\s+)?(summary|profile|objective|career objective|about( me)?)$/,
  experience: /^(work\s+|professional\s+)?(experience|employment( history)?|work history|internships?)$/,
  projects: /^(academic\s+|personal\s+|key\s+)?projects?$/,
  education: /^(education|academics?|academic (details|background|qualifications?)|qualifications?)$/,
  skills: /^(technical\s+|key\s+|core\s+)?(skills|competencies|technologies|tech stack|tools)( & tools| and tools)?$/,
  certs: /^(certifications?|certificates|achievements|awards|accomplishments|awards (and|&) achievements)$/,
}
const BULLET = /^[\s]*[-•●▪◦*·‣–]\s*/
const CITIES = /\b(Bengaluru|Bangalore|Hyderabad|Pune|Mumbai|Chennai|Delhi|New Delhi|Noida|Gurugram|Gurgaon|Kolkata|Ahmedabad|Jaipur|Kochi|Indore|Chandigarh|Remote)(,\s*[A-Za-z ]+)?/i

function headOf(line) {
  if (line.length > 45) return null
  const k = line.split(':')[0].toLowerCase().replace(/[^a-z& ]/g, '').replace(/\s+/g, ' ').trim()
  for (const [key, re] of Object.entries(HEADS)) if (re.test(k)) return key
  return null
}

/* Normalise bullets into "- text" lines with blank lines between entries. */
function blocks(lines) {
  const out = []
  let prevBullet = false
  for (const l of lines) {
    const b = BULLET.test(l)
    if (b) out.push('- ' + l.replace(BULLET, ''))
    else if (prevBullet) out.push('', l)
    else if (out.length && out[out.length - 1].startsWith('- ')) out[out.length - 1] += ' ' + l
    else out.push(l)
    prevBullet = b
  }
  return out.join('\n')
}

export function parseResume(raw) {
  const text = raw.replace(/\r/g, '').replace(/\u00a0/g, ' ')
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)
  const r = {}

  r.email = (text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/) || [''])[0]
  r.phone = ((text.match(/(\+?\d{1,3}[\s-]?)?(\(?\d{3,5}\)?[\s-]?)?\d{3,5}[\s-]?\d{4,5}/) || [''])[0]).trim()
  const links = [...text.matchAll(/((https?:\/\/)?(www\.)?(linkedin\.com\/in|github\.com|leetcode\.com|gitlab\.com|[a-z0-9-]+\.(dev|io|me|vercel\.app|netlify\.app))\/?[\w\-./]*)/gi)].map(m => m[0].replace(/[.,;]$/, ''))
  r.links = [...new Set(links)].filter(l => !l.includes('@')).join(', ')

  const digits = l => l.replace(/\D/g, '')
  const isContact = l => l.includes('@') || (/\d{5,}/.test(digits(l)) && digits(l).length >= 8) || /linkedin|github/i.test(l)
  const nameLine = lines.slice(0, 6).find(l => !isContact(l) && /^[A-Za-z][A-Za-z.' -]{2,40}$/.test(l) && l.split(/\s+/).length <= 5)
  r.name = nameLine ? nameLine.replace(/\b([A-Z])([A-Z]+)\b/g, (_m, a, b) => a + b.toLowerCase()) : ''
  const ni = lines.indexOf(nameLine)
  const t = ni >= 0 ? lines[ni + 1] : ''
  r.title = t && !isContact(t) && t.length < 60 && !headOf(t) ? t : ''
  const loc = text.match(CITIES)
  r.location = loc ? loc[0].split('|')[0].trim() : ''

  const sec = { summary: [], experience: [], projects: [], education: [], skills: [], certs: [] }
  let cur = null
  for (const l of lines) {
    const h = headOf(l)
    if (h) {
      cur = h
      const rest = l.split(/:\s*/).slice(1).join(': ').trim()
      if (rest) sec[cur].push(rest)
      continue
    }
    if (cur) sec[cur].push(l)
  }

  r.summary = sec.summary.join(' ')
  r.skills = sec.skills
    .map(l => l.replace(/^[^:]{1,30}:\s*/, ''))
    .join(', ')
    .split(/\s*[,|•;·]\s*/)
    .map(s => s.replace(BULLET, '').trim())
    .filter(s => s && s.length < 40)
    .filter((s, i, a) => a.indexOf(s) === i)
    .join(', ')
  r.experience = blocks(sec.experience)
  r.projects = blocks(sec.projects)
  r.education = sec.education.join('\n')
  r.certs = sec.certs.map(l => l.replace(BULLET, '')).join('\n')
  return r
}

export const MAIN_SECTIONS = ['summary', 'skills', 'experience', 'projects', 'education']
