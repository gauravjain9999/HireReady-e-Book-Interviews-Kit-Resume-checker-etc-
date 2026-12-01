/* ATS checks + job-description keyword match. */
import { toPlainText } from './model'

const VERBS = new Set('achieved,architected,automated,built,collaborated,configured,created,cut,decreased,delivered,deployed,designed,developed,drove,enhanced,engineered,established,executed,implemented,improved,increased,integrated,launched,led,maintained,managed,mentored,migrated,optimized,optimised,owned,reduced,refactored,resolved,scaled,shipped,spearheaded,streamlined,tested,wrote,analyzed,analysed,coordinated,trained,boosted,accelerated,saved,generated,modernized'.split(','))
const STOP = new Set('a,an,the,and,or,for,to,of,in,on,with,at,by,from,as,is,are,be,will,you,your,we,our,us,this,that,it,its,have,has,can,able,work,working,team,teams,role,job,experience,years,year,strong,good,excellent,skills,knowledge,understanding,ability,including,etc,using,use,plus,preferred,required,requirements,responsibilities,must,should,who,what,how,looking,candidate,company,across,within,new,based,well,other,more,such,like,also,into,about,all,any,not,but,if,they,their,them,through,help,build,building,design,develop,developing,ensure,etc.,e.g.,i.e.,join,environment,minimum,degree,bachelor,bachelors,related,field,b.tech,be,b.e,b.e.,highly,proven,hands-on,end,high,quality,best,practices,solutions,systems,system,product,products,business,customers,users,day,make,get,way,time,part'.split(','))
const TECH = new Set('java,python,c++,c,c#,go,golang,rust,kotlin,swift,javascript,typescript,react,angular,vue,next.js,node.js,node,express,spring,spring boot,django,flask,fastapi,sql,mysql,postgresql,mongodb,redis,kafka,rabbitmq,elasticsearch,aws,azure,gcp,docker,kubernetes,terraform,jenkins,ci/cd,git,linux,microservices,rest,graphql,grpc,html,css,tailwind,redux,jest,selenium,pytest,junit,hadoop,spark,airflow,pandas,numpy,tensorflow,pytorch,machine learning,deep learning,nlp,llm,data structures,algorithms,system design,oop,dbms,operating systems,networking,agile,scrum,jira,figma,android,ios,flutter,react native,firebase,snowflake,tableau,power bi,excel,dsa,lld,hld,distributed systems,cloud,devops,api,apis,unit testing,testing,security,oauth,websockets'.split(','))
const TECH_RES = [...TECH].map(t => [t, new RegExp('(^|[^a-z0-9+#.])' + t.replace(/[.+*?^$|/\\]/g, '\\$&') + '(?=$|[^a-z0-9+#])', 'g')])

export function extractKeywords(jd) {
  const low = ' ' + jd.toLowerCase().replace(/[()[\]{}"'“”]/g, ' ') + ' '
  const found = new Map()
  for (const [t, re] of TECH_RES) {
    const n = (low.match(re) || []).length
    if (n) found.set(t, n + 3)
  }
  for (const w of low.split(/[^a-z0-9+#./-]+/)) {
    const x = w.replace(/^[./-]+|[./-]+$/g, '')
    if (x.length < 3 || STOP.has(x) || /^\d+$/.test(x)) continue
    if (found.has(x)) found.set(x, found.get(x) + 1)
    else if (![...found.keys()].some(k => k.includes(x))) found.set(x, 1)
  }
  return [...found.entries()]
    .filter(([k, n]) => TECH.has(k) || n >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 25)
    .map(([k]) => k)
}

export function scoreResume(m, jd = '') {
  const txt = toPlainText(m).toLowerCase()
  const bullets = [...m.exp, ...m.proj].flatMap(e => e.bullets)
  const words = txt.split(/\s+/).filter(Boolean).length
  const quant = bullets.filter(b => /\d|%|₹|\$|x\b/.test(b)).length
  const verb = bullets.filter(b => VERBS.has(b.split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, ''))).length
  const pron = (txt.match(/\b(i|me|my)\b/g) || []).length
  const sumWords = m.summary ? m.summary.split(/\s+/).length : 0

  const checks = [
    { ok: !!(m.name && m.email && m.phone), w: 12, yes: 'Name, email and phone present', no: 'Add your name, email and phone number' },
    { ok: m.links.some(l => /linkedin|github/i.test(l)), w: 6, yes: 'LinkedIn or GitHub link', no: 'Add a LinkedIn or GitHub link' },
    { ok: sumWords >= 20 && sumWords <= 90, w: 8, yes: 'Summary is 20–90 words', no: 'Write a 2–3 line summary (20–90 words)' },
    { ok: m.skills.length >= 6, w: 10, yes: `Skills section (${m.skills.length})`, no: 'List at least 6 relevant skills' },
    { ok: m.exp.length + m.proj.length > 0, w: 12, yes: 'Experience or projects section', no: 'Add work experience or projects' },
    { ok: m.edu.length > 0, w: 8, yes: 'Education section', no: 'Add your education' },
    { ok: bullets.length >= 4, w: 8, yes: `Bullet points (${bullets.length})`, no: 'Use at least 4 bullet points across roles and projects' },
    { ok: bullets.length > 0 && quant / bullets.length >= 0.5, w: 14, yes: `Measurable results (${quant}/${bullets.length} bullets)`, no: 'Add numbers to at least half of your bullets (%, ₹, users, time)' },
    { ok: bullets.length > 0 && verb / bullets.length >= 0.6, w: 10, yes: `Action verbs (${verb}/${bullets.length} bullets)`, no: 'Start bullets with action verbs: Built, Led, Reduced…' },
    { ok: words >= 250 && words <= 900, w: 7, yes: `Length is right (${words} words)`, no: words < 250 ? `Too short (${words} words): aim for 250–900` : `Too long (${words} words): trim to under 900` },
    { ok: pron === 0, w: 5, yes: 'No first-person pronouns', no: 'Remove “I”, “me” and “my”' },
  ]

  const total = checks.reduce((s, c) => s + c.w, 0)
  let pct = (checks.reduce((s, c) => s + (c.ok ? c.w : 0), 0) / total) * 100
  let keywords = null
  if (jd.trim().length > 40) {
    const all = extractKeywords(jd)
    const hit = all.filter(k => txt.includes(k))
    const kwPct = all.length ? Math.round((hit.length / all.length) * 100) : 0
    keywords = { all, hit: new Set(hit), pct: kwPct }
    pct = pct * 0.7 + kwPct * 0.3
  }
  return { pct: Math.round(pct), checks, keywords }
}
