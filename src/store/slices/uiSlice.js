import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: { toast: null },
  reducers: {
    showToast: {
      reducer(state, { payload }) {
        state.toast = payload
      },
      prepare: text => ({ payload: { text, id: Date.now() } }),
    },
    hideToast(state) {
      state.toast = null
    },
  },
})

export const { showToast, hideToast } = uiSlice.actions
export const selectToast = s => s.ui.toast
export default uiSlice.reducer
