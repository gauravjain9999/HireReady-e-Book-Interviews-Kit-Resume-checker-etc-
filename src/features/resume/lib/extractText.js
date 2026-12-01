/* Extract plain text from PDF, DOCX or TXT entirely in the browser.
   pdf.js and mammoth are loaded on demand, only when someone uploads a file. */

async function pdfText(buf) {
  const pdfjs = await import('pdfjs-dist')
  const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url')
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default
  const pdf = await pdfjs.getDocument({ data: buf }).promise
  const out = []
  for (let p = 1; p <= pdf.numPages; p++) {
    const tc = await (await pdf.getPage(p)).getTextContent()
    let line = ''
    let lastY = null
    for (const it of tc.items) {
      if (!('str' in it)) continue
      const y = Math.round(it.transform[5])
      if (lastY !== null && Math.abs(y - lastY) > 2) {
        out.push(line)
        line = ''
      }
      line += (line && !line.endsWith(' ') && it.str && !it.str.startsWith(' ') ? ' ' : '') + it.str
      lastY = y
      if (it.hasEOL) {
        out.push(line)
        line = ''
        lastY = null
      }
    }
    if (line) out.push(line)
  }
  return out.join('\n')
}

async function docxText(buf) {
  const mod = await import('mammoth/mammoth.browser.js')
  const mammoth = mod.default || mod
  return (await mammoth.extractRawText({ arrayBuffer: buf })).value
}

export const MAX_FILE_BYTES = 8 * 1024 * 1024

export async function extractText(file) {
  const buf = await file.arrayBuffer()
  const ext = file.name.split('.').pop().toLowerCase()
  if (ext === 'pdf') return pdfText(buf)
  if (ext === 'docx') return docxText(buf)
  return new TextDecoder().decode(buf)
}
