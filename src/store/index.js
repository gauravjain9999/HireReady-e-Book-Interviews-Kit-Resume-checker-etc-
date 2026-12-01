import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import questionsReducer, { PRACTICE_KEY } from './slices/questionsSlice'
import resumeReducer, { RESUME_KEY } from './slices/resumeSlice'
import uiReducer from './slices/uiSlice'
import { writeJSON } from '../utils/storage'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    questions: questionsReducer,
    resume: resumeReducer,
    ui: uiReducer,
  },
})

/* Persist the resume draft and practice tracker (debounced). */
let timer
let last = {}
store.subscribe(() => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    const { resume, questions } = store.getState()
    if (resume.fields !== last.fields) writeJSON(RESUME_KEY, resume.fields)
    if (questions.practised !== last.practised) writeJSON(PRACTICE_KEY, questions.practised)
    last = { fields: resume.fields, practised: questions.practised }
  }, 400)
})
