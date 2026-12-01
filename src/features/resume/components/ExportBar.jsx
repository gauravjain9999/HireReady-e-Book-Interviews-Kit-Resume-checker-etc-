import { useToast } from '../../../hooks/useToast'
import { toPlainText } from '../lib/model'

const WORD_CSS = 'body{font-family:Arial,sans-serif;font-size:11pt}h1{font-size:18pt;margin:0}h2{font-size:11pt;text-transform:uppercase;border-bottom:1px solid #000;margin:12pt 0 4pt}ul{margin:2pt 0 6pt}p{margin:0 0 4pt}.job{font-weight:bold}'

export default function ExportBar({ model, previewRef }) {
  const toast = useToast()
  const fname = ext => (model.name || 'resume').replace(/[^\w]+/g, '_') + '_Resume.' + ext

  const download = (name, type, data) => {
    try {
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([data], { type }))
      a.download = name
      document.body.append(a)
      a.click()
      setTimeout(() => {
        URL.revokeObjectURL(a.href)
        a.remove()
      }, 1000)
      toast('Downloading ' + name)
    } catch {
      toast('Download blocked here. Use Copy text instead.')
    }
  }

  /* "Save as PDF" through the print dialog: the print stylesheet shows only the resume. */
  const pdf = () => {
    const old = document.title
    document.title = fname('pdf').replace(/\.pdf$/, '')
    try {
      window.print()
    } catch {
      toast('Printing is blocked here. It works on your live site.')
    }
    setTimeout(() => (document.title = old), 500)
  }

  const word = () => {
    const html = `<html><head><meta charset="utf-8"><style>${WORD_CSS}</style></head><body>${previewRef.current?.innerHTML || ''}</body></html>`
    download(fname('doc'), 'application/msword', html)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(toPlainText(model))
      toast('Resume text copied')
    } catch {
      toast('Copy was blocked by the browser')
    }
  }

  return (
    <div className="row" style={{ marginBottom: 12 }}>
      <button className="btn red sm" type="button" onClick={pdf}>Download PDF</button>
      <button className="btn line sm" type="button" onClick={word}>Word (.doc)</button>
      <button className="btn line sm" type="button" onClick={() => download(fname('txt'), 'text/plain', toPlainText(model))}>Plain text</button>
      <button className="btn line sm" type="button" onClick={copy}>Copy text</button>
    </div>
  )
}
