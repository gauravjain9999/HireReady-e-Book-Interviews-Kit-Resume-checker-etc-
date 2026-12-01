import { createSlice } from '@reduxjs/toolkit'
import { readJSON } from '../../utils/storage'
import { EMPTY_RESUME, SAMPLE_RESUME } from '../../features/resume/lib/sample'

export const RESUME_KEY = 'hireready-resume-v1'

const saved = readJSON(RESUME_KEY)
const hasSaved = saved && Object.values(saved).some(Boolean)

const resumeSlice = createSlice({
  name: 'resume',
  initialState: {
    fields: hasSaved ? { ...EMPTY_RESUME, ...saved } : SAMPLE_RESUME,
    status: {
      text: hasSaved ? 'Restored your last draft from this browser.' : 'Showing a sample resume (fictional person). Upload yours to replace it.',
      bad: false,
    },
  },
  reducers: {
    setField(state, { payload: { name, value } }) {
      state.fields[name] = value
    },
    /* Replace everything parsed from a file, but keep the pasted job description. */
    applyParsed(state, { payload }) {
      state.fields = { ...EMPTY_RESUME, ...payload, jd: state.fields.jd }
    },
    loadSample(state) {
      state.fields = SAMPLE_RESUME
      state.status = { text: 'Sample resume loaded (fictional person). Upload your own to replace it.', bad: false }
    },
    clearResume(state) {
      state.fields = EMPTY_RESUME
      state.status = { text: 'Blank resume. Fill in the fields or upload a file.', bad: false }
    },
    setStatus(state, { payload }) {
      state.status = typeof payload === 'string' ? { text: payload, bad: false } : payload
    },
  },
})

export const { setField, applyParsed, loadSample, clearResume, setStatus } = resumeSlice.actions
export const selectResumeFields = s => s.resume.fields
export const selectResumeStatus = s => s.resume.status
export default resumeSlice.reducer
