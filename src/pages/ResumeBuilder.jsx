import { useDeferredValue, useMemo, useRef } from 'react'
import { useSelector } from 'react-redux'
import Seo from '../components/common/Seo'
import { breadcrumbSchema } from '../utils/schema'
import Breadcrumbs from '../components/common/Breadcrumbs'
import CtaBand from '../components/layout/CtaBand'
import UploadDrop from '../features/resume/components/UploadDrop'
import ResumeForm from '../features/resume/components/ResumeForm'
import ScoreCard from '../features/resume/components/ScoreCard'
import ResumePreview from '../features/resume/components/ResumePreview'
import ExportBar from '../features/resume/components/ExportBar'
import { toModel } from '../features/resume/lib/model'
import { scoreResume } from '../features/resume/lib/scoreResume'
import { selectResumeFields } from '../store/slices/resumeSlice'
import { absoluteUrl } from '../config/site'

const crumbs = [['Home', '/'], ['ATS Resume Builder', '/resume-builder']]
const schema = [
  breadcrumbSchema(crumbs),
  {
    '@type': 'WebApplication', name: 'HireReady ATS Resume Builder', url: absoluteUrl('/resume-builder'), applicationCategory: 'BusinessApplication', operatingSystem: 'Any (web browser)',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    featureList: ['Resume parsing from PDF and DOCX', 'ATS score', 'Job description keyword match', 'ATS-friendly PDF, Word and text export'],
  },
  {
    '@type': 'HowTo', name: 'How to make an ATS-friendly resume',
    step: [
      { '@type': 'HowToStep', name: 'Upload', text: 'Upload your current resume as PDF or DOCX, or start from scratch.' },
      { '@type': 'HowToStep', name: 'Paste the job description', text: 'Paste the job description to see matched and missing keywords.' },
      { '@type': 'HowToStep', name: 'Fix the checks', text: 'Improve the items flagged in the ATS checklist.' },
      { '@type': 'HowToStep', name: 'Download', text: 'Download your resume as an ATS-friendly PDF, Word or text file.' },
    ],
  },
]

const TIPS = [
  ['Layout', 'One column, no tables', 'Parsers read left to right, top to bottom. Columns, text boxes and images scramble the order.'],
  ['Headings', 'Standard section names', 'Use Summary, Experience, Projects, Education and Skills so the ATS maps each section.'],
  ['Keywords', 'Mirror the job description', 'Include the exact tools and skills the JD asks for, where you genuinely have them.'],
  ['Impact', 'Numbers in every bullet', 'Start with an action verb and show a result: “Cut API latency 40% by…”.'],
]

export default function ResumeBuilder() {
  const fields = useSelector(selectResumeFields)
  /* Typing stays responsive; preview and score catch up a moment later. */
  const deferred = useDeferredValue(fields)
  const model = useMemo(() => toModel(deferred), [deferred])
  const result = useMemo(() => scoreResume(model, deferred.jd), [model, deferred.jd])
  const previewRef = useRef(null)

  return (
    <main id="main">
      <Seo
        title="Free ATS Resume Builder & Checker — Parse, Score and Download"
        description="Free ATS-friendly resume builder. Upload your PDF or DOCX resume, get an instant ATS score, match keywords against a job description and download a clean, parser-safe resume. 100% in-browser and private."
        path="/resume-builder"
        jsonLd={schema}
      />

      <section className="band" style={{ paddingBottom: 12 }}>
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1>Free ATS resume builder and checker</h1>
          <p className="lede">
            Upload your resume to parse it, check it against a job description, then download a clean, single-column version that applicant tracking systems read correctly. Everything runs in your browser.
          </p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 12 }}>
        <div className="wrap tool">
          <div>
            <UploadDrop />
            <ResumeForm />
          </div>
          <div className="sticky">
            <ScoreCard result={result} />
            <ExportBar model={model} previewRef={previewRef} />
            <ResumePreview model={model} ref={previewRef} />
          </div>
        </div>
      </section>

      <section className="band panel" aria-labelledby="tips">
        <div className="wrap">
          <div className="head"><h2 id="tips">What makes a resume ATS-friendly?</h2></div>
          <div className="feature">
            {TIPS.map(([num, h, p]) => (
              <div key={num}>
                <div className="num">{num}</div>
                <h3>{h}</h3>
                <p className="muted small">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Go deeper with The ATS Resume Handbook" text="Ten templates, bullet formulas and a keyword mapping worksheet." to="/ebooks#resume-guide" label="Get the handbook" />
    </main>
  )
}
