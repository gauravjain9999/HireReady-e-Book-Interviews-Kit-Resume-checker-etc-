import { useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { applyParsed, setStatus } from '../../store/slices/resumeSlice'
import { extractText, MAX_FILE_BYTES } from './lib/extractText'
import { parseResume, MAIN_SECTIONS } from './lib/parseResume'

/* Read a file → extract text → parse → put the fields in the Redux store. */
export function useResumeUpload() {
  const dispatch = useDispatch()
  return useCallback(
    async file => {
      if (!file) return
      if (file.size > MAX_FILE_BYTES) {
        return dispatch(setStatus({ text: 'That file is over 8 MB. Please upload a smaller resume.', bad: true }))
      }
      dispatch(setStatus(`Reading ${file.name}…`))
      try {
        const raw = await extractText(file)
        if (!raw.trim()) {
          return dispatch(setStatus({ text: "No text found. Scanned or image-only PDFs can't be read by an ATS either; export a text-based PDF.", bad: true }))
        }
        const parsed = parseResume(raw)
        dispatch(applyParsed(parsed))
        const found = MAIN_SECTIONS.filter(k => parsed[k]).length
        dispatch(setStatus(`Parsed ${file.name}: ${found} of ${MAIN_SECTIONS.length} main sections detected. Check the fields below and edit anything that's off.`))
      } catch (e) {
        console.error(e)
        dispatch(setStatus({ text: "Couldn't read that file. Try a different PDF or DOCX, or paste your content into the fields.", bad: true }))
      }
    },
    [dispatch],
  )
}
