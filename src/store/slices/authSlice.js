import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { authService, friendlyAuthError } from '../../services/authService'

/* Wrap a service call so rejections carry a human-readable message. */
const thunk = (type, fn) =>
  createAsyncThunk(type, async (arg, { rejectWithValue }) => {
    try {
      return await fn(arg)
    } catch (err) {
      console.error(err)
      return rejectWithValue(friendlyAuthError(err))
    }
  })

export const login = thunk('auth/login', ({ email, password, remember }) => authService.login(email, password, remember))
export const signup = thunk('auth/signup', ({ name, email, password, track }) => authService.signup(name, email, password, track))
export const resetPassword = thunk('auth/reset', ({ email }) => authService.reset(email))
export const loginWithGoogle = thunk('auth/google', () => authService.google())
export const logout = thunk('auth/logout', () => authService.logout())

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: authService.current(), status: 'idle' },
  reducers: {},
  extraReducers: builder => {
    const signedIn = (state, { payload }) => {
      state.user = payload
      state.status = 'idle'
    }
    builder
      .addCase(login.fulfilled, signedIn)
      .addCase(signup.fulfilled, signedIn)
      .addCase(loginWithGoogle.fulfilled, signedIn)
      .addCase(logout.fulfilled, state => {
        state.user = null
      })
      .addMatcher(a => a.type.startsWith('auth/') && a.type.endsWith('/pending'), state => {
        state.status = 'loading'
      })
      .addMatcher(a => a.type.startsWith('auth/') && /\/(rejected|fulfilled)$/.test(a.type), state => {
        state.status = 'idle'
      })
  },
})

export const selectUser = s => s.auth.user
export const selectAuthLoading = s => s.auth.status === 'loading'
export default authSlice.reducer
