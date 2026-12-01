/* ============================================================
   Auth service — the only file that talks to an auth provider.
   Redux thunks in store/slices/authSlice.js call these functions.

   DEMO MODE (default): accounts are simulated in this browser so you can
   try the whole flow. Passwords are NOT stored or checked. Do not go live
   in demo mode.

   To use a real provider, set DEMO_MODE = false and implement `provider`.
   Example with Firebase Auth (npm i firebase):

     import { initializeApp } from 'firebase/app'
     import { getAuth, setPersistence, browserLocalPersistence, browserSessionPersistence,
       signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile,
       sendPasswordResetEmail, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth'
     const auth = getAuth(initializeApp({ apiKey: '…', authDomain: '…', projectId: '…' }))
     const toUser = u => ({ id: u.uid, name: u.displayName || u.email, email: u.email })
     const provider = {
       login: async (email, pass, remember) => { await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence); return toUser((await signInWithEmailAndPassword(auth, email, pass)).user) },
       signup: async (name, email, pass) => { const { user } = await createUserWithEmailAndPassword(auth, email, pass); await updateProfile(user, { displayName: name }); return toUser(user) },
       reset: email => sendPasswordResetEmail(auth, email),
       google: async () => toUser((await signInWithPopup(auth, new GoogleAuthProvider())).user),
       logout: () => signOut(auth),
       current: () => auth.currentUser && toUser(auth.currentUser),
     }

   Supabase, Auth0, Clerk or your own API work the same way.
   ============================================================ */
import { readJSON, writeJSON, remove } from '../utils/storage'

export const DEMO_MODE = true

const KEY = 'hireready-user'
const wait = ms => new Promise(r => setTimeout(r, ms))

const demoProvider = {
  async login(email, _password, remember) {
    await wait(500)
    const user = { id: email, name: email.split('@')[0], email }
    writeJSON(KEY, user, remember ? localStorage : sessionStorage)
    return user
  },
  async signup(name, email, _password, track) {
    await wait(600)
    const user = { id: email, name, email, track }
    writeJSON(KEY, user)
    return user
  },
  async reset() {
    await wait(500)
  },
  async google() {
    await wait(200)
    const err = new Error('Google sign-in needs a real auth provider.')
    err.code = 'provider-not-configured'
    throw err
  },
  async logout() {
    remove(KEY)
  },
  current() {
    return readJSON(KEY, null, sessionStorage) || readJSON(KEY, null)
  },
}

const provider = demoProvider

export const authService = provider

/* Map provider error codes to messages people understand. */
export function friendlyAuthError(err) {
  const c = String(err?.code || err?.message || '')
  if (/provider-not-configured/i.test(c)) return 'Google sign-in is not connected yet. Use email for now.'
  if (/wrong-password|invalid-credential|invalid login/i.test(c)) return "That email and password don't match. Try again or reset your password."
  if (/user-not-found/i.test(c)) return 'No account with that email. Create one instead?'
  if (/email-already|already registered/i.test(c)) return 'An account with that email already exists. Log in instead.'
  if (/too-many/i.test(c)) return 'Too many attempts. Wait a few minutes and try again.'
  if (/popup/i.test(c)) return 'The sign-in window was closed before finishing.'
  return 'Something went wrong. Please try again.'
}
