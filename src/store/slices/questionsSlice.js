import { createSelector, createSlice } from '@reduxjs/toolkit'
import { QUESTIONS } from '../../data/questions'
import { COMPANIES } from '../../data/companies'
import { readJSON } from '../../utils/storage'

export const PRACTICE_KEY = 'hireready-practised'

/* Category / company come from the URL (/interview-questions/:slug) so each has its own
   crawlable page. Round type, difficulty and search text live here. */
const initialFilters = { type: '', diff: '', text: '' }

const questionsSlice = createSlice({
  name: 'questions',
  initialState: { filters: initialFilters, practised: readJSON(PRACTICE_KEY, []) },
  reducers: {
    setFilter(state, { payload: { key, value } }) {
      state.filters[key] = value
    },
    clearFilters(state) {
      state.filters = initialFilters
    },
    togglePractised(state, { payload: id }) {
      const i = state.practised.indexOf(id)
      if (i >= 0) state.practised.splice(i, 1)
      else state.practised.push(id)
    },
  },
})

export const { setFilter, clearFilters, togglePractised } = questionsSlice.actions

export const selectFilters = s => s.questions.filters
export const selectPractised = s => s.questions.practised

const nameOf = Object.fromEntries(COMPANIES.map(c => [c.id, c.name]))
const catOf = Object.fromEntries(COMPANIES.map(c => [c.id, c.cat]))

/* scope = { cat: 'all' | category, co: '' | companyId } */
export const selectVisibleQuestions = createSelector(
  [selectFilters, (_s, scope) => scope.cat, (_s, scope) => scope.co],
  ({ type, diff, text }, cat, co) => {
    const t = text.trim().toLowerCase()
    return QUESTIONS.filter(
      q =>
        (cat === 'all' || catOf[q.co] === cat) &&
        (!co || q.co === co) &&
        (!type || q.type === type) &&
        (!diff || q.diff === diff) &&
        (!t || `${q.q} ${q.a} ${nameOf[q.co]}`.toLowerCase().includes(t)),
    )
  },
)

export default questionsSlice.reducer
